import { AppError } from "./AppError.js";


// ==========================================
// CAMBODIAN LOCAL DATE
// ==========================================

export function today() {
    return new Date(
        Date.now() + 7 * 60 * 60 * 1000
    )
        .toISOString()
        .slice(0, 10);
}


// ==========================================
// UUID VALIDATION
// ==========================================

export function uuid(value) {
    const uuidPattern =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (
        typeof value !== "string" ||
        !uuidPattern.test(value)
    ) {
        throw new AppError("Invalid ID.", 400);
    }

    return value;
}


// ==========================================
// TEXT VALIDATION
// ==========================================

export function text(value, max = 100) {
    if (
        typeof value !== "string" ||
        !value.trim() ||
        value.trim().length > max
    ) {
        throw new AppError(
            "Invalid or missing name.",
            400
        );
    }

    return value.trim();
}


// ==========================================
// AMOUNT VALIDATION
// ==========================================

export function money(value) {
    const amount =
        typeof value === "string" ||
        typeof value === "number"
            ? String(value).trim()
            : "";

    const amountPattern = /^\d{1,12}(\.\d{1,2})?$/;

    if (
        !amountPattern.test(amount) ||
        Number(amount) <= 0
    ) {
        throw new AppError(
            "Enter a positive amount with at most two decimals.",
            400
        );
    }

    return amount;
}


// ==========================================
// CURRENCY VALIDATION
// ==========================================

export function currency(value) {
    const supportedCurrencies = ["USD", "KHR"];

    if (!supportedCurrencies.includes(value)) {
        throw new AppError(
            "Invalid currency.",
            400
        );
    }

    return value;
}


// ==========================================
// DATE VALIDATION
// ==========================================

export function date(value, { future = true } = {}) {
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (
        typeof value !== "string" ||
        !datePattern.test(value) ||
        value.startsWith("0000")
    ) {
        throw new AppError("Invalid date.", 400);
    }

    const parsedDate = new Date(
        `${value}T00:00:00Z`
    );

    if (
        !Number.isFinite(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== value
    ) {
        throw new AppError("Invalid date.", 400);
    }

    if (!future && value > today()) {
        throw new AppError(
            "Invalid date.",
            400
        );
    }

    return value;
}


// ==========================================
// MONTH VALIDATION
// ==========================================

export function month(value = today().slice(0, 7)) {
    const fullMonthPattern = /^\d{4}-\d{2}-01$/;
    const monthPattern = /^\d{4}-\d{2}$/;

    if (
        typeof value === "string" &&
        fullMonthPattern.test(value)
    ) {
        value = value.slice(0, 7);
    }

    if (
        typeof value !== "string" ||
        !monthPattern.test(value)
    ) {
        throw new AppError(
            "Invalid month.",
            400
        );
    }

    return date(`${value}-01`);
}


// ==========================================
// DATABASE RESPONSE HANDLING
// ==========================================

export function unwrap(result) {
    if (result.error) {
        const errorMap = {
            "23505": [
                409,
                "A matching record already exists."
            ],

            "23503": [
                400,
                "Invalid related record."
            ],

            "23514": [
                400,
                "The record violates a business rule."
            ]
        };

        const matchedError = errorMap[result.error.code];

        if (matchedError) {
            const [statusCode, message] = matchedError;

            throw new AppError(message, statusCode);
        }

        throw result.error;
    }

    return result.data;
}


// ==========================================
// REQUIRED RECORD VALIDATION
// ==========================================

export function required(data) {
    if (!data) {
        throw new AppError(
            "Record not found.",
            404
        );
    }

    return data;
}