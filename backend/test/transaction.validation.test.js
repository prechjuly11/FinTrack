import test from "node:test";
import assert from "node:assert/strict";

import {
    validateTransactionInput,
    validateTransactionFilters
} from "../src/modules/transaction/transaction.controller.js";

const validTransaction = {
    category_id: "550e8400-e29b-41d4-a716-446655440000",
    type: "expense",
    amount: "5.50",
    currency: "USD",
    description: "Lunch",
    transaction_date: "2020-01-01"
};

// TEST 1: Accept valid transactions

test("accepts a valid transaction", () => {
    const result = validateTransactionInput(validTransaction);

    assert.equal(result.amount, "5.50");
    assert.equal(result.currency, "USD");
    assert.equal(result.type, "expense");
});

// TEST 2: Reject zero amounts

test("rejects a zero amount", () => {
    assert.throws(
        () => validateTransactionInput({
            ...validTransaction,
            amount: "0"
        }),
        { statusCode: 400 }
    );
});

// TEST 3: Reject negative amounts

test("rejects a negative amount", () => {
    assert.throws(
        () => validateTransactionInput({
            ...validTransaction,
            amount: "-10"
        }),
        { statusCode: 400 }
    );
});

// TEST 4: Reject invalid amounts

test("rejects invalid amount formats", () => {
    const invalidAmounts = ["abc", "NaN", "5.123", "Infinity"];

    for (const amount of invalidAmounts) {
        assert.throws(
            () => validateTransactionInput({
                ...validTransaction,
                amount
            }),
            { statusCode: 400 }
        );
    }
});

// TEST 5: Reject unsupported currencies

test("rejects an invalid currency", () => {
    assert.throws(
        () => validateTransactionInput({
            ...validTransaction,
            currency: "EUR"
        }),
        { statusCode: 400 }
    );
});

// TEST 6: Reject future dates

test("rejects a future transaction date", () => {
    assert.throws(
        () => validateTransactionInput({
            ...validTransaction,
            transaction_date: "9999-12-31"
        }),
        { statusCode: 400 }
    );
});

// TEST 7: Reject invalid calendar dates

test("rejects an invalid calendar date", () => {
    assert.throws(
        () => validateTransactionInput({
            ...validTransaction,
            transaction_date: "2020-02-30"
        }),
        { statusCode: 400 }
    );
});

// TEST 8: Accept an optional description

test("accepts an empty description", () => {
    const result = validateTransactionInput({
        ...validTransaction,
        description: ""
    });

    assert.equal(result.description, null);
});

// TEST 9: Ignore client-supplied ownership

test("ignores a client-supplied user ID", () => {
    const result = validateTransactionInput({
        ...validTransaction,
        user_id: "another-user-id"
    });

    assert.equal(result.user_id, undefined);
});

// TEST 10: Accept combined filters

test("accepts valid combined filters", () => {
    const result = validateTransactionFilters({
        type: "expense",
        currency: "USD"
    });

    assert.deepEqual(result, {
        type: "expense",
        currency: "USD"
    });
});

// TEST 11: Reject invalid filter currencies

test("rejects an invalid currency filter", () => {
    assert.throws(
        () => validateTransactionFilters({
            currency: "EUR"
        }),
        { statusCode: 400 }
    );
});

// TEST 12: Reject invalid date ranges

test("rejects an invalid date range", () => {
    assert.throws(
        () => validateTransactionFilters({
            from: "2020-12-31",
            to: "2020-12-01"
        }),
        { statusCode: 400 }
    );
});