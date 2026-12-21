import test from "node:test";

import assert from "node:assert/strict";

import {
    money,
    currency,
    month,
    date,
    uuid,
    today
} from "../src/utils/validation.js";

import {
    validateBudget
} from "../src/modules/budget/budget.controller.js";

import {
    validateGoal,
    validateContribution
} from "../src/modules/savings/savings.controller.js";


// ==========================================
// TEST DATA
// ==========================================

const validId =
    "a1234567-b123-4123-8123-123456789abc";


// ==========================================
// TEST 1: VALID BUDGET
// ==========================================

test("accepts a valid budget", () => {

    const result = validateBudget({
        category_id: validId,

        amount: "25.50",

        currency: "KHR",

        month: "2026-12-01"
    });

    assert.deepEqual(result, {
        category_id: validId,

        amount: "25.50",

        currency: "KHR",

        month: "2026-12-01"
    });

});


// ==========================================
// TEST 2: INVALID MONTH
// ==========================================

test("rejects invalid months", () => {

    const invalidMonths = [
        "2026-13",
        "2026-12-02",
        "2026-00"
    ];

    for (const value of invalidMonths) {

        assert.throws(() => {
            month(value);
        });

    }

});


// ==========================================
// TEST 3: INVALID FINANCIAL AMOUNTS
// ==========================================

test("rejects invalid amounts", () => {

    const invalidAmounts = [
        "0",
        "-1",
        "NaN",
        "1.234",
        "1e2",
        "1000000000000"
    ];

    for (const amount of invalidAmounts) {

        assert.throws(() => {
            money(amount);
        });

    }

});


// ==========================================
// TEST 4: INVALID CURRENCY AND UUID
// ==========================================

test("rejects unsupported currency and malformed ID", () => {

    assert.throws(() => {
        currency("EUR");
    });

    assert.throws(() => {
        uuid("bad");
    });

});


// ==========================================
// TEST 5: INVALID AND FUTURE DATES
// ==========================================

test("validates calendar dates and future dates", () => {

    assert.throws(() => {
        date("2026-02-30");
    });

    assert.throws(() => {

        date(
            "9999-12-31",
            {
                future: false
            }
        );

    });

    assert.equal(

        date(
            today(),
            {
                future: false
            }
        ),

        today()

    );

});


// ==========================================
// TEST 6: PROTECT SAVINGS GOAL FIELDS
// ==========================================

test("goal edits cannot change currency or owner", () => {

    const result = validateGoal(
        {
            name: "Laptop",

            target_amount: "100",

            currency: "USD",

            user_id: validId
        },
        false
    );

    assert.deepEqual(result, {
        name: "Laptop",

        target_amount: "100",

        target_date: null
    });

});


// ==========================================
// TEST 7: VALID SAVINGS CONTRIBUTION
// ==========================================

test("accepts a valid savings contribution", () => {

    const contributionDate = today();

    const result = validateContribution({
        amount: "10",

        currency: "USD",

        contribution_date: contributionDate
    });

    assert.deepEqual(result, {
        amount: "10",

        currency: "USD",

        contribution_date: contributionDate
    });

});