import {
    uuid,
    money,
    currency,
    text,
    date
} from "../../utils/validation.js";

import * as service from "./savings.service.js";


// ==========================================
// VALIDATE SAVINGS GOAL
// ==========================================

export function validateGoal(body = {}, create = true) {
    const goal = body ?? {};

    return {
        name: text(goal.name),

        target_amount: money(goal.target_amount),

        target_date: goal.target_date
            ? date(goal.target_date)
            : null,

        ...(create
            ? { currency: currency(goal.currency) }
            : {})
    };
}


// ==========================================
// VALIDATE SAVINGS CONTRIBUTION
// ==========================================

export function validateContribution(body = {}) {
    const contribution = body ?? {};

    return {
        amount: money(contribution.amount),

        currency: currency(contribution.currency),

        contribution_date: date(
            contribution.contribution_date,
            { future: false }
        )
    };
}


// ==========================================
// GET ALL SAVINGS GOALS
// ==========================================

export async function list(req, res, next) {
    try {

        const goals = await service.listGoals(
            req.db
        );

        return res.status(200).json({
            goals: goals
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// CREATE SAVINGS GOAL
// ==========================================

export async function create(req, res, next) {
    try {

        const values = validateGoal(req.body);

        const goal = await service.createGoal(
            req.db,
            req.user.id,
            values
        );

        return res.status(201).json({
            goal: goal
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// UPDATE SAVINGS GOAL
// ==========================================

export async function update(req, res, next) {
    try {

        const goalId = uuid(req.params.id);

        const values = validateGoal(
            req.body,
            false
        );

        const goal = await service.updateGoal(
            req.db,
            req.user.id,
            goalId,
            values
        );

        return res.status(200).json({
            goal: goal
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// ARCHIVE SAVINGS GOAL
// ==========================================

export async function archive(req, res, next) {
    try {

        const goalId = uuid(req.params.id);

        const goal = await service.updateGoal(
            req.db,
            req.user.id,
            goalId,
            {
                is_archived: true
            }
        );

        return res.status(200).json({
            goal: goal
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// GET SAVINGS CONTRIBUTIONS
// ==========================================

export async function contributions(req, res, next) {
    try {

        const goalId = uuid(req.params.id);

        const contributions =
            await service.listContributions(
                req.db,
                req.user.id,
                goalId
            );

        return res.status(200).json({
            contributions: contributions
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// CREATE SAVINGS CONTRIBUTION
// ==========================================

export async function contribute(req, res, next) {
    try {

        const goalId = uuid(req.params.id);

        const values = validateContribution(
            req.body
        );

        const contribution =
            await service.createContribution(
                req.db,
                req.user.id,
                goalId,
                values
            );

        return res.status(201).json({
            contribution: contribution
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// DELETE SAVINGS CONTRIBUTION
// ==========================================

export async function removeContribution(req, res, next) {
    try {

        const goalId = uuid(req.params.id);

        const contributionId = uuid(
            req.params.contributionId
        );

        const contribution =
            await service.removeContribution(
                req.db,
                req.user.id,
                goalId,
                contributionId
            );

        return res.status(200).json(contribution);

    } catch (error) {

        next(error);

    }
}