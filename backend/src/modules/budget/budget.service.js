import {
    unwrap,
    required
} from "../../utils/validation.js";


// ==========================================
// GET MONTHLY BUDGETS
// ==========================================

export async function listBudgets(db, month) {
    const result = await db.rpc(
        "get_budget_status",
        {
            p_month: month
        }
    );

    return unwrap(result);
}


// ==========================================
// CREATE BUDGET
// ==========================================

export async function createBudget(
    db,
    userId,
    values
) {
    const result = await db
        .from("budgets")
        .insert({
            user_id: userId,
            ...values
        })
        .select("id")
        .single();

    return unwrap(result);
}


// ==========================================
// UPDATE BUDGET
// ==========================================

export async function updateBudget(
    db,
    userId,
    id,
    values
) {
    const result = await db
        .from("budgets")
        .update(values)
        .eq("id", id)
        .eq("user_id", userId)
        .select("id")
        .maybeSingle();

    const budget = unwrap(result);

    return required(budget);
}


// ==========================================
// DELETE BUDGET
// ==========================================

export async function deleteBudget(
    db,
    userId,
    id
) {
    const result = await db
        .from("budgets")
        .delete()
        .eq("id", id)
        .eq("user_id", userId)
        .select("id")
        .maybeSingle();

    const budget = unwrap(result);

    return required(budget);
}