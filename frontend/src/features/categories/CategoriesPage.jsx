import { useEffect, useState } from "react";
import { Link } from "react-router";
import { apiGet, apiPost, apiPatch } from "../../lib/apiClient";

function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [name, setName] = useState("");
    const [type, setType] = useState("expense");

    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [success, setSuccess] = useState("");

    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        let cancelled = false;

        async function loadCategories() {
            try {
                const result = await apiGet("/api/categories");

                if (!cancelled) {
                    setCategories(result.categories);
                }
            } catch (error) {
                if (!cancelled) {
                    setError(error.message);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadCategories();

        return () => {
            cancelled = true;
        };
    }, []);

    async function handleCreateCategory(event) {
        event.preventDefault();

        setSubmitError("");
        setSuccess("");
        setSubmitting(true);

        try {
            const result = await apiPost("/api/categories", {
                name: name,
                type: type
            });

            setCategories((previousCategories) =>
                [...previousCategories, result.category]
                    .sort((a, b) => a.name.localeCompare(b.name))
            );

            setName("");
            setType("expense");

            setSuccess(result.message);

        } catch (error) {
            setSubmitError(error.message);

        } finally {
            setSubmitting(false);
        }
    }

    function updateCategoryInState(updatedCategory) {
        setCategories((previousCategories) =>
            previousCategories
                .map((category) =>
                    category.id === updatedCategory.id
                        ? updatedCategory
                        : category
                )
                .sort((a, b) => a.name.localeCompare(b.name))
        );
    }

    async function handleRenameCategory(category) {
        const newName = window.prompt(
            "Enter the new category name:",
            category.name
        );

        if (newName === null) {
            return;
        }

        setSubmitError("");
        setSuccess("");

        if (!newName.trim()) {
            setSubmitError("Category name is required.");
            return;
        }

        if (newName.trim() === category.name) {
            return;
        }

        setUpdating(true);

        try {
            const result = await apiPatch(
                `/api/categories/${category.id}`,
                {
                    name: newName.trim()
                }
            );

            updateCategoryInState(result.category);

            setSuccess(result.message);

        } catch (error) {
            setSubmitError(error.message);

        } finally {
            setUpdating(false);
        }
    }

    async function handleArchiveCategory(category) {
        const confirmed = window.confirm(
            `Are you sure you want to archive "${category.name}"?`
        );

        if (!confirmed) {
            return;
        }

        setSubmitError("");
        setSuccess("");
        setUpdating(true);

        try {
            const result = await apiPatch(
                `/api/categories/${category.id}/archive`,
                {}
            );

            updateCategoryInState(result.category);

            setSuccess(result.message);

        } catch (error) {
            setSubmitError(error.message);

        } finally {
            setUpdating(false);
        }
    }

    return (
        <main>
            <h1>Categories</h1>

            <Link to="/dashboard">
                Back to Dashboard
            </Link>

            {!loading && !error && (
                <section>
                    <h2>Create Category</h2>

                    <form onSubmit={handleCreateCategory}>
                        <div>
                            <label htmlFor="categoryName">
                                Category name
                            </label>

                            <input
                                id="categoryName"
                                type="text"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                maxLength={100}
                                required
                                disabled={submitting}
                            />
                        </div>

                        <div>
                            <label htmlFor="categoryType">
                                Category type
                            </label>

                            <select
                                id="categoryType"
                                value={type}
                                onChange={(event) => setType(event.target.value)}
                                disabled={submitting}
                            >
                                <option value="expense">Expense</option>
                                <option value="income">Income</option>
                            </select>
                        </div>

                        {submitError && (
                            <p role="alert">{submitError}</p>
                        )}

                        {success && (
                            <p role="status">{success}</p>
                        )}

                        <button type="submit" disabled={submitting || updating}>
                            {submitting
                                ? "Creating..."
                                : "Create Category"}
                        </button>
                    </form>
                </section>
            )}

            {loading && <p>Loading categories...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && categories.length === 0 && (
                <p>No categories found.</p>
            )}

            {!loading && !error && categories.length > 0 && (
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Origin</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {categories.map((category) => (
                            <tr key={category.id}>
                                <td>{category.name}</td>
                                <td>{category.type}</td>
                                <td>
                                    {category.is_default
                                        ? "Default"
                                        : "Custom"}
                                </td>
                                <td>
                                    {category.is_archived
                                        ? "Archived"
                                        : "Active"}
                                </td>

                                <td>
                                    <button
                                        type="button"
                                        onClick={() => handleRenameCategory(category)}
                                        disabled={submitting || updating}
                                    >
                                        Rename
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleArchiveCategory(category)}
                                        disabled={
                                            submitting ||
                                            updating ||
                                            category.is_archived
                                        }
                                    >
                                        Archive
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </main>
    );
}

export default CategoriesPage;