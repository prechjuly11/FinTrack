import { useEffect, useState } from "react";
import { apiGet } from "../../lib/apiClient";

function formatMoney(amount, currency) {
    const symbol = currency === "USD" ? "$" : "៛";

    const value = String(amount);

    const negative = value.startsWith("-");

    const unsigned = negative
        ? value.slice(1)
        : value;

    const [whole, fraction = ""] = unsigned.split(".");

    const formattedWhole = whole.replace(
        /\B(?=(\d{3})+(?!\d))/g,
        ","
    );

    return (
        `${negative ? "-" : ""}${symbol}` +
        `${formattedWhole}.${fraction.padEnd(2, "0")}`
    );
}

function DashboardSummary() {
    const [summary, setSummary] = useState([]);
    const [month, setMonth] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadSummary() {
            try {
                const result = await apiGet(
                    "/api/dashboard/summary"
                );

                if (!cancelled) {
                    setSummary(result.summary);
                    setMonth(result.month);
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

        loadSummary();

        return () => {
            cancelled = true;
        };
    }, []);

    if (loading) {
        return <p>Loading financial summary...</p>;
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    return (
        <section>
            <h2>Financial Overview</h2>

            <p>Month: {month.slice(0, 7)}</p>

            {summary.map((item) => (
                <section key={item.currency}>
                    <h3>{item.currency}</h3>

                    <div>
                        <h4>Total Income</h4>
                        <p>
                            {formatMoney(
                                item.total_income,
                                item.currency
                            )}
                        </p>
                    </div>

                    <div>
                        <h4>Total Expenses</h4>
                        <p>
                            {formatMoney(
                                item.total_expenses,
                                item.currency
                            )}
                        </p>
                    </div>

                    <div>
                        <h4>Monthly Net Balance</h4>
                        <p>
                            {formatMoney(
                                item.net_balance,
                                item.currency
                            )}
                        </p>
                    </div>

                    <div>
                        <h4>Total Transactions</h4>
                        <p>{item.transaction_count}</p>
                    </div>
                </section>
            ))}
        </section>
    );
}

export default DashboardSummary;