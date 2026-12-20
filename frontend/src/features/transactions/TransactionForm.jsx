import { useState } from "react";
import { apiPost } from "../../lib/apiClient";

function getCambodiaToday() {
    return new Date(
        Date.now() + 7 * 60 * 60 * 1000
    ).toISOString().slice(0, 10);
}

function getInitialForm() {
    return {
        type: "expense",
        category_id: "",
        amount: "",
        currency: "USD",
        transaction_date: getCambodiaToday(),
        description: ""
    };
}

function TransactionForm({ categories, onCreated }) {
    const [form, setForm] = useState(getInitialForm);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const availableCategories = categories.filter(
        (category) =>
            category.type === form.type &&
            !category.is_archived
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
        setSuccess("");
        setSubmitting(true);

        try {
            const result = await apiPost(
                "/api/transactions",
                form
            );

            onCreated(result.transaction);

            setForm(getInitialForm());
            setSuccess(result.message);

        } catch (error) {
            setError(error.message);

        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section>
            <h2>Add Transaction</h2>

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
                            ? "Creating..."
                            : "Add Transaction"}
                    </button>
                </fieldset>

                {error && <p role="alert">{error}</p>}

                {success && <p role="status">{success}</p>}
            </form>
        </section>
    );
}

export default TransactionForm;