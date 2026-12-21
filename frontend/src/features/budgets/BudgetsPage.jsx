import {
    useEffect,
    useState
} from "react";

import {
    apiGet,
    apiPost,
    apiPatch,
    apiDelete
} from "../../lib/apiClient";

import {
    currentMonth,
    monthQuery,
    formatMoney
} from "../../lib/finance";

import { useSettings } from "../settings/SettingsContext";


// ==========================================
// BUDGETS PAGE
// ==========================================

export default function BudgetsPage() {

    const { t, currency } = useSettings();


    // Budget data states.

    const [month, setMonth] = useState(currentMonth);

    const [budgets, setBudgets] = useState([]);

    const [categories, setCategories] = useState([]);


    // Budget form state.

    const [form, setForm] = useState({
        category_id: "",
        amount: "",
        currency: currency
    });

    const [editingId, setEditingId] = useState(null);


    // Request states.

    const [busy, setBusy] = useState(false);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [version, setVersion] = useState(0);


    // ==========================================
    // LOAD BUDGETS AND CATEGORIES
    // ==========================================

    useEffect(() => {

        let active = true;

        async function loadBudgets() {
            try {

                const [
                    budgetResult,
                    categoryResult
                ] = await Promise.all([

                    apiGet(
                        `/api/budgets?${monthQuery(month)}`
                    ),

                    apiGet(
                        "/api/categories"
                    )

                ]);

                if (active) {

                    setBudgets(budgetResult.budgets);

                    setCategories(categoryResult.categories);

                    setLoading(false);

                }

            } catch (error) {

                if (active) {

                    setError(error.message);

                    setLoading(false);

                }

            }
        }

        loadBudgets();

        return () => {
            active = false;
        };

    }, [month, version]);


    // ==========================================
    // HANDLE FORM INPUT CHANGES
    // ==========================================

    function handleChange(event) {

        const { name, value } = event.target;

        setForm((previousForm) => ({
            ...previousForm,

            [name]: value
        }));
    }


    // ==========================================
    // RESET BUDGET FORM
    // ==========================================

    function resetForm() {

        setEditingId(null);

        setForm({
            category_id: "",
            amount: "",
            currency: currency
        });
    }


    // ==========================================
    // HANDLE MONTH SELECTION
    // ==========================================

    function handleMonthChange(event) {

        const selectedMonth = event.target.value;

        if (selectedMonth) {

            setMonth(selectedMonth);

            setLoading(true);

            setBudgets([]);

            setError("");

            resetForm();

        }
    }


    // ==========================================
    // CREATE OR UPDATE BUDGET
    // ==========================================

    async function handleSave(event) {
        event.preventDefault();

        setBusy(true);
        setError("");

        try {

            const body = {
                ...form,

                month: `${month}-01`
            };


            if (editingId) {

                await apiPatch(
                    `/api/budgets/${editingId}`,
                    body
                );

            } else {

                await apiPost(
                    "/api/budgets",
                    body
                );

            }


            resetForm();

            setVersion(
                (previousVersion) =>
                    previousVersion + 1
            );

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // EDIT BUDGET
    // ==========================================

    function handleEdit(budget) {

        setEditingId(budget.id);

        setError("");

        setForm({
            category_id: budget.category_id,

            amount: budget.amount,

            currency: budget.currency
        });
    }


    // ==========================================
    // DELETE BUDGET
    // ==========================================

    async function handleDelete(budgetId) {

        const confirmed = window.confirm(
            "Delete this budget? Transactions will remain."
        );

        if (!confirmed) {
            return;
        }

        setBusy(true);
        setError("");

        try {

            await apiDelete(
                `/api/budgets/${budgetId}`
            );

            resetForm();

            setVersion(
                (previousVersion) =>
                    previousVersion + 1
            );

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // AVAILABLE EXPENSE CATEGORIES
    // ==========================================

    const availableCategories = categories.filter(
        (category) =>

            category.type === "expense" &&

            (
                !category.is_archived ||
                category.id === form.category_id
            )
    );


    // ==========================================
    // RENDER BUDGETS PAGE
    // ==========================================

    return (
        <main>

            {/* Page Header */}

            <h1>
                {t("Budgets", "ថវិកា")}
            </h1>

            <p>
                {t(
                    "Set monthly spending limits by category.",
                    "កំណត់កម្រិតចំណាយប្រចាំខែតាមប្រភេទ។"
                )}
            </p>


            {/* Month Selection */}

            <label className="month-control">

                {t("Month", "ខែ")}

                <input
                    type="month"
                    value={month}
                    onChange={handleMonthChange}
                    disabled={busy}
                />

            </label>


            {/* Budget Form */}

            <section>

                <h2>
                    {editingId
                        ? t("Edit budget", "កែថវិកា")
                        : t("New budget", "ថវិកាថ្មី")
                    }
                </h2>

                <form onSubmit={handleSave}>

                    <fieldset disabled={busy}>


                        {/* Category Selection */}

                        <label>

                            {t("Category", "ប្រភេទ")}

                            <select
                                name="category_id"
                                value={form.category_id}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    {t(
                                        "Select a category",
                                        "ជ្រើសរើសប្រភេទ"
                                    )}
                                </option>

                                {availableCategories.map(
                                    (category) => (

                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}

                                            {category.is_archived
                                                ? " (Archived)"
                                                : ""}
                                        </option>

                                    )
                                )}

                            </select>

                        </label>


                        {/* Budget Amount */}

                        <label>

                            {t(
                                "Amount",
                                "ចំនួនទឹកប្រាក់"
                            )}

                            <input
                                name="amount"
                                type="number"
                                min="0.01"
                                max="999999999999.99"
                                step="0.01"
                                value={form.amount}
                                onChange={handleChange}
                                required
                            />

                        </label>


                        {/* Currency Selection */}

                        <label>

                            {t(
                                "Currency",
                                "រូបិយប័ណ្ណ"
                            )}

                            <select
                                name="currency"
                                value={form.currency}
                                onChange={handleChange}
                            >

                                <option value="USD">
                                    USD
                                </option>

                                <option value="KHR">
                                    KHR
                                </option>

                            </select>

                        </label>


                        {/* Form Actions */}

                        <button type="submit">
                            {busy
                                ? t(
                                    "Saving...",
                                    "កំពុងរក្សាទុក..."
                                )
                                : t(
                                    "Save budget",
                                    "រក្សាទុកថវិកា"
                                )
                            }
                        </button>

                        {editingId && (

                            <button
                                type="button"
                                className="secondary"
                                onClick={resetForm}
                            >
                                {t("Cancel", "បោះបង់")}
                            </button>

                        )}

                    </fieldset>

                </form>

            </section>


            {/* Error Message */}

            {error && (
                <p role="alert">
                    {error}
                </p>
            )}


            {/* Budget List */}

            {loading ? (

                <p>
                    {t(
                        "Loading budgets...",
                        "កំពុងទាញយកទិន្នន័យ..."
                    )}
                </p>

            ) : (

                <div className="metric-grid">

                    {budgets.map((budget) => (

                        <section key={budget.id}>


                            {/* Budget Header */}

                            <div className="list-row">

                                <h2>
                                    {budget.category_name}
                                </h2>

                                <span
                                    className={
                                        `status ${budget.status}`
                                    }
                                >
                                    {budget.status}
                                </span>

                            </div>


                            {/* Budget Spending */}

                            <strong>

                                {formatMoney(
                                    budget.spent,
                                    budget.currency
                                )}

                                {" / "}

                                {formatMoney(
                                    budget.amount,
                                    budget.currency
                                )}

                            </strong>


                            {/* Budget Progress Bar */}

                            <progress
                                max="100"
                                value={
                                    Math.min(
                                        100,
                                        Number(budget.usage)
                                    )
                                }
                                aria-label={
                                    `${budget.category_name} spending progress`
                                }
                            />


                            {/* Remaining Budget */}

                            <p>

                                {budget.usage}%

                                {" · "}

                                {formatMoney(
                                    budget.remaining,
                                    budget.currency
                                )}

                                {" "}

                                {t(
                                    "remaining",
                                    "នៅសល់"
                                )}

                            </p>


                            {/* Budget Spending Warnings */}

                            {budget.status !== "normal" && (

                                <p role="status">

                                    {Number(budget.usage) >= 100

                                        ? t(
                                            "Budget limit reached or exceeded.",
                                            "បានដល់ឬលើសថវិកា។"
                                        )

                                        : t(
                                            "You have used at least 80% of your budget.",
                                            "បានប្រើយ៉ាងតិច ៨០% នៃថវិកា។"
                                        )

                                    }

                                </p>

                            )}


                            {/* Missing Exchange Rate Warning */}

                            {budget.missing_rates > 0 && (

                                <p role="alert">

                                    Incomplete spending total:

                                    {" "}

                                    {budget.missing_rates}

                                    {" "}

                                    missing exchange rate(s).

                                </p>

                            )}


                            {/* Budget Actions */}

                            <div className="actions">

                                <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() =>
                                        handleEdit(budget)
                                    }
                                >
                                    {t("Edit", "កែប្រែ")}
                                </button>

                                <button
                                    type="button"
                                    className="danger"
                                    disabled={busy}
                                    onClick={() =>
                                        handleDelete(budget.id)
                                    }
                                >
                                    {t("Delete", "លុប")}
                                </button>

                            </div>

                        </section>

                    ))}


                    {/* Empty Budget List */}

                    {budgets.length === 0 && (

                        <p>
                            {t(
                                "No budgets for this month.",
                                "មិនមានថវិកាសម្រាប់ខែនេះទេ។"
                            )}
                        </p>

                    )}

                </div>

            )}

        </main>
    );
}