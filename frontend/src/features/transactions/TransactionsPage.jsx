import {
    useEffect,
    useState
} from "react";

import {
    apiGet,
    apiDelete
} from "../../lib/apiClient";

import { useSettings } from "../settings/SettingsContext";

import { formatMoney } from "../../lib/finance";

import TransactionForm from "./TransactionForm";

import TransactionFilters from "./TransactionFilters";


// ==========================================
// PAGINATION CONFIGURATION
// ==========================================

const PAGE_SIZE = 50;


// ==========================================
// GENERATE PAGINATED API PATH
// ==========================================

function pagePath(query, offset = 0) {

    const params = new URLSearchParams(query);

    params.set("limit", PAGE_SIZE);

    params.set("offset", offset);

    return `/api/transactions?${params.toString()}`;
}


// ==========================================
// TRANSACTIONS PAGE COMPONENT
// ==========================================

function TransactionsPage() {

    const { t } = useSettings();


    // Transaction and category states.

    const [transactions, setTransactions] = useState([]);

    const [categories, setCategories] = useState([]);


    // Request states.

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");

    const [notice, setNotice] = useState("");

    const [deleteError, setDeleteError] = useState("");

    const [filterError, setFilterError] = useState("");


    // Editing state.

    const [
        editingTransaction,
        setEditingTransaction
    ] = useState(null);


    // Filtering and pagination states.

    const [appliedQuery, setAppliedQuery] = useState("");

    const [offset, setOffset] = useState(0);


    // ==========================================
    // LOAD TRANSACTIONS AND CATEGORIES
    // ==========================================

    useEffect(() => {

        let cancelled = false;

        async function loadTransactions() {
            try {

                const [
                    transactionResult,
                    categoryResult
                ] = await Promise.all([

                    apiGet(
                        pagePath("")
                    ),

                    apiGet(
                        "/api/categories"
                    )

                ]);

                if (!cancelled) {

                    setTransactions(
                        transactionResult.transactions
                    );

                    setCategories(
                        categoryResult.categories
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

        loadTransactions();

        return () => {
            cancelled = true;
        };

    }, []);


    // ==========================================
    // HANDLE SUCCESSFUL TRANSACTION SAVE
    // ==========================================

    async function handleTransactionSaved(
        transaction,
        message
    ) {

        setNotice(message);

        setEditingTransaction(null);

        setDeleteError("");

        setFilterError("");

        try {

            const result = await apiGet(
                pagePath(appliedQuery, offset)
            );

            setTransactions(
                result.transactions
            );

        } catch {

            setNotice(
                `${message} The list may be outdated. Apply the filters again to refresh it.`
            );

        }
    }


    // ==========================================
    // HANDLE TRANSACTION EDITING
    // ==========================================

    function handleEditTransaction(transaction) {

        setNotice("");

        setDeleteError("");

        setEditingTransaction(transaction);

    }


    // ==========================================
    // HANDLE TRANSACTION DELETION
    // ==========================================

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


            // Remove the transaction from the current list.

            setTransactions((previousTransactions) =>
                previousTransactions.filter(
                    (item) => item.id !== result.id
                )
            );


            // Cancel editing if the edited transaction was deleted.

            if (editingTransaction?.id === result.id) {

                setEditingTransaction(null);

            }

            setNotice(result.message);


            // Refresh the current page.

            try {

                let nextOffset = offset;

                let latest = await apiGet(
                    pagePath(
                        appliedQuery,
                        nextOffset
                    )
                );


                // Return to the previous page if this page is empty.

                if (
                    latest.transactions.length === 0 &&
                    nextOffset > 0
                ) {

                    nextOffset = Math.max(
                        0,
                        nextOffset - PAGE_SIZE
                    );

                    latest = await apiGet(
                        pagePath(
                            appliedQuery,
                            nextOffset
                        )
                    );

                }

                setOffset(nextOffset);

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


    // ==========================================
    // APPLY TRANSACTION FILTERS
    // ==========================================

    async function handleApplyFilters(filters) {

        setFilterError("");

        setSaving(true);

        try {

            const params = new URLSearchParams();


            // Add nonempty filter values.

            Object.entries(filters).forEach(
                ([key, value]) => {

                    if (value.trim()) {

                        params.set(
                            key,
                            value.trim()
                        );

                    }
                }
            );

            const query = params.toString();


            // Load the first page of filtered results.

            const result = await apiGet(
                pagePath(query)
            );

            setTransactions(
                result.transactions
            );

            setAppliedQuery(query);

            setOffset(0);

            setNotice("");

        } catch (error) {

            setFilterError(
                `${error.message} Showing previous results.`
            );

        } finally {

            setSaving(false);

        }
    }


    // ==========================================
    // CHANGE PAGINATION PAGE
    // ==========================================

    async function changePage(nextOffset) {

        setSaving(true);

        setFilterError("");

        try {

            const result = await apiGet(
                pagePath(
                    appliedQuery,
                    nextOffset
                )
            );

            setTransactions(
                result.transactions
            );

            setOffset(nextOffset);

        } catch (error) {

            setFilterError(error.message);

        } finally {

            setSaving(false);

        }
    }


    // ==========================================
    // RENDER TRANSACTIONS PAGE
    // ==========================================

    return (
        <main>

            {/* Page Header */}

            <h1>
                {t(
                    "Transactions",
                    "ប្រតិបត្តិការ"
                )}
            </h1>


            {/* Transaction Form */}

            {!loading && !error && (

                <TransactionForm
                    key={
                        editingTransaction?.id ??
                        "new"
                    }
                    categories={categories}
                    transaction={editingTransaction}
                    onSaved={handleTransactionSaved}
                    onCancel={() =>
                        setEditingTransaction(null)
                    }
                    submitting={saving}
                    setSubmitting={setSaving}
                />

            )}


            {/* Success Message */}

            {notice && (

                <p role="status">
                    {notice}
                </p>

            )}


            {/* Delete Error */}

            {deleteError && (

                <p role="alert">
                    {deleteError}
                </p>

            )}


            {/* Loading State */}

            {loading && (

                <p>
                    {t(
                        "Loading transactions...",
                        "កំពុងទាញយកប្រតិបត្តិការ..."
                    )}
                </p>

            )}


            {/* General Error */}

            {error && (

                <p role="alert">
                    {error}
                </p>

            )}


            {/* Transaction Filters */}

            {!loading && !error && (

                <TransactionFilters
                    categories={categories}
                    onApply={handleApplyFilters}
                    disabled={saving}
                />

            )}


            {/* Filter Error */}

            {filterError && (

                <p role="alert">
                    {filterError}
                </p>

            )}


            {/* Empty Transaction List */}

            {!loading &&
                !error &&
                transactions.length === 0 && (

                    <p>
                        {t(
                            "No transactions found.",
                            "រកមិនឃើញប្រតិបត្តិការ។"
                        )}
                    </p>

                )}


            {/* Transaction History */}

            {!loading &&
                !error &&
                transactions.length > 0 && (

                    <section>

                        <h2>
                            {t(
                                "Transaction history",
                                "ប្រវត្តិប្រតិបត្តិការ"
                            )}
                        </h2>

                        <p>

                            Showing {offset + 1}–
                            {offset + transactions.length}

                            {" matching transactions."}

                        </p>


                        <div className="table-wrap">

                            <table>

                                <thead>

                                    <tr>

                                        <th>
                                            {t(
                                                "Date",
                                                "កាលបរិច្ឆេទ"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "Description",
                                                "ការពិពណ៌នា"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "Category",
                                                "ប្រភេទ"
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
                                                "Amount",
                                                "ចំនួនទឹកប្រាក់"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "Currency",
                                                "រូបិយប័ណ្ណ"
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

                                    {transactions.map(
                                        (transaction) => (

                                            <tr key={transaction.id}>


                                                {/* Transaction Date */}

                                                <td>
                                                    {
                                                        transaction.transaction_date
                                                    }
                                                </td>


                                                {/* Description */}

                                                <td>
                                                    {
                                                        transaction.description ||
                                                        "—"
                                                    }
                                                </td>


                                                {/* Category */}

                                                <td>
                                                    {
                                                        transaction.category?.name ??
                                                        "Unknown category"
                                                    }
                                                </td>


                                                {/* Transaction Type */}

                                                <td>

                                                    {transaction.type === "income"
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


                                                {/* Transaction Amount */}

                                                <td
                                                    className={
                                                        transaction.type === "income"
                                                            ? "positive"
                                                            : "negative"
                                                    }
                                                >

                                                    {transaction.type === "income"
                                                        ? "+"
                                                        : "−"
                                                    }

                                                    {formatMoney(
                                                        transaction.amount,
                                                        transaction.currency
                                                    )}

                                                </td>


                                                {/* Currency and Rate */}

                                                <td>

                                                    {transaction.currency}

                                                    <small>

                                                        {transaction.exchange_rate

                                                            ? `Rate: ${transaction.exchange_rate.rate} · ${transaction.exchange_rate.effective_at.slice(0, 10)}`

                                                            : "No saved rate"

                                                        }

                                                    </small>

                                                </td>


                                                {/* Transaction Actions */}

                                                <td>

                                                    <button
                                                        type="button"
                                                        disabled={saving}
                                                        onClick={() =>
                                                            handleEditTransaction(
                                                                transaction
                                                            )
                                                        }
                                                    >
                                                        {t(
                                                            "Edit",
                                                            "កែប្រែ"
                                                        )}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="danger"
                                                        disabled={saving}
                                                        onClick={() =>
                                                            handleDeleteTransaction(
                                                                transaction
                                                            )
                                                        }
                                                    >
                                                        {t(
                                                            "Delete",
                                                            "លុប"
                                                        )}
                                                    </button>

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>

                    </section>

                )}


            {/* Pagination Controls */}

            {!loading && !error && (

                <div className="actions">

                    <button
                        type="button"
                        className="secondary"
                        disabled={
                            saving ||
                            offset === 0
                        }
                        onClick={() =>
                            changePage(
                                Math.max(
                                    0,
                                    offset - PAGE_SIZE
                                )
                            )
                        }
                    >
                        {t("Previous", "មុន")}
                    </button>


                    <span>

                        {t("Page", "ទំព័រ")}

                        {" "}

                        {Math.floor(
                            offset / PAGE_SIZE
                        ) + 1}

                    </span>


                    <button
                        type="button"
                        disabled={
                            saving ||
                            transactions.length < PAGE_SIZE
                        }
                        onClick={() =>
                            changePage(
                                offset + PAGE_SIZE
                            )
                        }
                    >
                        {t("Next", "បន្ទាប់")}
                    </button>

                </div>

            )}

        </main>
    );
}


export default TransactionsPage;