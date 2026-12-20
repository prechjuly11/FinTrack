export async function getCategories(db, userId) {
    const { data, error } = await db
        .from("categories")
        .select("id, name, type, is_default, is_archived, created_at")
        .eq("user_id", userId)
        .order("name", { ascending: true });

    if (error) {
        throw error;
    }

    return data;
}

export async function createCategory(db, userId, name, type) {
    const { data, error } = await db
        .from("categories")
        .insert({
            user_id: userId,
            name: name,
            type: type
        })
        .select("id, name, type, is_default, is_archived, created_at")
        .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function updateCategory(
    db,
    userId,
    categoryId,
    changes
) {
    const { data, error } = await db
        .from("categories")
        .update(changes)
        .eq("id", categoryId)
        .eq("user_id", userId)
        .select("id, name, type, is_default, is_archived, created_at")
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}