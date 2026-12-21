import {
    useEffect,
    useState
} from "react";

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

import { useSettings } from "../settings/SettingsContext";


// ==========================================
// DASHBOARD FINANCIAL TRENDS
// ==========================================

function DashboardTrends({ selectedMonth }) {

    const { t, currency: preferredCurrency } = useSettings();

    const [trends, setTrends] = useState([]);

    const [currency, setCurrency] = useState(
        preferredCurrency
    );

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // ==========================================
    // LOAD DASHBOARD TRENDS
    // ==========================================

    useEffect(() => {

        let cancelled = false;

        async function loadTrends() {
            setLoading(true);
            setError("");

            try {

                const result = await apiGet(
                    `/api/dashboard/trends?month=${selectedMonth}-01`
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

    }, [selectedMonth]);


    // ==========================================
    // PREPARE CHART DATA
    // ==========================================

    const chartData = trends
        .filter(
            (item) => item.currency === currency
        )
        .map((item) => ({
            month: item.month.slice(0, 7),

            income: Number(item.total_income),

            expenses: Number(item.total_expenses)
        }));


    // ==========================================
    // LOADING STATE
    // ==========================================

    if (loading) {
        return (
            <section>
                <p>
                    {t(
                        "Loading financial trends...",
                        "កំពុងទាញយកទិន្នន័យ..."
                    )}
                </p>
            </section>
        );
    }


    // ==========================================
    // ERROR STATE
    // ==========================================

    if (error) {
        return (
            <section>
                <p role="alert">
                    {error}
                </p>
            </section>
        );
    }


    // ==========================================
    // RENDER FINANCIAL TRENDS
    // ==========================================

    return (
        <section>

            <h2>
                {t(
                    "Income vs. Expenses",
                    "ចំណូល និងចំណាយ"
                )}
            </h2>

            <p>
                {t(
                    "Last six months",
                    "ប្រាំមួយខែចុងក្រោយ"
                )}
            </p>


            {/* Currency Selection */}

            <label htmlFor="chartCurrency">
                {t("Currency", "រូបិយប័ណ្ណ")}
            </label>

            <select
                id="chartCurrency"
                value={currency}
                onChange={(event) =>
                    setCurrency(event.target.value)
                }
            >
                <option value="USD">
                    USD
                </option>

                <option value="KHR">
                    KHR
                </option>
            </select>


            {/* Financial Trends Chart */}

            <div
                style={{
                    width: "100%",
                    minWidth: 0,
                    height: 350
                }}
            >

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
                                    .toLocaleString(
                                        "en-US",
                                        {
                                            maximumFractionDigits: 2
                                        }
                                    )}`
                            }
                        />

                        <Legend />


                        {/* Income Bars */}

                        <Bar
                            dataKey="income"
                            name={t("Income", "ចំណូល")}
                            fill="#16a34a"
                            radius={[4, 4, 0, 0]}
                        />


                        {/* Expense Bars */}

                        <Bar
                            dataKey="expenses"
                            name={t("Expenses", "ចំណាយ")}
                            fill="#ef4444"
                            radius={[4, 4, 0, 0]}
                        />

                    </BarChart>

                </ResponsiveContainer>

            </div>

        </section>
    );
}


export default DashboardTrends;