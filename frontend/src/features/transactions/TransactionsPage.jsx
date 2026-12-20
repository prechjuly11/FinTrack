import { useEffect, useState } from "react";
import { Link } from "react-router";
import { apiGet } from "../../lib/apiClient";
import TransactionForm from "./TransactionForm";

function TransactionsPage() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [categories, setCategories] = useState([]);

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

    function handleTransactionCreated(transaction) {
        setTransactions((previousTransactions) =>
            [transaction, ...previousTransactions]
                .sort((a, b) =>
                    b.transaction_date.localeCompare(a.transaction_date) ||
                    new Date(b.created_at) - new Date(a.created_at) ||
                    b.id.localeCompare(a.id)
                )
                .slice(0, 100)
        );
    }

    return (
        <main>
            <h1>Transactions</h1>

            <Link to="/dashboard">
                Back to Dashboard
            </Link>

            {!loading && !error && (
                <TransactionForm
                    categories={categories}
                    onCreated={handleTransactionCreated}
                />
            )}

            {loading && <p>Loading transactions...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && transactions.length === 0 && (
                <p>No transactions found.</p>
            )}

            {!loading && !error && transactions.length > 0 && (
                <>
                    <p>Showing up to 100 recent transactions.</p>

                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Description</th>
                                <th>Category</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Currency</th>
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