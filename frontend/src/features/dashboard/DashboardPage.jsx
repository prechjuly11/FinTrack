import {
    useEffect,
    useState
} from "react";

import { Link } from "react-router";

import { apiGet } from "../../lib/apiClient";

import {
    currentMonth,
    monthQuery,
    formatMoney
} from "../../lib/finance";

import { useSettings } from "../settings/SettingsContext";

import DashboardTrends from "./DashboardTrends";


// ==========================================
// DASHBOARD PAGE
// ==========================================

export default function DashboardPage() {

    const {
        profile,
        t,
        currency
    } = useSettings();


    // Dashboard states.

    const [month, setMonth] = useState(
        currentMonth
    );

    const [data, setData] = useState(null);

    const [error, setError] = useState("");


    // ==========================================
    // LOAD DASHBOARD DATA
    // ==========================================

    useEffect(() => {

        let active = true;

        async function loadDashboard() {
            try {

                const query = monthQuery(month);

                const [
                    converted,
                    native,
                    breakdown,
                    recent
                ] = await Promise.all([

                    apiGet(
                        `/api/dashboard/converted?${query}&currency=${currency}`
                    ),

                    apiGet(
                        `/api/dashboard/summary?${query}`
                    ),

                    apiGet(
                        `/api/dashboard/breakdown?${query}`
                    ),

                    apiGet(
                        "/api/transactions?limit=5"
                    )

                ]);

                if (active) {

                    setData({
                        converted: converted.summary,

                        native: native.summary,

                        breakdown: breakdown.breakdown,

                        recent: recent.transactions
                    });

                    setError("");
                }

            } catch (error) {

                if (active) {
                    setError(error.message);
                }

            }
        }

        loadDashboard();

        return () => {
            active = false;
        };

    }, [month, currency]);


    // ==========================================
    // HANDLE MONTH SELECTION
    // ==========================================

    function handleMonthChange(event) {

        const selectedMonth = event.target.value;

        if (selectedMonth) {

            setData(null);

            setError("");

            setMonth(selectedMonth);

        }
    }


    // ==========================================
    // PREPARE SUMMARY CARDS
    // ==========================================

    const summary = data?.converted;

    const summaryCards = [
        {
            key: "income",
            english: "Income",
            khmer: "ចំណូល"
        },
        {
            key: "expenses",
            english: "Expenses",
            khmer: "ចំណាយ"
        },
        {
            key: "net",
            english: "Net balance",
            khmer: "សមតុល្យ"
        },
        {
            key: "savings",
            english: "Savings",
            khmer: "ប្រាក់សន្សំ"
        },
        {
            key: "available",
            english: "Available after savings",
            khmer: "ប្រាក់នៅសល់"
        }
    ];


    // ==========================================
    // RENDER DASHBOARD
    // ==========================================

    return (
        <main>

            {/* Page Header */}

            <header className="page-header">

                <div>

                    <p className="eyebrow">
                        {t(
                            "Personal finance",
                            "ហិរញ្ញវត្ថុផ្ទាល់ខ្លួន"
                        )}
                    </p>

                    <h1>
                        {t(
                            "Overview",
                            "ទិដ្ឋភាពទូទៅ"
                        )}
                    </h1>

                    <p>
                        {t("Welcome", "សួស្តី")}

                        {profile?.display_name
                            ? `, ${profile.display_name}!`
                            : "!"
                        }
                    </p>

                </div>

                <Link
                    className="primary-link"
                    to="/transactions"
                >
                    {t(
                        "+ Add transaction",
                        "+ បន្ថែមប្រតិបត្តិការ"
                    )}
                </Link>

            </header>


            {/* Month Selection */}

            <label className="month-control">

                {t("Month", "ខែ")}

                <input
                    type="month"
                    value={month}
                    onChange={handleMonthChange}
                />

            </label>


            {/* Loading and Error States */}

            {error && (
                <p role="alert">
                    {error}
                </p>
            )}

            {!data && !error && (
                <p>
                    {t(
                        "Loading dashboard...",
                        "កំពុងទាញយកទិន្នន័យ..."
                    )}
                </p>
            )}


            {summary && (

                <>

                    {/* Financial Summary Cards */}

                    <div className="metric-grid">

                        {summaryCards.map((card) => (

                            <section
                                key={card.key}
                                className="metric"
                            >

                                <small>
                                    {t(
                                        card.english,
                                        card.khmer
                                    )}
                                </small>

                                <strong>
                                    {formatMoney(
                                        summary[card.key],
                                        summary.currency
                                    )}
                                </strong>

                            </section>

                        ))}

                    </div>


                    {/* Missing Exchange Rate Warning */}

                    {Number(summary.missing_rates) > 0 && (

                        <p role="alert">

                            Converted totals are incomplete.

                            {" "}

                            {summary.missing_rates}

                            {" "}

                            record(s) do not have an exchange rate.

                            Original currency totals are shown below.

                        </p>

                    )}


                    {/* Original Currency Summary */}

                    <section>

                        <h2>
                            {t(
                                "Original currency totals",
                                "សរុបតាមរូបិយប័ណ្ណ"
                            )}
                        </h2>

                        <div className="table-wrap">

                            <table>

                                <thead>

                                    <tr>

                                        <th>
                                            {t(
                                                "Currency",
                                                "រូបិយប័ណ្ណ"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "Income",
                                                "ចំណូល"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "Expenses",
                                                "ចំណាយ"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "Net",
                                                "សមតុល្យ"
                                            )}
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {data.native.map((row) => (

                                        <tr key={row.currency}>

                                            <td>
                                                {row.currency}
                                            </td>

                                            <td>
                                                {formatMoney(
                                                    row.total_income,
                                                    row.currency
                                                )}
                                            </td>

                                            <td>
                                                {formatMoney(
                                                    row.total_expenses,
                                                    row.currency
                                                )}
                                            </td>

                                            <td>
                                                {formatMoney(
                                                    row.net_balance,
                                                    row.currency
                                                )}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </section>


                    {/* Financial Trends and Expense Breakdown */}

                    <div className="two-col">

                        <DashboardTrends
                            key={month}
                            selectedMonth={month}
                        />

                        <section>

                            <h2>
                                {t(
                                    "Spending by category",
                                    "ចំណាយតាមប្រភេទ"
                                )}
                            </h2>

                            {data.breakdown.length > 0 ? (

                                data.breakdown.map((row) => (

                                    <div
                                        className="list-row"
                                        key={
                                            row.category_id +
                                            row.currency
                                        }
                                    >

                                        <span>
                                            {row.name}
                                        </span>

                                        <strong>
                                            {formatMoney(
                                                row.amount,
                                                row.currency
                                            )}
                                        </strong>

                                    </div>

                                ))

                            ) : (

                                <p>
                                    {t(
                                        "No expenses this month.",
                                        "មិនមានការចំណាយក្នុងខែនេះទេ។"
                                    )}
                                </p>

                            )}

                        </section>

                    </div>


                    {/* Recent Transactions */}

                    <section>

                        <h2>
                            {t(
                                "Recent transactions",
                                "ប្រតិបត្តិការថ្មីៗ"
                            )}
                        </h2>

                        {data.recent.length > 0 ? (

                            data.recent.map((transaction) => (

                                <div
                                    className="list-row"
                                    key={transaction.id}
                                >

                                    <span>

                                        {
                                            transaction.description ||
                                            transaction.category?.name ||
                                            "Transaction"
                                        }

                                        <small>
                                            {transaction.transaction_date}
                                        </small>

                                    </span>

                                    <strong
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

                                    </strong>

                                </div>

                            ))

                        ) : (

                            <p>
                                {t(
                                    "No transactions yet.",
                                    "មិនទាន់មានប្រតិបត្តិការទេ។"
                                )}
                            </p>

                        )}

                        <Link to="/transactions">

                            {t(
                                "View all transactions",
                                "មើលទាំងអស់"
                            )}

                        </Link>

                    </section>

                </>

            )}

        </main>
    );
}