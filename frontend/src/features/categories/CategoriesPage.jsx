import {
    useEffect,
    useState
} from "react";

import {
    apiGet,
    apiPost,
    apiPatch
} from "../../lib/apiClient";

import { useSettings } from "../settings/SettingsContext";


// ==========================================
// CATEGORIES PAGE COMPONENT
// ==========================================

function CategoriesPage() {

    const { t } = useSettings();


    // Category states.

    const [categories, setCategories] = useState([]);

    const [name, setName] = useState("");

    const [type, setType] = useState("expense");


    // Request states.

    const [loading, setLoading] = useState(true);

    const [submitting, setSubmitting] = useState(false);

    const [updating, setUpdating] = useState(false);


    // Error and success states.

    const [error, setError] = useState("");

    const [submitError, setSubmitError] = useState("");

    const [success, setSuccess] = useState("");


    // ==========================================
    // LOAD USER CATEGORIES
    // ==========================================

    useEffect(() => {

        let cancelled = false;

        async function loadCategories() {
            try {

                const result = await apiGet(
                    "/api/categories"
                );

                if (!cancelled) {
                    setCategories(
                        result.categories
                    );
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


    // ==========================================
    // CREATE CATEGORY
    // ==========================================

    async function handleCreateCategory(event) {
        event.preventDefault();

        setSubmitError("");

        setSuccess("");

        setSubmitting(true);

        try {

            const result = await apiPost(
                "/api/categories",
                {
                    name: name,

                    type: type
                }
            );


            // Add the new category to the current list.

            setCategories((previousCategories) =>

                [
                    ...previousCategories,
                    result.category
                ].sort(
                    (a, b) =>
                        a.name.localeCompare(b.name)
                )

            );


            // Reset form values.

            setName("");

            setType("expense");

            setSuccess(result.message);

        } catch (error) {

            setSubmitError(error.message);

        } finally {

            setSubmitting(false);

        }
    }


    // ==========================================
    // UPDATE CATEGORY IN REACT STATE
    // ==========================================

    function updateCategoryInState(updatedCategory) {

        setCategories((previousCategories) =>

            previousCategories

                .map((category) =>

                    category.id === updatedCategory.id

                        ? updatedCategory

                        : category

                )

                .sort(
                    (a, b) =>
                        a.name.localeCompare(b.name)
                )

        );
    }


    // ==========================================
    // RENAME CATEGORY
    // ==========================================

    async function handleRenameCategory(category) {

        const newName = window.prompt(
            t(
                "Enter the new category name:",
                "បញ្ចូលឈ្មោះប្រភេទថ្មី៖"
            ),
            category.name
        );

        if (newName === null) {
            return;
        }

        setSubmitError("");

        setSuccess("");


        // Validate the new category name.

        if (!newName.trim()) {

            setSubmitError(
                "Category name is required."
            );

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

            updateCategoryInState(
                result.category
            );

            setSuccess(result.message);

        } catch (error) {

            setSubmitError(error.message);

        } finally {

            setUpdating(false);

        }
    }


    // ==========================================
    // ARCHIVE CATEGORY
    // ==========================================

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

            updateCategoryInState(
                result.category
            );

            setSuccess(result.message);

        } catch (error) {

            setSubmitError(error.message);

        } finally {

            setUpdating(false);

        }
    }


    // ==========================================
    // RENDER CATEGORIES PAGE
    // ==========================================

    return (
        <main>

            {/* Page Header */}

            <h1>
                {t(
                    "Categories",
                    "ប្រភេទ"
                )}
            </h1>


            {/* Create Category Form */}

            {!loading && !error && (

                <section>

                    <h2>
                        {t(
                            "Create Category",
                            "បង្កើតប្រភេទ"
                        )}
                    </h2>

                    <form onSubmit={handleCreateCategory}>


                        {/* Category Name */}

                        <div>

                            <label htmlFor="categoryName">

                                {t(
                                    "Category name",
                                    "ឈ្មោះប្រភេទ"
                                )}

                            </label>

                            <input
                                id="categoryName"
                                type="text"
                                value={name}
                                onChange={(event) =>
                                    setName(event.target.value)
                                }
                                maxLength={100}
                                disabled={submitting || updating}
                                required
                            />

                        </div>


                        {/* Category Type */}

                        <div>

                            <label htmlFor="categoryType">

                                {t(
                                    "Category type",
                                    "ប្រភេទប្រតិបត្តិការ"
                                )}

                            </label>

                            <select
                                id="categoryType"
                                value={type}
                                onChange={(event) =>
                                    setType(event.target.value)
                                }
                                disabled={submitting || updating}
                            >

                                <option value="expense">
                                    {t(
                                        "Expense",
                                        "ចំណាយ"
                                    )}
                                </option>

                                <option value="income">
                                    {t(
                                        "Income",
                                        "ចំណូល"
                                    )}
                                </option>

                            </select>

                        </div>


                        {/* Error Message */}

                        {submitError && (

                            <p role="alert">
                                {submitError}
                            </p>

                        )}


                        {/* Success Message */}

                        {success && (

                            <p role="status">
                                {success}
                            </p>

                        )}


                        {/* Submit Button */}

                        <button
                            type="submit"
                            disabled={
                                submitting ||
                                updating
                            }
                        >

                            {submitting

                                ? t(
                                    "Creating...",
                                    "កំពុងបង្កើត..."
                                )

                                : t(
                                    "Create Category",
                                    "បង្កើតប្រភេទ"
                                )

                            }

                        </button>

                    </form>

                </section>

            )}


            {/* Loading State */}

            {loading && (

                <p>
                    {t(
                        "Loading categories...",
                        "កំពុងទាញយកប្រភេទ..."
                    )}
                </p>

            )}


            {/* General Error */}

            {error && (

                <p role="alert">
                    {error}
                </p>

            )}


            {/* Empty Category List */}

            {!loading &&
                !error &&
                categories.length === 0 && (

                    <p>

                        {t(
                            "No categories found.",
                            "រកមិនឃើញប្រភេទ។"
                        )}

                    </p>

                )}


            {/* Category List */}

            {!loading &&
                !error &&
                categories.length > 0 && (

                    <section>

                        <h2>
                            {t(
                                "Your categories",
                                "ប្រភេទរបស់អ្នក"
                            )}
                        </h2>

                        <div className="table-wrap">

                            <table>

                                <thead>

                                    <tr>

                                        <th>
                                            {t(
                                                "Name",
                                                "ឈ្មោះ"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "Type",
                                                "ប្រភេទ"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "Origin",
                                                "ប្រភព"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "Status",
                                                "ស្ថានភាព"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "Actions",
                                                "សកម្មភាព"
                                            )}
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {categories.map((category) => (

                                        <tr key={category.id}>


                                            {/* Category Name */}

                                            <td>
                                                {category.name}
                                            </td>


                                            {/* Category Type */}

                                            <td>

                                                {category.type === "income"

                                                    ? t(
                                                        "Income",
                                                        "ចំណូល"
                                                    )

                                                    : t(
                                                        "Expense",
                                                        "ចំណាយ"
                                                    )

                                                }

                                            </td>


                                            {/* Category Origin */}

                                            <td>

                                                {category.is_default

                                                    ? t(
                                                        "Default",
                                                        "លំនាំដើម"
                                                    )

                                                    : t(
                                                        "Custom",
                                                        "ផ្ទាល់ខ្លួន"
                                                    )

                                                }

                                            </td>


                                            {/* Category Status */}

                                            <td>

                                                <span className="status">

                                                    {category.is_archived

                                                        ? t(
                                                            "Archived",
                                                            "បានទុកក្នុងបណ្ណសារ"
                                                        )

                                                        : t(
                                                            "Active",
                                                            "សកម្ម"
                                                        )

                                                    }

                                                </span>

                                            </td>


                                            {/* Category Actions */}

                                            <td>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRenameCategory(
                                                            category
                                                        )
                                                    }
                                                    disabled={
                                                        submitting ||
                                                        updating
                                                    }
                                                >
                                                    {t(
                                                        "Rename",
                                                        "ប្តូរឈ្មោះ"
                                                    )}
                                                </button>

                                                <button
                                                    type="button"
                                                    className="secondary"
                                                    onClick={() =>
                                                        handleArchiveCategory(
                                                            category
                                                        )
                                                    }
                                                    disabled={
                                                        submitting ||
                                                        updating ||
                                                        category.is_archived
                                                    }
                                                >
                                                    {t(
                                                        "Archive",
                                                        "ទុកក្នុងបណ្ណសារ"
                                                    )}
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </section>

                )}

        </main>
    );
}


export default CategoriesPage;