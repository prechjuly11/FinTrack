// ==========================================
// GET MONTHLY DASHBOARD SUMMARY
// ==========================================

export async function getDashboardSummary(
    db,
    month
) {
    const { data, error } = await db.rpc(
        "get_dashboard_summary",
        {
            p_month: month
        }
    );

    if (error) {
        throw error;
    }

    return data;
}


// ==========================================
// GET DASHBOARD FINANCIAL TRENDS
// ==========================================

export async function getDashboardTrends(
    db,
    month
) {
    const { data, error } = await db.rpc(
        "get_dashboard_trends",
        {
            p_month: month
        }
    );

    if (error) {
        throw error;
    }

    return data;
}


// ==========================================
// GET EXPENSE BREAKDOWN BY CATEGORY
// ==========================================

export async function getExpenseBreakdown(
    db,
    month
) {
    const { data, error } = await db.rpc(
        "get_expense_breakdown",
        {
            p_month: month
        }
    );

    if (error) {
        throw error;
    }

    return data;
}


// ==========================================
// GET CONVERTED FINANCIAL SUMMARY
// ==========================================

export async function getConvertedSummary(
    db,
    month,
    currency
) {
    const { data, error } = await db.rpc(
        "get_converted_summary",
        {
            p_month: month,

            p_currency: currency
        }
    );

    if (error) {
        throw error;
    }

    return data;
}