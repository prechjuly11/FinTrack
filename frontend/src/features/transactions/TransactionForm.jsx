import { useState } from "react";
import { apiPost, apiPatch } from "../../lib/apiClient";

function getCambodiaToday() {
    return new Date(
        Date.now() + 7 * 60 * 60 * 1000
    ).toISOString().slice(0, 10);
}

function getInitialForm(transaction = null) {
    return {
        type: transaction?.type ?? "expense",

        category_id: transaction?.category_id ?? "",

        amount: transaction
            ? String(transaction.amount)
            : "",

        currency: transaction?.currency ?? "USD",

        transaction_date:
            transaction?.transaction_date ?? getCambodiaToday(),

        description: transaction?.description ?? ""
    };
}

function TransactionForm({
    categories,
    transaction = null,
    onSaved,
    onCancel,
    submitting,
    setSubmitting
}) {
    const [form, setForm] = useState(
        () => getInitialForm(transaction)
    );

    const [error, setError] = useState("");

    const isEditing = transaction !== null;

    const availableCategories = categories.filter(
    (category) =>
        category.type === form.type &&
        (
            !category.is_archived ||
            category.id === transaction?.category_id
        )
    );

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previousForm) => ({
            ...previousForm,
            [name]: value,
            ...(name === "type" ? { category_id: "" } : {})
        }));
    }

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

            await onSaved(
                result.transaction,
                result.message
            );

            if (!isEditing) {
                setForm(getInitialForm());
            }

        } catch (error) {
            setError(error.message);

        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section>
            <h2>
                {isEditing ? "Edit Transaction" : "Add Transaction"}
            </h2>

            <form onSubmit={handleSubmit}>
                <fieldset disabled={submitting}>
                    <div>
                        <label htmlFor="transactionType">
                            Transaction type
                        </label>

                        <select
                            id="transactionType"
                            name="type"
                            value={form.type}
                            onChange={handleChange}
                        >
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="transactionCategory">
                            Category
                        </label>

                        <select
                            id="transactionCategory"
                            name="category_id"
                            value={form.category_id}
                            onChange={handleChange}
                            required
                        >
                            <option value="">
                                Select a category
                            </option>

                            {availableCategories.map((category) => (
                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.name}
                                    {category.is_archived ? " (Archived)" : ""}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="transactionAmount">
                            Amount
                        </label>

                        <input
                            id="transactionAmount"
                            name="amount"
                            type="number"
                            min="0.01"
                            step="0.01"
                            max="999999999999.99"
                            value={form.amount}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="transactionCurrency">
                            Currency
                        </label>

                        <select
                            id="transactionCurrency"
                            name="currency"
                            value={form.currency}
                            onChange={handleChange}
                        >
                            <option value="USD">USD</option>
                            <option value="KHR">KHR</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="transactionDate">
                            Transaction date
                        </label>

                        <input
                            id="transactionDate"
                            name="transaction_date"
                            type="date"
                            max={getCambodiaToday()}
                            value={form.transaction_date}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="transactionDescription">
                            Description (optional)
                        </label>

                        <textarea
                            id="transactionDescription"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            maxLength={500}
                        />
                    </div>

                    {availableCategories.length === 0 && (
                        <p>No active categories for this transaction type.</p>
                    )}

                    <button
                        type="submit"
                        disabled={
                            submitting ||
                            availableCategories.length === 0
                        }
                    >
                        {submitting
                            ? "Saving..."
                            : isEditing
                                ? "Save Changes"
                                : "Add Transaction"}
                    </button>
                    {isEditing && (
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={submitting}
                        >
                            Cancel
                        </button> 
                    )}
                </fieldset>

                {error && <p role="alert">{error}</p>}
            </form>
        </section>
    );
}

export default TransactionForm;