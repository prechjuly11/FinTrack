import {
    uuid,
    money,
    currency,
    month
} from "../../utils/validation.js";

import * as service from "./budget.service.js";


// ==========================================
// VALIDATE BUDGET INPUT
// ==========================================

export function validateBudget(body = {}) {
    const budget = body ?? {};

    return {
        category_id: uuid(budget.category_id),

        amount: money(budget.amount),

        currency: currency(budget.currency),

        month: month(budget.month)
    };
}


// ==========================================
// GET MONTHLY BUDGETS
// ==========================================

export async function list(req, res, next) {
    try {

        const selectedMonth = month(req.query.month);

        const budgets = await service.listBudgets(
            req.db,
            selectedMonth
        );

        return res.status(200).json({
            budgets: budgets
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// CREATE BUDGET
// ==========================================

export async function create(req, res, next) {
    try {

        const values = validateBudget(req.body);

        const budget = await service.createBudget(
            req.db,
            req.user.id,
            values
        );

        return res.status(201).json({
            budget: budget
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// UPDATE BUDGET
// ==========================================

export async function update(req, res, next) {
    try {

        const budgetId = uuid(req.params.id);

        const values = validateBudget(req.body);

        const budget = await service.updateBudget(
            req.db,
            req.user.id,
            budgetId,
            values
        );

        return res.status(200).json({
            budget: budget
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// DELETE BUDGET
// ==========================================

export async function remove(req, res, next) {
    try {

        const budgetId = uuid(req.params.id);

        const budget = await service.deleteBudget(
            req.db,
            req.user.id,
            budgetId
        );

        return res.status(200).json(budget);

    } catch (error) {

        next(error);

    }
}