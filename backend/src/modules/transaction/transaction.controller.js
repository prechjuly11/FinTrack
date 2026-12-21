import {
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction
} from "./transaction.service.js";

import { AppError } from "../../utils/AppError.js";


// ==========================================
// VALIDATION HELPERS
// ==========================================

const uuidPattern =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;


function getCambodiaToday() {
    return new Date(
        Date.now() + 7 * 60 * 60 * 1000
    )
        .toISOString()
        .slice(0, 10);
}


function isValidDate(value) {
    if (
        typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
        value.startsWith("0000")
    ) {
        return false;
    }

    const date = new Date(`${value}T00:00:00Z`);

    return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
    );
}


// ==========================================
// VALIDATE TRANSACTION INPUT
// ==========================================

export function validateTransactionInput(body) {
    const {
        category_id,
        type,
        amount,
        currency,
        description,
        transaction_date
    } = body ?? {};


    // Validate category ID.

    if (
        typeof category_id !== "string" ||
        !uuidPattern.test(category_id)
    ) {
        throw new AppError(
            "Invalid category ID.",
            400
        );
    }


    // Validate transaction type.

    if (!["income", "expense"].includes(type)) {
        throw new AppError(
            "Invalid transaction type.",
            400
        );
    }


    // Validate transaction amount.

    const amountText =
        typeof amount === "string" ||
        typeof amount === "number"
            ? String(amount).trim()
            : "";

    if (
        !/^\d{1,12}(\.\d{1,2})?$/.test(amountText) ||
        Number(amountText) <= 0
    ) {
        throw new AppError(
            "Amount must be positive with at most two decimal places.",
            400
        );
    }


    // Validate currency.

    if (!["USD", "KHR"].includes(currency)) {
        throw new AppError(
            "Invalid currency.",
            400
        );
    }


    // Validate transaction date.

    if (!isValidDate(transaction_date)) {
        throw new AppError(
            "Invalid transaction date.",
            400
        );
    }

    if (transaction_date > getCambodiaToday()) {
        throw new AppError(
            "Transaction date cannot be in the future.",
            400
        );
    }


    // Validate transaction description.

    if (
        description != null &&
        typeof description !== "string"
    ) {
        throw new AppError(
            "Invalid description.",
            400
        );
    }

    const trimmedDescription =
        description?.trim() || null;

    if (
        trimmedDescription &&
        trimmedDescription.length > 500
    ) {
        throw new AppError(
            "Description cannot exceed 500 characters.",
            400
        );
    }


    // Return validated transaction data.

    return {
        category_id,

        type,

        amount: amountText,

        currency,

        description: trimmedDescription,

        transaction_date
    };
}


// ==========================================
// VALIDATE TRANSACTION FILTERS
// ==========================================

export function validateTransactionFilters(query) {
    const {
        type,
        currency,
        category_id,
        from,
        to,
        search
    } = query;

    const filters = {};


    // Validate pagination.

    const paginationRules = [
        ["limit", 100, 1],
        ["offset", 1000000, 0]
    ];

    for (const [key, max, min] of paginationRules) {

        if (query[key] !== undefined) {

            if (
                typeof query[key] !== "string" ||
                !/^\d+$/.test(query[key]) ||
                Number(query[key]) < min ||
                Number(query[key]) > max
            ) {
                throw new AppError(
                    "Invalid pagination.",
                    400
                );
            }

            filters[key] = Number(query[key]);
        }
    }


    // Validate transaction type filter.

    if (type !== undefined) {

        if (!["income", "expense"].includes(type)) {
            throw new AppError(
                "Invalid transaction type.",
                400
            );
        }

        filters.type = type;
    }


    // Validate currency filter.

    if (currency !== undefined) {

        if (!["USD", "KHR"].includes(currency)) {
            throw new AppError(
                "Invalid currency.",
                400
            );
        }

        filters.currency = currency;
    }


    // Validate category filter.

    if (category_id !== undefined) {

        if (
            typeof category_id !== "string" ||
            !uuidPattern.test(category_id)
        ) {
            throw new AppError(
                "Invalid category ID.",
                400
            );
        }

        filters.category_id = category_id;
    }


    // Validate starting date.

    if (from !== undefined) {

        if (!isValidDate(from)) {
            throw new AppError(
                "Invalid starting date.",
                400
            );
        }

        filters.from = from;
    }


    // Validate ending date.

    if (to !== undefined) {

        if (!isValidDate(to)) {
            throw new AppError(
                "Invalid ending date.",
                400
            );
        }

        filters.to = to;
    }


    // Validate date range.

    if (
        filters.from &&
        filters.to &&
        filters.from > filters.to
    ) {
        throw new AppError(
            "Starting date cannot be after ending date.",
            400
        );
    }


    // Validate search keyword.

    if (search !== undefined) {

        if (
            typeof search !== "string" ||
            search.length > 100
        ) {
            throw new AppError(
                "Invalid search keyword.",
                400
            );
        }

        filters.search = search.trim();
    }

    return filters;
}


// ==========================================
// GET ALL USER TRANSACTIONS
// ==========================================

export async function getMyTransactions(req, res, next) {
    try {

        const filters = validateTransactionFilters(
            req.query
        );

        const transactions = await getTransactions(
            req.db,
            req.user.id,
            filters
        );

        return res.status(200).json({
            message: "Transactions retrieved successfully.",
            transactions: transactions
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// CREATE TRANSACTION
// ==========================================

export async function createMyTransaction(req, res, next) {
    try {

        const transactionData = validateTransactionInput(
            req.body
        );

        const transaction = await createTransaction(
            req.db,
            req.user.id,
            transactionData
        );

        return res.status(201).json({
            message: "Transaction created successfully.",
            transaction: transaction
        });

    } catch (error) {

        if (error.code === "23503") {
            return next(
                new AppError(
                    "The selected category is invalid for this transaction.",
                    400
                )
            );
        }

        if (error.code === "23514") {
            return next(
                new AppError(
                    "Transaction violates a business rule. Check the category and transaction details.",
                    400
                )
            );
        }

        next(error);

    }
}


// ==========================================
// UPDATE TRANSACTION
// ==========================================

export async function updateMyTransaction(req, res, next) {
    try {

        const { id } = req.params;


        // Validate transaction ID.

        if (!uuidPattern.test(id)) {
            throw new AppError(
                "Invalid transaction ID.",
                400
            );
        }


        // Validate updated transaction data.

        const transactionData = validateTransactionInput(
            req.body
        );


        // Update transaction.

        const transaction = await updateTransaction(
            req.db,
            req.user.id,
            id,
            transactionData
        );

        if (!transaction) {
            throw new AppError(
                "Transaction not found or not editable.",
                404
            );
        }

        return res.status(200).json({
            message: "Transaction updated successfully.",
            transaction: transaction
        });

    } catch (error) {

        if (error.code === "23503") {
            return next(
                new AppError(
                    "The selected category is invalid for this transaction.",
                    400
                )
            );
        }

        if (error.code === "23514") {
            return next(
                new AppError(
                    "Transaction violates a business rule.",
                    400
                )
            );
        }

        next(error);

    }
}


// ==========================================
// DELETE TRANSACTION
// ==========================================

export async function deleteMyTransaction(req, res, next) {
    try {

        const { id } = req.params;


        // Validate transaction ID.

        if (!uuidPattern.test(id)) {
            throw new AppError(
                "Invalid transaction ID.",
                400
            );
        }


        // Delete transaction.

        const transaction = await deleteTransaction(
            req.db,
            req.user.id,
            id
        );

        if (!transaction) {
            throw new AppError(
                "Transaction not found.",
                404
            );
        }

        return res.status(200).json({
            message: "Transaction deleted successfully.",
            id: transaction.id
        });

    } catch (error) {

        next(error);

    }
}