import test from "node:test";

import assert from "node:assert/strict";

import {
    makeCSV,
    parseCSV,
    headers
} from "../src/lib/csv.js";


// ==========================================
// TEST DATA
// ==========================================

const transaction = {
    category_id: "abc",

    type: "expense",

    amount: "1.50",

    currency: "USD",

    transaction_date: "2026-12-01",

    description: 'Lunch, "with friends"\nSecond line'
};


// ==========================================
// TEST 1: CSV IMPORT AND EXPORT
// ==========================================

test(
    "CSV roundtrip preserves commas, quotes and newlines",
    () => {

        const csv = makeCSV([
            transaction
        ]);

        const result = parseCSV(csv);

        assert.deepEqual(
            result,
            [transaction]
        );

    }
);


// ==========================================
// TEST 2: INVALID CSV FORMAT
// ==========================================

test("rejects malformed CSV", () => {

    const invalidFiles = [

        "invalid",

        headers.join(",") +
            '\n"unfinished',

        headers.join(",") +
            "\nabc,expense"

    ];

    for (const csv of invalidFiles) {

        assert.throws(() => {

            parseCSV(csv);

        });

    }

});


// ==========================================
// TEST 3: SPREADSHEET FORMULA PROTECTION
// ==========================================

test("protects against spreadsheet formula injection", () => {

    const maliciousTransaction = {
        ...transaction,

        description: "=1+1"
    };

    const csv = makeCSV([
        maliciousTransaction
    ]);

    assert.match(
        csv,
        /"'=1\+1"/
    );

});


// ==========================================
// TEST 4: EMPTY CSV IMPORT
// ==========================================

test("rejects empty CSV imports", () => {

    const emptyCSV = makeCSV([]);

    assert.throws(() => {

        parseCSV(emptyCSV);

    });

});