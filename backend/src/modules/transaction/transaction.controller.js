import {
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction
} from "./transaction.service.js";

import { AppError } from "../../utils/AppError.js";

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
            transactions
        });

    } catch (error) {
        next(error);
    }
}

function getCambodiaToday() {
    return new Date(
        Date.now() + 7 * 60 * 60 * 1000
    ).toISOString().slice(0, 10);
}

export function validateTransactionInput(body) {
    const {
        category_id,
        type,
        amount,
        currency,
        description,
        transaction_date
    } = body ?? {};

    const uuidPattern =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (typeof category_id !== "string" ||
        !uuidPattern.test(category_id)) {
        throw new AppError("Invalid category ID.", 400);
    }

    if (!["income", "expense"].includes(type)) {
        throw new AppError("Invalid transaction type.", 400);
    }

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

    if (!["USD", "KHR"].includes(currency)) {
        throw new AppError("Invalid currency.", 400);
    }

    if (
        typeof transaction_date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(transaction_date) ||
        transaction_date.startsWith("0000")
    ) {
        throw new AppError("Invalid transaction date.", 400);
    }

    const parsedDate = new Date(
        `${transaction_date}T00:00:00Z`
    );

    if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== transaction_date
    ) {
        throw new AppError("Invalid transaction date.", 400);
    }

    if (transaction_date > getCambodiaToday()) {
        throw new AppError(
            "Transaction date cannot be in the future.",
            400
        );
    }

    if (description != null && typeof description !== "string") {
        throw new AppError("Invalid description.", 400);
    }

    const trimmedDescription = description?.trim() || null;

    if (trimmedDescription && trimmedDescription.length > 500) {
        throw new AppError(
            "Description cannot exceed 500 characters.",
            400
        );
    }

    return {
        category_id,
        type,
        amount: amountText,
        currency,
        description: trimmedDescription,
        transaction_date
    };
}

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

    if (type !== undefined) {
        if (!["income", "expense"].includes(type)) {
            throw new AppError("Invalid transaction type.", 400);
        }

        filters.type = type;
    }

    if (currency !== undefined) {
        if (!["USD", "KHR"].includes(currency)) {
            throw new AppError("Invalid currency.", 400);
        }

        filters.currency = currency;
    }

    if (category_id !== undefined) {
        const uuidPattern =
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

        if (
            typeof category_id !== "string" ||
            !uuidPattern.test(category_id)
        ) {
            throw new AppError("Invalid category ID.", 400);
        }

        filters.category_id = category_id;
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

    if (from !== undefined) {
        if (!isValidDate(from)) {
            throw new AppError("Invalid starting date.", 400);
        }

        filters.from = from;
    }

    if (to !== undefined) {
        if (!isValidDate(to)) {
            throw new AppError("Invalid ending date.", 400);
        }

        filters.to = to;
    }

    if (filters.from && filters.to && filters.from > filters.to) {
        throw new AppError(
            "Starting date cannot be after ending date.",
            400
        );
    }

    if (search !== undefined) {
        if (typeof search !== "string" || search.length > 100) {
            throw new AppError("Invalid search keyword.", 400);
        }

        filters.search = search.trim();
    }

    return filters;
}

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
            transaction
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

export async function updateMyTransaction(req, res, next) {
    try {
        const { id } = req.params;

        const uuidPattern =
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

        if (!uuidPattern.test(id)) {
            throw new AppError("Invalid transaction ID.", 400);
        }

        const transactionData = validateTransactionInput(
            req.body
        );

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
            transaction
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

export async function deleteMyTransaction(req, res, next) {
    try {
        const { id } = req.params;

        const uuidPattern =
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

        if (!uuidPattern.test(id)) {
            throw new AppError(
                "Invalid transaction ID.",
                400
            );
        }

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