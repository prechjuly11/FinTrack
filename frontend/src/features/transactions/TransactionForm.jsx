import { useState } from "react";

import {
    apiPost,
    apiPatch
} from "../../lib/apiClient";

import { today } from "../../lib/finance";

import { useSettings } from "../settings/SettingsContext";


// ==========================================
// INITIAL TRANSACTION FORM VALUES
// ==========================================

function getInitialForm(
    transaction = null,
    preferredCurrency = "USD"
) {
    return {
        type: transaction?.type ?? "expense",

        category_id: transaction?.category_id ?? "",

        amount: transaction
            ? String(transaction.amount)
            : "",

        currency: transaction?.currency
            ?? preferredCurrency,

        transaction_date: transaction?.transaction_date
            ?? today(),

        description: transaction?.description ?? ""
    };
}


// ==========================================
// TRANSACTION FORM COMPONENT
// ==========================================

function TransactionForm({
    categories,
    transaction = null,
    onSaved,
    onCancel,
    submitting,
    setSubmitting
}) {

    const { currency, t } = useSettings();

    const [form, setForm] = useState(
        () => getInitialForm(
            transaction,
            currency
        )
    );

    const [error, setError] = useState("");

    const isEditing = transaction !== null;


    // ==========================================
    // FILTER AVAILABLE CATEGORIES
    // ==========================================

    const availableCategories = categories.filter(
        (category) =>

            category.type === form.type &&

            (
                !category.is_archived ||
                category.id === transaction?.category_id
            )
    );


    // ==========================================
    // HANDLE FORM INPUT CHANGES
    // ==========================================

    function handleChange(event) {

        const { name, value } = event.target;

        setForm((previousForm) => ({
            ...previousForm,

            [name]: value,

            ...(name === "type"
                ? { category_id: "" }
                : {})
        }));
    }


    // ==========================================
    // CREATE OR UPDATE TRANSACTION
    // ==========================================

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSubmitting(true);

        try {

            let result;

            if (isEditing) {

                result = await apiPatch(
                    `/api/transactions/${transaction.id}`,
                    form
                );

            } else {

                result = await apiPost(
                    "/api/transactions",
                    form
                );

            }


            // Notify the parent component.

            await onSaved(
                result.transaction,
                result.message
            );


            // Reset the form after creating a transaction.

            if (!isEditing) {

                setForm(
                    getInitialForm(
                        null,
                        currency
                    )
                );

            }

        } catch (error) {

            setError(error.message);

        } finally {

            setSubmitting(false);

        }
    }


    // ==========================================
    // RENDER TRANSACTION FORM
    // ==========================================

    return (
        <section>

            <h2>

                {isEditing

                    ? t(
                        "Edit Transaction",
                        "កែប្រែប្រតិបត្តិការ"
                    )

                    : t(
                        "Add Transaction",
                        "បន្ថែមប្រតិបត្តិការ"
                    )

                }

            </h2>

            <form onSubmit={handleSubmit}>

                <fieldset disabled={submitting}>


                    {/* Transaction Type */}

                    <div>

                        <label htmlFor="transactionType">
                            {t(
                                "Transaction type",
                                "ប្រភេទប្រតិបត្តិការ"
                            )}
                        </label>

                        <select
                            id="transactionType"
                            name="type"
                            value={form.type}
                            onChange={handleChange}
                        >

                            <option value="expense">
                                {t("Expense", "ចំណាយ")}
                            </option>

                            <option value="income">
                                {t("Income", "ចំណូល")}
                            </option>

                        </select>

                    </div>


                    {/* Transaction Category */}

                    <div>

                        <label htmlFor="transactionCategory">
                            {t(
                                "Category",
                                "ប្រភេទ"
                            )}
                        </label>

                        <select
                            id="transactionCategory"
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

                    </div>


                    {/* Transaction Amount */}

                    <div>

                        <label htmlFor="transactionAmount">
                            {t(
                                "Amount",
                                "ចំនួនទឹកប្រាក់"
                            )}
                        </label>

                        <input
                            id="transactionAmount"
                            name="amount"
                            type="number"
                            min="0.01"
                            max="999999999999.99"
                            step="0.01"
                            value={form.amount}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* Transaction Currency */}

                    <div>

                        <label htmlFor="transactionCurrency">
                            {t(
                                "Currency",
                                "រូបិយប័ណ្ណ"
                            )}
                        </label>

                        <select
                            id="transactionCurrency"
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

                    </div>


                    {/* Transaction Date */}

                    <div>

                        <label htmlFor="transactionDate">
                            {t(
                                "Transaction date",
                                "កាលបរិច្ឆេទ"
                            )}
                        </label>

                        <input
                            id="transactionDate"
                            name="transaction_date"
                            type="date"
                            max={today()}
                            value={form.transaction_date}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* Transaction Description */}

                    <div>

                        <label htmlFor="transactionDescription">
                            {t(
                                "Description (optional)",
                                "ការពិពណ៌នា (មិនចាំបាច់)"
                            )}
                        </label>

                        <textarea
                            id="transactionDescription"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            maxLength={500}
                        />

                    </div>


                    {/* Empty Category Warning */}

                    {availableCategories.length === 0 && (

                        <p>
                            {t(
                                "No active categories for this transaction type.",
                                "មិនមានប្រភេទសកម្មសម្រាប់ប្រតិបត្តិការនេះទេ។"
                            )}
                        </p>

                    )}


                    {/* Submit Button */}

                    <button
                        type="submit"
                        disabled={
                            submitting ||
                            availableCategories.length === 0
                        }
                    >

                        {submitting

                            ? t(
                                "Saving...",
                                "កំពុងរក្សាទុក..."
                            )

                            : isEditing

                                ? t(
                                    "Save Changes",
                                    "រក្សាទុកការកែប្រែ"
                                )

                                : t(
                                    "Add Transaction",
                                    "បន្ថែមប្រតិបត្តិការ"
                                )

                        }

                    </button>


                    {/* Cancel Editing Button */}

                    {isEditing && (

                        <button
                            type="button"
                            className="secondary"
                            onClick={onCancel}
                            disabled={submitting}
                        >
                            {t(
                                "Cancel",
                                "បោះបង់"
                            )}
                        </button>

                    )}

                </fieldset>


                {/* Error Message */}

                {error && (

                    <p role="alert">
                        {error}
                    </p>

                )}

            </form>

        </section>
    );
}


export default TransactionForm;