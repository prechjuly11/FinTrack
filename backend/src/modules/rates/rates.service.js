import { createClient } from "@supabase/supabase-js";
import { unwrap } from "../../utils/validation.js";


let inFlight = null;
let attemptedAt = 0;


// ==========================================
// GET LATEST EXCHANGE RATE FROM DATABASE
// ==========================================

async function readLatest(db) {
    const result = await db
        .from("exchange_rates")
        .select(`
            id,
            rate,
            effective_at,
            fetched_at,
            source
        `)
        .lte("effective_at", new Date().toISOString())
        .order("effective_at", { ascending: false })
        .limit(1)
        .maybeSingle();

    return unwrap(result);
}


// ==========================================
// REFRESH EXCHANGE RATE
// ==========================================

export async function refreshRate(db) {
    const latest = await readLatest(db);

    const cacheDuration = 24 * 60 * 60 * 1000;
    const retryDuration = 15 * 60 * 1000;

    // Use the cached rate if it is still fresh.

    if (
        latest &&
        Date.now() - Date.parse(latest.effective_at) < cacheDuration
    ) {
        return latest;
    }

    const secretKey = process.env.SUPABASE_SECRET_KEY;

    if (!secretKey) {
        return latest;
    }

    // Wait for an existing refresh request.

    if (inFlight) {
        await inFlight;

        return readLatest(db);
    }

    // Prevent repeated requests when the provider is unavailable.

    if (Date.now() - attemptedAt < retryDuration) {
        return latest;
    }

    attemptedAt = Date.now();

    inFlight = (async () => {
        try {

            // Request the latest USD exchange rates.

            const response = await fetch(
                "https://open.er-api.com/v6/latest/USD",
                {
                    signal: AbortSignal.timeout(5000)
                }
            );

            if (!response.ok) {
                throw new Error(
                    "Exchange rate provider unavailable."
                );
            }

            const body = await response.json();

            const rate = Number(body.rates?.KHR);

            const effectiveTime =
                Number(body.time_last_update_unix) * 1000;


            // Validate the exchange rate response.

            if (
                body.result !== "success" ||
                body.base_code !== "USD" ||
                !Number.isFinite(rate) ||
                rate <= 0 ||
                !Number.isFinite(effectiveTime) ||
                effectiveTime <= 0 ||
                effectiveTime > Date.now()
            ) {
                throw new Error(
                    "Invalid exchange rate response."
                );
            }


            // Create a trusted server-side Supabase client.

            const admin = createClient(
                process.env.SUPABASE_URL,
                secretKey,
                {
                    auth: {
                        persistSession: false,
                        autoRefreshToken: false
                    }
                }
            );


            // Prepare the exchange rate record.

            const exchangeRate = {
                base_currency: "USD",

                target_currency: "KHR",

                rate: rate.toFixed(8),

                effective_at: new Date(
                    effectiveTime
                ).toISOString(),

                source: "ExchangeRate-API"
            };


            // Insert the new exchange rate into the database.

            const { error } = await admin
                .from("exchange_rates")
                .insert(exchangeRate);

            if (error && error.code !== "23505") {
                throw error;
            }

        } catch {

            console.warn(
                "Rate refresh unavailable. Using cached rate if present."
            );

        } finally {

            inFlight = null;

        }
    })();

    await inFlight;

    return readLatest(db);
}


// ==========================================
// EXCHANGE RATE PREPARATION MIDDLEWARE
// ==========================================

export async function prepareRate(req, res, next) {
    try {

        await refreshRate(req.db);

    } catch {

        console.warn(
            "Rate cache unavailable. Preserving original amounts."
        );

    }

    next();
}