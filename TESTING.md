# Verification checklist

## Automated checks

Run `npm test` inside both backend and frontend. The backend tests validate transaction, budget and savings input. The frontend tests validate CSV parsing, quotes, commas, and formula escaping. Run `npm run build` and `npm run lint` from frontend after installing dependencies. Run `npm run dev` for both applications.

Delivery verification: 19 backend and 4 CSV tests passed in the delivery environment using Node 24. All backend JavaScript source passes node --check. Package installation could not complete because dependency downloads were unavailable in the environment; neither Vite build nor live database, browser, security integration or deployment tests were executed here.

## Manual end-to-end acceptance checks

Use demo records only. Do not skip authorization tests.
- [ ] Register a new user, verify email, sign in, refresh and log out. Confirm profile and default categories exist.
- [ ] Visit /dashboard, /budgets and /transactions while signed out: redirected to login.
- [ ] Complete password reset from an email link.
- [ ] Create custom income/expense categories; edit name and archive one. Archived category must remain visible on old records, but not on new selection.
- [ ] Add $1000 income and $80 expense; edit and delete a test transaction, cancel a deletion once.
- [ ] Reject zero, negative, invalid currency, future date and invalid category. Test filters and pagination (51+ transactions).
- [ ] Add a $100 budget for expense category; verify $80 shows warning, $100 reached, $120 exceeded. Confirm spending can exceed budget.
- [ ] Create a $200 savings goal, add $50 contribution and verify 25% progress and no ordinary expense increase. Delete test contribution and archive goal.
- [ ] Set preferred currency KHR; confirm original USD values are retained. Verify cache rate, same-currency totals, opposite-currency conversion, missing-rate warning and unchanged historical snapshot when editing description.
- [ ] Export transactions; inspect CSV. Download template; add a valid line using a category ID; import. Try an invalid second record and confirm both rows are rejected atomically. Duplicate import intentionally creates new records.
- [ ] Change language and currency, reload. Check labels and mobile layout.
- [ ] Sign in as a separate test account. Its dashboard and lists must be empty except default categories. Attempt to use the other user's category/transaction IDs through the API. Expect rejection or no record. Check budgets and savings isolation too. Verify a request without token returns 401.
- [ ] Request malformed JSON, an unknown API route and unauthorized endpoints.
- [ ] Build frontend and inspect production preview. Check desktop/mobile.
- [ ] Set a public test deployment, repeat auth redirect, API health, RLS and CSV checks.

## Known limitations

- The Khmer interface includes navigation, major labels and many form controls; API errors, some help text, status labels and default/custom category names remain English or user-authored. A native-speaker translation review is needed.
- Exchange rate provider and Supabase cache are not exercised in this delivery environment.
- CSV imports are limited to 500 rows per request; exports traverse pages (up to 100,000 records); there is no duplicate detection. Avoid changing transactions during export. Formula-like exported descriptions are escaped and may gain a leading apostrophe on re-import.
- Savings contribution list is limited to 1,000 displayed records; totals include all records.
- Budget notifications are in-app progress/warning messages, not push notifications.
- Existing older data without an exchange rate is not automatically backfilled.
