const TRANSACTION_FIELDS = `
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
`;

export async function getTransactions(
    db,
    userId,
    filters = {}
) {
    let query = db
        .from("transactions")
        .select(TRANSACTION_FIELDS)
        .eq("user_id", userId);

    if (filters.type) {
        query = query.eq(
            "type",
            filters.type
        );
    }

    if (filters.currency) {
        query = query.eq(
            "currency",
            filters.currency
        );
    }

    if (filters.category_id) {
        query = query.eq(
            "category_id",
            filters.category_id
        );
    }

    if (filters.from) {
        query = query.gte(
            "transaction_date",
            filters.from
        );
    }

    if (filters.to) {
        query = query.lte(
            "transaction_date",
            filters.to
        );
    }

    if (filters.search) {
        query = query.ilike(
            "description",
            `%${filters.search}%`
        );
    }

    const { data, error } = await query
        .order("transaction_date", { ascending: false })
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(100);

    if (error) {
        throw error;
    }

    return data;
}

export async function createTransaction(
    db,
    userId,
    transaction
) {
    const { data, error } = await db
        .from("transactions")
        .insert({
            user_id: userId,
            category_id: transaction.category_id,
            type: transaction.type,
            amount: transaction.amount,
            currency: transaction.currency,
            description: transaction.description,
            transaction_date: transaction.transaction_date
        })
        .select(TRANSACTION_FIELDS)
        .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function updateTransaction(
    db,
    userId,
    transactionId,
    transaction
) {
    const { data, error } = await db
        .from("transactions")
        .update({
            category_id: transaction.category_id,
            type: transaction.type,
            amount: transaction.amount,
            currency: transaction.currency,
            description: transaction.description,
            transaction_date: transaction.transaction_date
        })
        .eq("id", transactionId)
        .eq("user_id", userId)
        .is("exchange_rate_id", null)
        .select(TRANSACTION_FIELDS)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}

export async function deleteTransaction(
    db,
    userId,
    transactionId
) {
    const { data, error } = await db
        .from("transactions")
        .delete()
        .eq("id", transactionId)
        .eq("user_id", userId)
        .select("id")
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}