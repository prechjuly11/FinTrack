export async function getDashboardSummary(db, month) {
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

export async function getDashboardTrends(db, month) {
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