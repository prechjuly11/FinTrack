export async function getTransactions(db, userId) {
    const { data, error } = await db
        .from("transactions")
        .select(`
            id,
            category_id,
            exchange_rate_id,
            type,
            amount,
            currency,
            description,
            transaction_date,
            created_at,
            updated_at,
            category:categories (
                id,
                name,
                is_archived
            )
        `)
        .eq("user_id", userId)
        .order("transaction_date", { ascending: false })
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(100);

    if (error) {
        throw error;
    }

    return data;
}