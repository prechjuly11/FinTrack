import { AppError } from "../utils/AppError.js";


// ==========================================
// GLOBAL ERROR HANDLING MIDDLEWARE
// ==========================================

export function errorHandler(err, req, res, next) {

    // Handle responses that have already been sent.

    if (res.headersSent) {
        return next(err);
    }


    // Handle custom application errors.

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            message: err.message
        });
    }


    // Handle invalid JSON request bodies.

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON request body."
        });
    }


    // Handle oversized request bodies.

    if (err.type === "entity.too.large") {
        return res.status(413).json({
            message: "Request body is too large."
        });
    }


    // Handle unique constraint violations.

    if (err.code === "23505") {
        return res.status(409).json({
            message: "A matching record already exists."
        });
    }


    // Handle database validation errors.

    const databaseValidationErrors = [
        "23503",
        "23514",
        "22003",
        "22P02"
    ];

    if (databaseValidationErrors.includes(err.code)) {
        return res.status(400).json({
            message: "The record violates a database rule."
        });
    }


    // Log unexpected errors on the backend.

    console.error(err);


    // Return a generic internal server error.

    return res.status(500).json({
        message: "Internal server error."
    });
}