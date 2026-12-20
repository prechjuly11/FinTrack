import { useEffect, useState } from "react";
import { Link } from "react-router";
import { apiGet, apiDelete } from "../../lib/apiClient";
import TransactionForm from "./TransactionForm";
import TransactionFilters from "./TransactionFilters";

function TransactionsPage() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [categories, setCategories] = useState([]);

    const [editingTransaction, setEditingTransaction] =
    useState(null);

    const [saving, setSaving] = useState(false);

    const [notice, setNotice] = useState("");

    const [deleteError, setDeleteError] = useState("");
    const [appliedQuery, setAppliedQuery] = useState("");
    const [filterError, setFilterError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadTransactions() {
            try {
                const [transactionResult, categoryResult] =
                    await Promise.all([
                        apiGet("/api/transactions"),
                        apiGet("/api/categories")
                    ]);

                if (!cancelled) {
                    setTransactions(transactionResult.transactions);
                    setCategories(categoryResult.categories);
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

        loadTransactions();

        return () => {
            cancelled = true;
        };
    }, []);

    async function handleTransactionSaved(transaction, message) {
        setNotice(message);
        setEditingTransaction(null);

        try {
            const result = await apiGet(
                `/api/transactions${appliedQuery}`
            );

            setTransactions(result.transactions);

        } catch {
            setNotice(
                `${message} The list may be outdated. Apply the filters again to refresh it.`
            );
        }
    }

    async function handleDeleteTransaction(transaction) {
        const confirmed = window.confirm(
            `Are you sure you want to delete this transaction for ${transaction.amount} ${transaction.currency}?`
        );

        if (!confirmed) {
            return;
        }

        setDeleteError("");
        setNotice("");
        setSaving(true);

        try {
            const result = await apiDelete(
                `/api/transactions/${transaction.id}`
            );

            setTransactions((previousTransactions) =>
                previousTransactions.filter(
                    (item) => item.id !== result.id
                )
            );

            if (editingTransaction?.id === result.id) {
                setEditingTransaction(null);
            }

            setNotice(result.message);

            try {
                const latest = await apiGet(`/api/transactions${appliedQuery}`);
                setTransactions(latest.transactions);

            } catch {
                setNotice(
                    `${result.message} Refresh the page to update the full list.`
                );
            }

        } catch (error) {
            setDeleteError(error.message);

        } finally {
            setSaving(false);
        }
    }

    async function handleApplyFilters(filters) {
        setFilterError("");
        setSaving(true);

        try {
            const params = new URLSearchParams();

            Object.entries(filters).forEach(([key, value]) => {
                if (value.trim()) {
                    params.set(key, value.trim());
                }
            });

            const queryString = params.toString();

            const query = queryString
                ? `?${queryString}`
                : "";

            const result = await apiGet(
                `/api/transactions${query}`
            );

            setTransactions(result.transactions);
            setAppliedQuery(query);
            setNotice("");

        } catch (error) {
            setFilterError(
                `${error.message} Showing previous results.`
            );

        } finally {
            setSaving(false);
        }
    }

    return (
        <main>
            <h1>Transactions</h1>

            <Link to="/dashboard">
                Back to Dashboard
            </Link>

            {!loading && !error && (
                <TransactionForm
                    key={editingTransaction?.id ?? "new"}
                    categories={categories}
                    transaction={editingTransaction}
                    onSaved={handleTransactionSaved}
                    onCancel={() => setEditingTransaction(null)}
                    submitting={saving}
                    setSubmitting={setSaving}
                />
            )}
            {notice && <p role="status">{notice}</p>}

            {deleteError && (
                <p role="alert">{deleteError}</p>
            )}

            {loading && <p>Loading transactions...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && transactions.length === 0 && (
                <p>No transactions found.</p>
            )}
                {!loading && !error && (
                    <TransactionFilters
                        categories={categories}
                        onApply={handleApplyFilters}
                        disabled={saving}
                    />
                )}

                {filterError && (
                    <p role="alert">{filterError}</p>
                )}
            {!loading && !error && transactions.length > 0 && (
                <>
                    <p>Showing {transactions.length} matching transactions (maximum 100).</p>

                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Description</th>
                                <th>Category</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Currency</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {transactions.map((transaction) => (
                                <tr key={transaction.id}>
                                    <td>{transaction.transaction_date}</td>

                                    <td>
                                        {transaction.description || "—"}
                                    </td>

                                    <td>
                                        {transaction.category?.name
                                            ?? "Unknown category"}
                                    </td>

                                    <td>{transaction.type}</td>

                                    <td>
                                        {transaction.type === "income"
                                            ? "+"
                                            : "-"}

                                        {transaction.amount}
                                    </td>

                                    <td>{transaction.currency}</td>
                                    <td>
                                        <button
                                            type="button"
                                            disabled={
                                                saving ||
                                                transaction.exchange_rate_id != null
                                            }
                                            onClick={() => {
                                                setNotice("");
                                                setDeleteError("");
                                                setEditingTransaction(transaction);
                                            }}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            disabled={saving}
                                            onClick={() =>
                                                handleDeleteTransaction(transaction)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            )}
        </main>
    );
}

export default TransactionsPage;