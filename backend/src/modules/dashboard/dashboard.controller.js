import {
    getDashboardSummary,
    getDashboardTrends,
    getExpenseBreakdown,
    getConvertedSummary
} from "./dashboard.service.js";

import {
    month as validMonth,
    currency as validCurrency
} from "../../utils/validation.js";


// ==========================================
// GET CURRENT MONTH IN CAMBODIA
// ==========================================

function getCurrentMonth() {

    const cambodiaDate = new Date(
        Date.now() + 7 * 60 * 60 * 1000
    );

    return cambodiaDate
        .toISOString()
        .slice(0, 7) + "-01";
}


// ==========================================
// GET MONTHLY DASHBOARD SUMMARY
// ==========================================

export async function getMyDashboardSummary(req, res, next) {
    try {

        const month = req.query.month === undefined
            ? getCurrentMonth()
            : validMonth(req.query.month);

        const summary = await getDashboardSummary(
            req.db,
            month
        );

        return res.status(200).json({
            message: "Dashboard summary retrieved successfully.",
            month: month,
            summary: summary
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// GET DASHBOARD FINANCIAL TRENDS
// ==========================================

export async function getMyDashboardTrends(req, res, next) {
    try {

        const month = req.query.month === undefined
            ? getCurrentMonth()
            : validMonth(req.query.month);

        const trends = await getDashboardTrends(
            req.db,
            month
        );

        return res.status(200).json({
            message: "Dashboard trends retrieved successfully.",
            trends: trends
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// GET EXPENSE BREAKDOWN BY CATEGORY
// ==========================================

export async function getMyBreakdown(req, res, next) {
    try {

        const month = validMonth(
            req.query.month
        );

        const breakdown = await getExpenseBreakdown(
            req.db,
            month
        );

        return res.status(200).json({
            breakdown: breakdown
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// GET CONVERTED FINANCIAL SUMMARY
// ==========================================

export async function getMyConvertedSummary(req, res, next) {
    try {

        const month = validMonth(
            req.query.month
        );

        const currency = validCurrency(
            req.query.currency ?? "USD"
        );

        const summary = await getConvertedSummary(
            req.db,
            month,
            currency
        );

        return res.status(200).json({
            summary: summary
        });

    } catch (error) {

        next(error);

    }
}