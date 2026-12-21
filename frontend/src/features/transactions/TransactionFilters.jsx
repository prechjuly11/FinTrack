import { useState } from "react";

import { useSettings } from "../settings/SettingsContext";


// ==========================================
// INITIAL FILTER VALUES
// ==========================================

const INITIAL_FILTERS = {
    search: "",

    type: "",

    currency: "",

    category_id: "",

    from: "",

    to: ""
};


// ==========================================
// TRANSACTION FILTERS COMPONENT
// ==========================================

function TransactionFilters({
    categories,
    onApply,
    disabled
}) {

    const { t } = useSettings();

    const [filters, setFilters] = useState(
        INITIAL_FILTERS
    );


    // ==========================================
    // HANDLE FILTER INPUT CHANGES
    // ==========================================

    function handleChange(event) {

        const { name, value } = event.target;

        setFilters((previousFilters) => ({
            ...previousFilters,

            [name]: value
        }));
    }


    // ==========================================
    // APPLY FILTERS
    // ==========================================

    function handleSubmit(event) {
        event.preventDefault();

        onApply(filters);
    }


    // ==========================================
    // RESET FILTERS
    // ==========================================

    function handleReset() {

        setFilters(INITIAL_FILTERS);

        onApply(INITIAL_FILTERS);

    }


    // ==========================================
    // RENDER TRANSACTION FILTERS
    // ==========================================

    return (
        <section>

            <h2>
                {t(
                    "Filter Transactions",
                    "ត្រងប្រតិបត្តិការ"
                )}
            </h2>

            <form onSubmit={handleSubmit}>

                <fieldset disabled={disabled}>


                    {/* Search Description */}

                    <div>

                        <label htmlFor="filterSearch">

                            {t(
                                "Search description",
                                "ស្វែងរកការពិពណ៌នា"
                            )}

                        </label>

                        <input
                            id="filterSearch"
                            name="search"
                            type="search"
                            placeholder={t(
                                "Search transactions...",
                                "ស្វែងរកប្រតិបត្តិការ..."
                            )}
                            value={filters.search}
                            onChange={handleChange}
                            maxLength={100}
                        />

                    </div>


                    {/* Transaction Type Filter */}

                    <div>

                        <label htmlFor="filterType">

                            {t(
                                "Transaction type",
                                "ប្រភេទប្រតិបត្តិការ"
                            )}

                        </label>

                        <select
                            id="filterType"
                            name="type"
                            value={filters.type}
                            onChange={handleChange}
                        >

                            <option value="">
                                {t(
                                    "All types",
                                    "គ្រប់ប្រភេទ"
                                )}
                            </option>

                            <option value="income">
                                {t(
                                    "Income",
                                    "ចំណូល"
                                )}
                            </option>

                            <option value="expense">
                                {t(
                                    "Expense",
                                    "ចំណាយ"
                                )}
                            </option>

                        </select>

                    </div>


                    {/* Currency Filter */}

                    <div>

                        <label htmlFor="filterCurrency">

                            {t(
                                "Currency",
                                "រូបិយប័ណ្ណ"
                            )}

                        </label>

                        <select
                            id="filterCurrency"
                            name="currency"
                            value={filters.currency}
                            onChange={handleChange}
                        >

                            <option value="">
                                {t(
                                    "All currencies",
                                    "គ្រប់រូបិយប័ណ្ណ"
                                )}
                            </option>

                            <option value="USD">
                                USD
                            </option>

                            <option value="KHR">
                                KHR
                            </option>

                        </select>

                    </div>


                    {/* Category Filter */}

                    <div>

                        <label htmlFor="filterCategory">

                            {t(
                                "Category",
                                "ប្រភេទ"
                            )}

                        </label>

                        <select
                            id="filterCategory"
                            name="category_id"
                            value={filters.category_id}
                            onChange={handleChange}
                        >

                            <option value="">
                                {t(
                                    "All categories",
                                    "គ្រប់ប្រភេទ"
                                )}
                            </option>

                            {categories.map((category) => (

                                <option
                                    key={category.id}
                                    value={category.id}
                                >

                                    {category.name}

                                    {category.is_archived
                                        ? " (Archived)"
                                        : ""}

                                </option>

                            ))}

                        </select>

                    </div>


                    {/* Starting Date Filter */}

                    <div>

                        <label htmlFor="filterFrom">

                            {t(
                                "From date",
                                "ពីកាលបរិច្ឆេទ"
                            )}

                        </label>

                        <input
                            id="filterFrom"
                            name="from"
                            type="date"
                            value={filters.from}
                            onChange={handleChange}
                        />

                    </div>


                    {/* Ending Date Filter */}

                    <div>

                        <label htmlFor="filterTo">

                            {t(
                                "To date",
                                "ដល់កាលបរិច្ឆេទ"
                            )}

                        </label>

                        <input
                            id="filterTo"
                            name="to"
                            type="date"
                            value={filters.to}
                            onChange={handleChange}
                        />

                    </div>


                    {/* Filter Actions */}

                    <button type="submit">

                        {t(
                            "Apply Filters",
                            "អនុវត្តតម្រង"
                        )}

                    </button>

                    <button
                        type="button"
                        className="secondary"
                        onClick={handleReset}
                    >

                        {t(
                            "Clear Filters",
                            "លុបតម្រង"
                        )}

                    </button>

                </fieldset>

            </form>

        </section>
    );
}


export default TransactionFilters;