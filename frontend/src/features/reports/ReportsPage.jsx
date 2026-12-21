import {
    useEffect,
    useState
} from "react";

import {
    apiGet,
    apiPost
} from "../../lib/apiClient";

import {
    currentMonth,
    monthQuery,
    formatMoney
} from "../../lib/finance";

import {
    downloadCSV,
    parseCSV
} from "../../lib/csv";

import { useSettings } from "../settings/SettingsContext";

import DashboardTrends from "../dashboard/DashboardTrends";


// ==========================================
// REPORTS PAGE
// ==========================================

export default function ReportsPage() {

    const { t } = useSettings();


    // Report states.

    const [month, setMonth] = useState(currentMonth);

    const [breakdown, setBreakdown] = useState([]);

    const [categories, setCategories] = useState([]);


    // CSV import preview state.

    const [preview, setPreview] = useState([]);


    // Request states.

    const [busy, setBusy] = useState(false);

    const [error, setError] = useState("");

    const [notice, setNotice] = useState("");

    const [version, setVersion] = useState(0);


    // ==========================================
    // LOAD REPORT DATA
    // ==========================================

    useEffect(() => {

        let active = true;

        async function loadReports() {
            try {

                const [
                    breakdownResult,
                    categoryResult
                ] = await Promise.all([

                    apiGet(
                        `/api/dashboard/breakdown?${monthQuery(month)}`
                    ),

                    apiGet(
                        "/api/categories"
                    )

                ]);

                if (active) {

                    setBreakdown(
                        breakdownResult.breakdown
                    );

                    setCategories(
                        categoryResult.categories
                    );

                }

            } catch (error) {

                if (active) {
                    setError(error.message);
                }

            }
        }

        loadReports();

        return () => {
            active = false;
        };

    }, [month, version]);


    // ==========================================
    // HANDLE MONTH SELECTION
    // ==========================================

    function handleMonthChange(event) {

        const selectedMonth = event.target.value;

        if (selectedMonth) {

            setBreakdown([]);

            setMonth(selectedMonth);

            setError("");

        }
    }


    // ==========================================
    // EXPORT ALL TRANSACTIONS TO CSV
    // ==========================================

    async function handleExport() {

        setBusy(true);
        setError("");
        setNotice("");

        try {

            const allTransactions = [];

            const pageSize = 100;

            const maximumRecords = 100000;


            // Retrieve transactions page by page.

            for (
                let offset = 0;
                offset <= maximumRecords;
                offset += pageSize
            ) {

                const result = await apiGet(
                    `/api/transactions?limit=${pageSize}&offset=${offset}`
                );

                if (
                    allTransactions.length +
                    result.transactions.length >
                    maximumRecords
                ) {
                    throw new Error(
                        "Export exceeds 100,000 records."
                    );
                }

                allTransactions.push(
                    ...result.transactions
                );


                // Export when the final page is reached.

                if (
                    result.transactions.length < pageSize
                ) {

                    downloadCSV(
                        "fintrack-transactions.csv",
                        allTransactions
                    );

                    setNotice(
                        `Exported ${allTransactions.length} records successfully.`
                    );

                    return;
                }

            }

            throw new Error(
                "Unable to complete the export."
            );

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // DOWNLOAD CSV TEMPLATE
    // ==========================================

    function handleDownloadTemplate() {

        downloadCSV(
            "fintrack-template.csv",
            []
        );
    }


    // ==========================================
    // READ AND VALIDATE CSV FILE
    // ==========================================

    async function handleReadFile(event) {

        setPreview([]);
        setNotice("");
        setError("");

        const file = event.target.files?.[0];

        event.target.value = "";

        if (!file) {
            return;
        }

        try {

            // Restrict file size to 1 MB.

            if (file.size > 1000000) {
                throw new Error(
                    "CSV must be under 1 MB."
                );
            }


            // Read the file contents.

            const content = await file.text();


            // Parse CSV into transaction objects.

            const rows = parseCSV(content);

            setPreview(rows);

        } catch (error) {

            setError(error.message);

        }
    }


    // ==========================================
    // IMPORT CSV TRANSACTIONS
    // ==========================================

    async function handleImport() {

        if (preview.length === 0) {
            return;
        }

        const confirmed = window.confirm(
            `Import ${preview.length} new transactions? Re-importing creates duplicates.`
        );

        if (!confirmed) {
            return;
        }

        setBusy(true);
        setError("");
        setNotice("");

        try {

            const result = await apiPost(
                "/api/transactions/import",
                {
                    rows: preview
                }
            );

            setPreview([]);

            setNotice(
                `Imported ${result.count} transactions successfully.`
            );

            setVersion(
                (previousVersion) =>
                    previousVersion + 1
            );

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // CANCEL CSV IMPORT
    // ==========================================

    function handleCancelImport() {

        setPreview([]);

    }


    // ==========================================
    // FIND CATEGORY NAME BY ID
    // ==========================================

    function getCategoryName(categoryId) {

        const category = categories.find(
            (item) => item.id === categoryId
        );

        return category?.name || "Unknown category";
    }


    // ==========================================
    // RENDER REPORTS PAGE
    // ==========================================

    return (
        <main>

            {/* Page Header */}

            <h1>
                {t(
                    "Reports",
                    "របាយការណ៍"
                )}
            </h1>


            {/* Month Selection */}

            <label className="month-control">

                {t("Month", "ខែ")}

                <input
                    type="month"
                    value={month}
                    onChange={handleMonthChange}
                />

            </label>


            {/* Financial Trends Chart */}

            <DashboardTrends
                key={`${month}:${version}`}
                selectedMonth={month}
            />


            {/* Expense Breakdown */}

            <section>

                <h2>
                    {t(
                        "Expense breakdown",
                        "ចំណាយតាមប្រភេទ"
                    )}
                </h2>

                {breakdown.map((row) => (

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

                ))}

                {breakdown.length === 0 && (

                    <p>
                        {t(
                            "No expenses found.",
                            "រកមិនឃើញការចំណាយទេ។"
                        )}
                    </p>

                )}

            </section>


            {/* Export Transactions */}

            <section>

                <h2>
                    {t(
                        "Export CSV",
                        "នាំចេញ CSV"
                    )}
                </h2>

                <p>
                    Download all transactions in their original
                    currencies. Descriptions beginning with
                    spreadsheet formulas are escaped for safety.
                </p>

                <button
                    type="button"
                    disabled={busy}
                    onClick={handleExport}
                >
                    {t(
                        "Export transactions",
                        "នាំចេញប្រតិបត្តិការ"
                    )}
                </button>

            </section>


            {/* Import Transactions */}

            <section>

                <h2>
                    {t(
                        "Import CSV",
                        "នាំចូល CSV"
                    )}
                </h2>

                <p>
                    Use the CSV template, your own category IDs,
                    and YYYY-MM-DD dates. Import a maximum of
                    500 transactions at a time.
                </p>

                <p>
                    Importing creates new transactions.
                    It does not update existing records.
                </p>


                {/* Download Template */}

                <button
                    type="button"
                    disabled={busy}
                    onClick={handleDownloadTemplate}
                >
                    {t(
                        "Download template",
                        "ទាញយកគំរូ"
                    )}
                </button>


                {/* CSV File Selection */}

                <label>

                    {t(
                        "Choose CSV",
                        "ជ្រើសរើស CSV"
                    )}

                    <input
                        type="file"
                        accept=".csv,text/csv"
                        disabled={busy}
                        onChange={handleReadFile}
                    />

                </label>


                {/* CSV Import Preview */}

                {preview.length > 0 && (

                    <>

                        <p>
                            {preview.length} rows ready to import.
                        </p>

                        {preview.length > 10 && (

                            <p>
                                Showing the first 10 records.
                            </p>

                        )}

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
                                                "Category",
                                                "ប្រភេទ"
                                            )}
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {preview
                                        .slice(0, 10)
                                        .map((row, index) => (

                                            <tr key={index}>

                                                <td>
                                                    {
                                                        row.transaction_date
                                                    }
                                                </td>

                                                <td>
                                                    {row.type}
                                                </td>

                                                <td>

                                                    {row.amount}

                                                    {" "}

                                                    {row.currency}

                                                </td>

                                                <td>
                                                    {getCategoryName(
                                                        row.category_id
                                                    )}
                                                </td>

                                            </tr>

                                        ))}

                                </tbody>

                            </table>

                        </div>


                        {/* Import Actions */}

                        <button
                            type="button"
                            disabled={busy}
                            onClick={handleImport}
                        >
                            {t(
                                "Confirm import",
                                "បញ្ជាក់ការនាំចូល"
                            )}
                        </button>

                        <button
                            type="button"
                            className="secondary"
                            disabled={busy}
                            onClick={handleCancelImport}
                        >
                            {t("Cancel", "បោះបង់")}
                        </button>

                    </>

                )}


                {/* Category IDs Reference */}

                <details>

                    <summary>

                        {t(
                            "Category IDs for CSV",
                            "លេខសម្គាល់ប្រភេទសម្រាប់ CSV"
                        )}

                    </summary>

                    <div className="table-wrap">

                        <table>

                            <thead>

                                <tr>

                                    <th>
                                        {t("Name", "ឈ្មោះ")}
                                    </th>

                                    <th>
                                        {t("Type", "ប្រភេទ")}
                                    </th>

                                    <th>ID</th>

                                </tr>

                            </thead>

                            <tbody>

                                {categories
                                    .filter(
                                        (category) =>
                                            !category.is_archived
                                    )
                                    .map((category) => (

                                        <tr key={category.id}>

                                            <td>
                                                {category.name}
                                            </td>

                                            <td>
                                                {category.type}
                                            </td>

                                            <td>
                                                <code>
                                                    {category.id}
                                                </code>
                                            </td>

                                        </tr>

                                    ))}

                            </tbody>

                        </table>

                    </div>

                </details>

            </section>


            {/* Error and Success Messages */}

            {error && (
                <p role="alert">
                    {error}
                </p>
            )}

            {notice && (
                <p role="status">
                    {notice}
                </p>
            )}

        </main>
    );
}