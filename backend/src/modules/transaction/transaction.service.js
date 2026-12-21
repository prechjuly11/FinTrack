// ==========================================
// TRANSACTION SELECT FIELDS
// ==========================================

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

    exchange_rate:exchange_rates (
        rate,
        effective_at
    ),

    category:categories (
        id,
        name,
        is_archived
    )
`;


// ==========================================
// GET ALL TRANSACTIONS
// ==========================================

export async function getTransactions(
    db,
    userId,
    filters = {}
) {
    let query = db
        .from("transactions")
        .select(TRANSACTION_FIELDS)
        .eq("user_id", userId);


    // Filter by transaction type.

    if (filters.type) {
        query = query.eq(
            "type",
            filters.type
        );
    }


    // Filter by currency.

    if (filters.currency) {
        query = query.eq(
            "currency",
            filters.currency
        );
    }


    // Filter by category.

    if (filters.category_id) {
        query = query.eq(
            "category_id",
            filters.category_id
        );
    }


    // Filter by starting date.

    if (filters.from) {
        query = query.gte(
            "transaction_date",
            filters.from
        );
    }


    // Filter by ending date.

    if (filters.to) {
        query = query.lte(
            "transaction_date",
            filters.to
        );
    }


    // Search transaction descriptions.

    if (filters.search) {
        query = query.ilike(
            "description",
            `%${filters.search}%`
        );
    }


    // Configure pagination.

    const offset = filters.offset ?? 0;

    const limit = filters.limit ?? 100;


    // Execute the query.

    const { data, error } = await query
        .order("transaction_date", {
            ascending: false
        })
        .order("created_at", {
            ascending: false
        })
        .order("id", {
            ascending: false
        })
        .range(
            offset,
            offset + limit - 1
        );

    if (error) {
        throw error;
    }

    return data;
}


// ==========================================
// CREATE TRANSACTION
// ==========================================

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


// ==========================================
// UPDATE TRANSACTION
// ==========================================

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
        .select(TRANSACTION_FIELDS)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}


// ==========================================
// DELETE TRANSACTION
// ==========================================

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