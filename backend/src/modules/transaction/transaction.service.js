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

export async function getTransactions(db, userId) {
    const { data, error } = await db
        .from("transactions")
        .select(TRANSACTION_FIELDS)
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