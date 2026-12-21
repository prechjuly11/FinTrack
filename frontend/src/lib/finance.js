// ==========================================
// GET CURRENT DATE IN CAMBODIA
// ==========================================

export function today() {
    return new Date(
        Date.now() + 7 * 60 * 60 * 1000
    )
        .toISOString()
        .slice(0, 10);
}


// ==========================================
// GET CURRENT MONTH
// ==========================================

export function currentMonth() {
    return today().slice(0, 7);
}


// ==========================================
// FORMAT CURRENCY
// ==========================================

export function formatMoney(
    value,
    currency = "USD"
) {
    return new Intl.NumberFormat(
        "en-US",
        {
            style: "currency",

            currency: currency,

            minimumFractionDigits: 2,

            maximumFractionDigits: 2
        }
    ).format(Number(value));
}


// ==========================================
// GENERATE MONTH QUERY PARAMETER
// ==========================================

export function monthQuery(month) {
    return "month=" + encodeURIComponent(
        month + "-01"
    );
}