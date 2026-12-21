import {
    unwrap,
    required
} from "../../utils/validation.js";


// ==========================================
// GET ALL SAVINGS GOALS
// ==========================================

export async function listGoals(db) {
    const result = await db.rpc(
        "get_savings_status"
    );

    return unwrap(result);
}


// ==========================================
// CREATE SAVINGS GOAL
// ==========================================

export async function createGoal(
    db,
    userId,
    values
) {
    const result = await db
        .from("savings_goals")
        .insert({
            user_id: userId,
            ...values
        })
        .select("id")
        .single();

    return unwrap(result);
}


// ==========================================
// UPDATE SAVINGS GOAL
// ==========================================

export async function updateGoal(
    db,
    userId,
    goalId,
    values
) {
    const result = await db
        .from("savings_goals")
        .update(values)
        .eq("id", goalId)
        .eq("user_id", userId)
        .select("id")
        .maybeSingle();

    const goal = unwrap(result);

    return required(goal);
}


// ==========================================
// GET SAVINGS CONTRIBUTIONS
// ==========================================

export async function listContributions(
    db,
    userId,
    goalId
) {
    const result = await db
        .from("savings_contributions")
        .select(`
            id,
            amount,
            currency,
            contribution_date,
            exchange_rate_id
        `)
        .eq("user_id", userId)
        .eq("goal_id", goalId)
        .order("contribution_date", {
            ascending: false
        })
        .limit(1000);

    return unwrap(result);
}


// ==========================================
// CREATE SAVINGS CONTRIBUTION
// ==========================================

export async function createContribution(
    db,
    userId,
    goalId,
    values
) {
    const result = await db
        .from("savings_contributions")
        .insert({
            user_id: userId,
            goal_id: goalId,
            ...values
        })
        .select("id")
        .single();

    return unwrap(result);
}


// ==========================================
// DELETE SAVINGS CONTRIBUTION
// ==========================================

export async function removeContribution(
    db,
    userId,
    goalId,
    contributionId
) {
    const result = await db
        .from("savings_contributions")
        .delete()
        .eq("id", contributionId)
        .eq("goal_id", goalId)
        .eq("user_id", userId)
        .select("id")
        .maybeSingle();

    const contribution = unwrap(result);

    return required(contribution);
}