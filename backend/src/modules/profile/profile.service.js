export async function getProfile(db, userId) {
    const { data, error } = await db
        .from("profiles")
        .select("id, display_name, preferred_currency, language")
        .eq("id", userId)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}