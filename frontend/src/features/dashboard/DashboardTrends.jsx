import { useEffect, useState } from "react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import { apiGet } from "../../lib/apiClient";

function DashboardTrends() {
    const [trends, setTrends] = useState([]);
    const [currency, setCurrency] = useState("USD");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadTrends() {
            try {
                const result = await apiGet(
                    "/api/dashboard/trends"
                );

                if (!cancelled) {
                    setTrends(result.trends);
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

        loadTrends();

        return () => {
            cancelled = true;
        };
    }, []);

    const chartData = trends
        .filter((item) => item.currency === currency)
        .map((item) => ({
            month: item.month.slice(0, 7),
            income: Number(item.total_income),
            expenses: Number(item.total_expenses)
        }));

    if (loading) {
        return <p>Loading financial trends...</p>;
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    return (
        <section>
            <h2>Income vs. Expenses</h2>

            <p>Last six months</p>

            <label htmlFor="chartCurrency">
                Currency
            </label>

            <select
                id="chartCurrency"
                value={currency}
                onChange={(event) =>
                    setCurrency(event.target.value)
                }
            >
                <option value="USD">USD</option>
                <option value="KHR">KHR</option>
            </select>

            <div style={{
                width: "100%",
                minWidth: 0,
                height: 350
            }}>
                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >
                    <BarChart data={chartData}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                        />

                        <XAxis dataKey="month" />

                        <YAxis />

                        <Tooltip
                            formatter={(value) =>
                                `${currency} ${Number(value)
                                    .toLocaleString("en-US", {
                                        maximumFractionDigits: 2
                                    })}`
                            }
                        />

                        <Legend />

                        <Bar
                            dataKey="income"
                            name="Income"
                            fill="#16a34a"
                        />

                        <Bar
                            dataKey="expenses"
                            name="Expenses"
                            fill="#ef4444"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}

export default DashboardTrends;