// ==========================================
// GET USER PROFILE
// ==========================================

export async function getProfile(db, userId) {
    const { data, error } = await db
        .from("profiles")
        .select(`
            id,
            display_name,
            preferred_currency,
            language
        `)
        .eq("id", userId)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}


// ==========================================
// UPDATE USER PROFILE
// ==========================================

export async function updateProfile(
    db,
    userId,
    profile
) {
    const { data, error } = await db
        .from("profiles")
        .update(profile)
        .eq("id", userId)
        .select(`
            id,
            display_name,
            preferred_currency,
            language
        `)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}