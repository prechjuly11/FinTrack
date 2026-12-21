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
    today,
    formatMoney
} from "../../lib/finance";

import { useSettings } from "../settings/SettingsContext";


// ==========================================
// SAVINGS CONTRIBUTIONS COMPONENT
// ==========================================

function Contributions({ goal, onChanged }) {

    const { t } = useSettings();

    const [contributions, setContributions] = useState([]);

    const [form, setForm] = useState({
        amount: "",
        currency: goal.currency,
        contribution_date: today()
    });

    const [error, setError] = useState("");

    const [busy, setBusy] = useState(false);

    const [version, setVersion] = useState(0);

    const path = `/api/savings/${goal.id}/contributions`;


    // ==========================================
    // LOAD SAVINGS CONTRIBUTIONS
    // ==========================================

    useEffect(() => {

        let active = true;

        async function loadContributions() {
            try {

                const result = await apiGet(path);

                if (active) {
                    setContributions(
                        result.contributions
                    );
                }

            } catch (error) {

                if (active) {
                    setError(error.message);
                }

            }
        }

        loadContributions();

        return () => {
            active = false;
        };

    }, [path, version]);


    // ==========================================
    // HANDLE CONTRIBUTION INPUT CHANGES
    // ==========================================

    function handleChange(event) {

        const { name, value } = event.target;

        setForm((previousForm) => ({
            ...previousForm,

            [name]: value
        }));
    }


    // ==========================================
    // ADD SAVINGS CONTRIBUTION
    // ==========================================

    async function handleSubmit(event) {
        event.preventDefault();

        setBusy(true);
        setError("");

        try {

            await apiPost(
                path,
                form
            );

            setForm((previousForm) => ({
                ...previousForm,

                amount: ""
            }));

            setVersion(
                (previousVersion) =>
                    previousVersion + 1
            );

            onChanged();

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // DELETE SAVINGS CONTRIBUTION
    // ==========================================

    async function handleRemove(contributionId) {

        const confirmed = window.confirm(
            "Remove this contribution?"
        );

        if (!confirmed) {
            return;
        }

        setBusy(true);
        setError("");

        try {

            await apiDelete(
                `${path}/${contributionId}`
            );

            setVersion(
                (previousVersion) =>
                    previousVersion + 1
            );

            onChanged();

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // RENDER SAVINGS CONTRIBUTIONS
    // ==========================================

    return (
        <div className="contributions">

            <h3>
                {t(
                    "Contributions",
                    "ប្រាក់សន្សំ"
                )}
            </h3>


            {/* Contribution Form */}

            {!goal.is_archived && (

                <form onSubmit={handleSubmit}>

                    <fieldset disabled={busy}>


                        {/* Contribution Amount */}

                        <label>

                            {t(
                                "Amount",
                                "ចំនួនទឹកប្រាក់"
                            )}

                            <input
                                name="amount"
                                type="number"
                                min="0.01"
                                step="0.01"
                                max="999999999999.99"
                                value={form.amount}
                                onChange={handleChange}
                                required
                            />

                        </label>


                        {/* Contribution Currency */}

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


                        {/* Contribution Date */}

                        <label>

                            {t(
                                "Date",
                                "កាលបរិច្ឆេទ"
                            )}

                            <input
                                name="contribution_date"
                                type="date"
                                max={today()}
                                value={form.contribution_date}
                                onChange={handleChange}
                                required
                            />

                        </label>


                        <button type="submit">

                            {busy
                                ? t(
                                    "Saving...",
                                    "កំពុងរក្សាទុក..."
                                )
                                : t(
                                    "Add contribution",
                                    "បន្ថែមប្រាក់សន្សំ"
                                )
                            }

                        </button>

                    </fieldset>

                </form>

            )}


            {/* Error Message */}

            {error && (
                <p role="alert">
                    {error}
                </p>
            )}


            {/* Contribution History */}

            {contributions.map((contribution) => (

                <div
                    className="list-row"
                    key={contribution.id}
                >

                    <span>

                        {contribution.contribution_date}

                        {" · "}

                        {formatMoney(
                            contribution.amount,
                            contribution.currency
                        )}

                    </span>

                    <button
                        type="button"
                        className="danger"
                        disabled={busy}
                        onClick={() =>
                            handleRemove(contribution.id)
                        }
                    >
                        {t("Remove", "លុប")}
                    </button>

                </div>

            ))}

        </div>
    );
}


// ==========================================
// SAVINGS PAGE COMPONENT
// ==========================================

export default function SavingsPage() {

    const { t, currency } = useSettings();


    // Initial form values.

    function getInitialForm() {
        return {
            name: "",

            target_amount: "",

            currency: currency,

            target_date: ""
        };
    }


    // Savings goal states.

    const [form, setForm] = useState(
        getInitialForm
    );

    const [goals, setGoals] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [openGoalId, setOpenGoalId] = useState(null);


    // Request states.

    const [busy, setBusy] = useState(false);

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(true);

    const [version, setVersion] = useState(0);


    // ==========================================
    // REFRESH SAVINGS GOALS
    // ==========================================

    function refreshGoals() {
        setVersion(
            (previousVersion) =>
                previousVersion + 1
        );
    }


    // ==========================================
    // LOAD SAVINGS GOALS
    // ==========================================

    useEffect(() => {

        let active = true;

        async function loadGoals() {
            try {

                const result = await apiGet(
                    "/api/savings"
                );

                if (active) {

                    setGoals(result.goals);

                    setLoading(false);

                }

            } catch (error) {

                if (active) {

                    setError(error.message);

                    setLoading(false);

                }

            }
        }

        loadGoals();

        return () => {
            active = false;
        };

    }, [version]);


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
    // RESET SAVINGS FORM
    // ==========================================

    function resetForm() {

        setEditingId(null);

        setForm(getInitialForm());

    }


    // ==========================================
    // CREATE OR UPDATE SAVINGS GOAL
    // ==========================================

    async function handleSave(event) {
        event.preventDefault();

        setBusy(true);
        setError("");

        try {

            if (editingId) {

                await apiPatch(
                    `/api/savings/${editingId}`,
                    form
                );

            } else {

                await apiPost(
                    "/api/savings",
                    form
                );

            }

            resetForm();

            refreshGoals();

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // EDIT SAVINGS GOAL
    // ==========================================

    function handleEdit(goal) {

        setEditingId(goal.id);

        setError("");

        setForm({
            name: goal.name,

            target_amount: goal.target_amount,

            currency: goal.currency,

            target_date: goal.target_date || ""
        });
    }


    // ==========================================
    // ARCHIVE SAVINGS GOAL
    // ==========================================

    async function handleArchive(goalId) {

        const confirmed = window.confirm(
            "Archive this goal? Its contributions will be preserved."
        );

        if (!confirmed) {
            return;
        }

        setBusy(true);
        setError("");

        try {

            await apiPatch(
                `/api/savings/${goalId}/archive`,
                {}
            );

            resetForm();

            refreshGoals();

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // TOGGLE CONTRIBUTION HISTORY
    // ==========================================

    function toggleContributions(goalId) {

        setOpenGoalId(
            (previousId) =>
                previousId === goalId
                    ? null
                    : goalId
        );
    }


    // ==========================================
    // RENDER SAVINGS PAGE
    // ==========================================

    return (
        <main>

            {/* Page Header */}

            <h1>
                {t(
                    "Savings goals",
                    "គោលដៅសន្សំ"
                )}
            </h1>

            <p>
                {t(
                    "Set goals and track contributions separately from expenses.",
                    "កំណត់គោលដៅ និងតាមដានប្រាក់សន្សំដាច់ដោយឡែកពីចំណាយ។"
                )}
            </p>


            {/* Savings Goal Form */}

            <section>

                <h2>

                    {editingId
                        ? t(
                            "Edit goal",
                            "កែគោលដៅ"
                        )
                        : t(
                            "New goal",
                            "គោលដៅថ្មី"
                        )
                    }

                </h2>

                <form onSubmit={handleSave}>

                    <fieldset disabled={busy}>


                        {/* Goal Name */}

                        <label>

                            {t(
                                "Goal name",
                                "ឈ្មោះគោលដៅ"
                            )}

                            <input
                                name="name"
                                type="text"
                                value={form.name}
                                onChange={handleChange}
                                maxLength={100}
                                required
                            />

                        </label>


                        {/* Target Amount */}

                        <label>

                            {t(
                                "Target amount",
                                "ចំនួនគោលដៅ"
                            )}

                            <input
                                name="target_amount"
                                type="number"
                                min="0.01"
                                max="999999999999.99"
                                step="0.01"
                                value={form.target_amount}
                                onChange={handleChange}
                                required
                            />

                        </label>


                        {/* Goal Currency */}

                        <label>

                            {t(
                                "Currency",
                                "រូបិយប័ណ្ណ"
                            )}

                            <select
                                name="currency"
                                value={form.currency}
                                onChange={handleChange}
                                disabled={Boolean(editingId)}
                            >

                                <option value="USD">
                                    USD
                                </option>

                                <option value="KHR">
                                    KHR
                                </option>

                            </select>

                        </label>


                        {/* Optional Target Date */}

                        <label>

                            {t(
                                "Target date (optional)",
                                "កាលបរិច្ឆេទគោលដៅ (មិនចាំបាច់)"
                            )}

                            <input
                                name="target_date"
                                type="date"
                                value={form.target_date}
                                onChange={handleChange}
                            />

                        </label>


                        {/* Form Actions */}

                        <button type="submit">

                            {busy
                                ? t(
                                    "Saving...",
                                    "កំពុងរក្សាទុក..."
                                )
                                : t(
                                    "Save goal",
                                    "រក្សាទុកគោលដៅ"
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


            {/* Savings Goal List */}

            {loading ? (

                <p>
                    {t(
                        "Loading savings goals...",
                        "កំពុងទាញយកទិន្នន័យ..."
                    )}
                </p>

            ) : (

                goals.map((goal) => (

                    <section key={goal.id}>


                        {/* Goal Header */}

                        <div className="list-row">

                            <h2>
                                {goal.name}
                            </h2>

                            <span className="status">

                                {goal.is_archived

                                    ? t(
                                        "Archived",
                                        "បានទុកក្នុងបណ្ណសារ"
                                    )

                                    : goal.achieved

                                        ? t(
                                            "Achieved",
                                            "សម្រេចបាន"
                                        )

                                        : t(
                                            "Active",
                                            "សកម្ម"
                                        )

                                }

                            </span>

                        </div>


                        {/* Savings Amount */}

                        <strong>

                            {formatMoney(
                                goal.saved,
                                goal.currency
                            )}

                            {" / "}

                            {formatMoney(
                                goal.target_amount,
                                goal.currency
                            )}

                        </strong>


                        {/* Savings Progress Bar */}

                        <progress
                            max="100"
                            value={
                                Math.min(
                                    100,
                                    Number(goal.progress)
                                )
                            }
                            aria-label={
                                `${goal.name} savings progress`
                            }
                        />


                        {/* Progress Percentage */}

                        <p>

                            {goal.progress}%

                            {goal.target_date &&
                                ` · Target: ${goal.target_date}`
                            }

                        </p>


                        {/* Missing Exchange Rate Warning */}

                        {goal.missing_rates > 0 && (

                            <p role="alert">

                                Incomplete savings total:

                                {" "}

                                {goal.missing_rates}

                                {" "}

                                missing exchange rate(s).

                            </p>

                        )}


                        {/* Goal Actions */}

                        <div className="actions">

                            <button
                                type="button"
                                onClick={() =>
                                    toggleContributions(goal.id)
                                }
                            >

                                {openGoalId === goal.id

                                    ? t(
                                        "Hide contributions",
                                        "លាក់ប្រាក់សន្សំ"
                                    )

                                    : t(
                                        "Show contributions",
                                        "បង្ហាញប្រាក់សន្សំ"
                                    )

                                }

                            </button>


                            {!goal.is_archived && (

                                <>

                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() =>
                                            handleEdit(goal)
                                        }
                                    >
                                        {t("Edit", "កែប្រែ")}
                                    </button>

                                    <button
                                        type="button"
                                        className="secondary"
                                        disabled={busy}
                                        onClick={() =>
                                            handleArchive(goal.id)
                                        }
                                    >
                                        {t(
                                            "Archive",
                                            "ទុកក្នុងបណ្ណសារ"
                                        )}
                                    </button>

                                </>

                            )}

                        </div>


                        {/* Contribution Component */}

                        {openGoalId === goal.id && (

                            <Contributions
                                goal={goal}
                                onChanged={refreshGoals}
                            />

                        )}

                    </section>

                ))

            )}


            {/* Empty Savings Goal List */}

            {!loading && goals.length === 0 && (

                <p>
                    {t(
                        "No savings goals yet.",
                        "មិនទាន់មានគោលដៅសន្សំទេ។"
                    )}
                </p>

            )}

        </main>
    );
}