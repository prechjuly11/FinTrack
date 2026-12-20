import { getCategories, createCategory, updateCategory } from "./category.service.js";
import { AppError } from "../../utils/AppError.js";

function validateCategoryId(id) {
    const uuidPattern =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (!uuidPattern.test(id)) {
        throw new AppError("Invalid category ID.", 400);
    }
}

export async function getMyCategories(req, res, next) {
    try {
        const categories = await getCategories(
            req.db,
            req.user.id
        );

        return res.status(200).json({
            message: "Categories retrieved successfully.",
            categories
        });

    } catch (error) {
        next(error);
    }
}

export async function createMyCategory(req, res, next) {
    try {
        const { name, type } = req.body ?? {};

        if (typeof name !== "string" || !name.trim()) {
            throw new AppError("Category name is required.", 400);
        }

        const trimmedName = name.trim();

        if (trimmedName.length > 100) {
            throw new AppError(
                "Category name cannot exceed 100 characters.",
                400
            );
        }

        if (!["income", "expense"].includes(type)) {
            throw new AppError(
                "Category type must be income or expense.",
                400
            );
        }

        const category = await createCategory(
            req.db,
            req.user.id,
            trimmedName,
            type
        );

        return res.status(201).json({
            message: "Category created successfully.",
            category
        });

    } catch (error) {
        next(error);
    }
}

export async function renameMyCategory(req, res, next) {
    try {
        const { id } = req.params;
        const { name } = req.body ?? {};

        validateCategoryId(id);

        if (typeof name !== "string" || !name.trim()) {
            throw new AppError("Category name is required.", 400);
        }

        const trimmedName = name.trim();

        if (trimmedName.length > 100) {
            throw new AppError(
                "Category name cannot exceed 100 characters.",
                400
            );
        }

        const category = await updateCategory(
            req.db,
            req.user.id,
            id,
            { name: trimmedName }
        );

        if (!category) {
            throw new AppError("Category not found.", 404);
        }

        return res.status(200).json({
            message: "Category renamed successfully.",
            category
        });

    } catch (error) {
        next(error);
    }
}

export async function archiveMyCategory(req, res, next) {
    try {
        const { id } = req.params;

        validateCategoryId(id);

        const category = await updateCategory(
            req.db,
            req.user.id,
            id,
            { is_archived: true }
        );

        if (!category) {
            throw new AppError("Category not found.", 404);
        }

        return res.status(200).json({
            message: "Category archived successfully.",
            category
        });

    } catch (error) {
        next(error);
    }
}