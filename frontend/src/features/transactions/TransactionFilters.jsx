import { useState } from "react";

const INITIAL_FILTERS = {
    search: "",
    type: "",
    currency: "",
    category_id: "",
    from: "",
    to: ""
};

function TransactionFilters({
    categories,
    onApply,
    disabled
}) {
    const [filters, setFilters] = useState(INITIAL_FILTERS);

    function handleChange(event) {
        const { name, value } = event.target;

        setFilters((previousFilters) => ({
            ...previousFilters,
            [name]: value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        onApply(filters);
    }

    function handleReset() {
        setFilters(INITIAL_FILTERS);

        onApply(INITIAL_FILTERS);
    }

    return (
        <section>
            <h2>Filter Transactions</h2>

            <form onSubmit={handleSubmit}>
                <fieldset disabled={disabled}>
                    <div>
                        <label htmlFor="filterSearch">
                            Search description
                        </label>

                        <input
                            id="filterSearch"
                            name="search"
                            type="search"
                            placeholder="Search transactions..."
                            value={filters.search}
                            onChange={handleChange}
                            maxLength={100}
                        />
                    </div>

                    <div>
                        <label htmlFor="filterType">
                            Transaction type
                        </label>

                        <select
                            id="filterType"
                            name="type"
                            value={filters.type}
                            onChange={handleChange}
                        >
                            <option value="">All types</option>
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="filterCurrency">
                            Currency
                        </label>

                        <select
                            id="filterCurrency"
                            name="currency"
                            value={filters.currency}
                            onChange={handleChange}
                        >
                            <option value="">All currencies</option>
                            <option value="USD">USD</option>
                            <option value="KHR">KHR</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="filterCategory">
                            Category
                        </label>

                        <select
                            id="filterCategory"
                            name="category_id"
                            value={filters.category_id}
                            onChange={handleChange}
                        >
                            <option value="">All categories</option>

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

                    <div>
                        <label htmlFor="filterFrom">
                            From date
                        </label>

                        <input
                            id="filterFrom"
                            name="from"
                            type="date"
                            value={filters.from}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="filterTo">
                            To date
                        </label>

                        <input
                            id="filterTo"
                            name="to"
                            type="date"
                            value={filters.to}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit">
                        Apply Filters
                    </button>

                    <button
                        type="button"
                        onClick={handleReset}
                    >
                        Clear Filters
                    </button>
                </fieldset>
            </form>
        </section>
    );
}

export default TransactionFilters;