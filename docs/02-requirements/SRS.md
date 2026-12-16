# FinTrack – Software Requirements Specification (SRS)

**Version:** 0.1

**Status:** Draft

## 1. Introduction

FinTrack is a bilingual personal finance management web application designed for Cambodian university students and working individuals.

The application supports personal financial tracking, monthly budgets, savings goals, financial analytics, and USD and KHR transactions.

## 2. System Actors

| Actor | Description |
|---|---|
| Guest | A visitor who has not authenticated. |
| Authenticated User | A user who has logged in and can manage their own financial records. |

## 3. User Stories

| ID | Module | Description |
|---|---|---|
| US-01 | Authentication | Register a personal account. |
| US-02 | Authentication | Log in to access personal financial records. |
| US-03 | Authentication | Log out securely. |
| US-04 | Dashboard | View income, expenses, and remaining balance. |
| US-05 | Transactions | Record income and expenses. |
| US-06 | Transactions | Edit and delete transactions. |
| US-07 | Transactions | Search and filter transactions. |
| US-08 | Categories | Create and manage custom categories. |
| US-09 | Budgets | Establish monthly spending limits. |
| US-10 | Budgets | Receive in-app budget warnings. |
| US-11 | Savings | Create personal savings goals. |
| US-12 | Savings | Record contributions and monitor savings progress. |
| US-13 | Analytics | View financial charts and spending patterns. |
| US-14 | Reports | Export financial records in CSV format. |
| US-15 | Currency | Record transactions in USD and KHR. |
| US-16 | Currency | View financial summaries in a preferred currency. |
| US-17 | Settings | Switch between English and Khmer. |
| US-18 | Settings | Manage profile and personal preferences. |
| US-19 | Responsive Design | Access FinTrack on desktop and mobile browsers. |

## 4. Functional Requirements

### F01 – Authentication

- FR-101: The system shall allow users to register using their name, email and password.
- FR-102: The system shall allow users to log in using their email and password.
- FR-103: The system shall allow users to log out.
- FR-104: The system shall provide password recovery.
- FR-105: The system shall restrict protected functionality to authenticated users.

### F02 – Financial Dashboard

- FR-201: Display total income.
- FR-202: Display total expenses.
- FR-203: Display remaining balance.
- FR-204: Display recent transactions.
- FR-205: Filter financial summaries by period.

### F03 – Transaction Management

- FR-301: Create income and expense transactions.
- FR-302: Record transaction amount, type, category, currency, date and optional description.
- FR-303: Validate transaction information.
- FR-304: Edit existing transactions.
- FR-305: Delete existing transactions.
- FR-306: Search and filter transactions.
- FR-307: Record transactions from previous dates.

### F04 – Category Management

- FR-401: Provide default financial categories.
- FR-402: Create custom categories.
- FR-403: Rename custom categories.
- FR-404: Remove or archive custom categories without losing transaction history.

### F05 – Budget Management

- FR-501: Create monthly category budgets.
- FR-502: Edit and delete budgets.
- FR-503: Display budget usage and remaining amounts.
- FR-504: Display in-app budget warnings at 80% and 100% of budget usage.

### F06 – Savings Goal Management

- FR-601: Create multiple savings goals.
- FR-602: Set target amounts and optional target dates.
- FR-603: Record savings contributions.
- FR-604: Display savings progress.
- FR-605: Edit and delete savings goals.

### F07 – Financial Analytics and Reports

- FR-701: Display spending by category.
- FR-702: Compare monthly income and expenses.
- FR-703: Export transactions in CSV format.

### F08 – Currency Management

- FR-801: Support USD and KHR transactions.
- FR-802: Convert financial summaries into a selected currency.
- FR-803: Preserve original transaction amounts and currencies.
- FR-804: Store and apply the relevant exchange rate.

### F09 – User Settings

- FR-901: Update user profile information.
- FR-902: Change preferred currency.
- FR-903: Switch between English and Khmer.
- FR-904: Save user preferences.

### F10 – Responsive Design

- FR-1001: Provide access to core features on desktop and mobile browsers.

## 5. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Security | Users shall only access their own financial records. |
| NFR-02 | Security | Passwords shall never be stored in plain text. |
| NFR-03 | Security | Sensitive credentials shall not be exposed in public source code. |
| NFR-04 | Security | Production communication shall use HTTPS. |
| NFR-05 | Performance | Target dashboard loading time of two seconds under defined normal test conditions. |
| NFR-06 | Performance | Target API response time of 500 milliseconds for common operations under defined normal test conditions. |
| NFR-07 | Usability | No prior accounting knowledge shall be required. |
| NFR-08 | Responsiveness | Support screen widths from 360 pixels upward. |
| NFR-09 | Accessibility | Provide clear form labels and keyboard navigation. |
| NFR-10 | Reliability | Reject invalid input with understandable error messages. |
| NFR-11 | Data Integrity | Apply consistent financial precision and rounding rules. |
| NFR-12 | Maintainability | Organize source code into reusable modules. |
| NFR-13 | Testability | Provide automated tests for critical calculations and API operations. |
| NFR-14 | Compatibility | Support recent versions of major web browsers. |
| NFR-15 | Privacy | Use fictional financial data for public demonstrations. |
| NFR-16 | Localization | Ensure readable English and Khmer content. |

### Requirements Status

These requirements are preliminary and subject to refinement during business rule definition, acceptance criteria development and technical design.

## 6. Business Rules

### 6.1 Transaction Rules

- BR-01: Transaction amounts must be greater than zero.
- BR-02: Each transaction must have a type of income or expense.
- BR-03: Transactions must use either USD or KHR.
- BR-04: Transaction dates must not be later than the current date in the Cambodia time zone.
- BR-05: Users may record transactions from previous dates.
- BR-06: Users may edit and delete their own transactions.
- BR-07: Transaction deletion requires user confirmation.
- BR-08: Financial summaries must reflect transaction creation, modification and deletion.
- BR-09: Users may record expenses exceeding their income.

### 6.2 Financial Calculation Rules

- BR-10: Total income equals the sum of income transactions within the selected period.
- BR-11: Total expenses equal the sum of expense transactions within the selected period.
- BR-12: Net income equals total income minus total expenses.
- BR-13: Available amount equals net income minus net savings contributions.
- BR-14: Savings contributions shall not be classified as ordinary expenses.
- BR-15: Negative financial balances are permitted and must be clearly displayed.
- BR-16: Financial summaries represent recorded financial activity rather than verified bank balances.

### 6.3 Budget Rules

- BR-17: Budget amounts must be greater than zero.
- BR-18: Budgets are associated with an expense category and calendar month.
- BR-19: Budget usage equals category expenses divided by the budget amount, multiplied by 100.
- BR-20: Budget usage below 80% shall display a normal status.
- BR-21: Budget usage from 80% to below 100% shall display an approaching-limit warning.
- BR-22: Budget usage equal to 100% shall display a limit-reached warning.
- BR-23: Budget usage above 100% shall display an exceeded-budget warning.
- BR-24: Exceeding a budget shall not prevent transaction recording.

### 6.4 Savings Goal Rules

- BR-25: Users may create multiple savings goals.
- BR-26: Savings target amounts must be greater than zero.
- BR-27: Savings contribution amounts must be greater than zero.
- BR-28: Savings progress equals accumulated net contributions divided by the target amount, multiplied by 100.
- BR-29: A savings goal is achieved when net contributions reach or exceed its target amount.
- BR-30: Savings contributions must not be counted twice in financial summaries.

### 6.5 Currency Rules

- BR-31: The system shall support USD and KHR.
- BR-32: The system shall retrieve exchange rates automatically from an external exchange rate API.
- BR-33: The original transaction amount and currency must be preserved.
- BR-34: The applicable exchange rate and its effective date must be stored with the financial record.
- BR-35: Previously recorded exchange rates must not be silently overwritten by newer rates.
- BR-36: Exchange rates shall be cached to minimize unnecessary external API requests.
- BR-37: If the exchange rate service is unavailable, the system may use the last valid cached rate while displaying its update date and a stale-rate warning.
- BR-38: If no valid exchange rate is available, the system must preserve the original transaction amount and indicate that currency conversion is unavailable.
- BR-39: Financial calculations must use precise decimal arithmetic and consistent rounding.
- BR-40: Estimated exchange rates applied to backdated transactions must be identified as estimates.

### 6.6 Category Rules

- BR-41: New users shall receive default financial categories.
- BR-42: Users may create and rename their own custom categories.
- BR-43: Categories referenced by existing transactions must be archived instead of permanently deleted.
- BR-44: Archived categories must not be available for new transactions.
- BR-45: Historical transactions associated with archived categories must remain accessible.

### 6.7 Security Rules

- BR-46: Users shall only access and modify financial records belonging to their accounts.
- BR-47: Protected operations require valid authentication.
- BR-48: Input validation must be enforced by the backend, regardless of frontend validation.

## 7. Acceptance Criteria

### 7.1 Authentication

| ID | Given | When | Then |
|---|---|---|---|
| AC-01 | A guest has valid registration information | The guest submits registration | Create an account |
| AC-02 | An email is already registered | Registration is attempted again | Reject duplicate account creation safely |
| AC-03 | A registered user has valid credentials | The user logs in | Grant authenticated access |
| AC-04 | Invalid credentials are provided | Login is attempted | Reject login |
| AC-05 | A user requests password recovery | A valid recovery process is completed | Allow the user to reset the password |
| AC-06 | A user is authenticated | The user logs out | End the current authenticated session |

### 7.2 Transaction Management

| ID | Given | When | Then |
|---|---|---|---|
| AC-07 | A user is authenticated | A valid transaction is submitted | Save the transaction |
| AC-08 | A transaction amount is zero or negative | The transaction is submitted | Reject the transaction |
| AC-09 | A transaction date is in the future | The transaction is submitted | Reject the transaction |
| AC-10 | A transaction has a valid past date | The transaction is submitted | Accept the transaction |
| AC-11 | A transaction belongs to the user | The user edits it | Save changes and update financial summaries |
| AC-12 | A transaction exists | The user confirms deletion | Delete the transaction and update summaries |
| AC-13 | A transaction exists | The user cancels deletion | Preserve the transaction |

### 7.3 Financial Dashboard

| ID | Given | When | Then |
|---|---|---|---|
| AC-14 | Income is $1,000 and expenses are $600 | The dashboard loads | Display net income of $400 |
| AC-15 | Net income is $400 and savings contributions are $200 | The dashboard loads | Display available amount of $200 |
| AC-16 | Income is $500 and expenses are $600 | The dashboard loads | Display a negative net income of $100 |

### 7.4 Budget Management

| ID | Given | When | Then |
|---|---|---|---|
| AC-17 | Budget is $200 | Expenses reach $159 | Display normal status |
| AC-18 | Budget is $200 | Expenses reach $160 | Display approaching-limit warning |
| AC-19 | Budget is $200 | Expenses reach $200 | Display limit-reached warning |
| AC-20 | Budget is $200 | Expenses reach $210 | Display exceeded-budget warning and accept valid transactions |

### 7.5 Savings Goals

| ID | Given | When | Then |
|---|---|---|---|
| AC-21 | A savings target is $500 | Contributions reach $250 | Display 50% progress |
| AC-22 | A savings target is $500 | Contributions reach $500 | Mark the goal as achieved |
| AC-23 | A user already has a savings goal | Another valid goal is created | Save the additional goal |

### 7.6 Currency Management

| ID | Given | When | Then |
|---|---|---|---|
| AC-24 | Exchange rate is 4,000 KHR per USD | A transaction of 20,000 KHR is converted | Display a USD equivalent of $5 |
| AC-25 | A transaction has a stored exchange rate | A newer rate becomes available | Preserve the original stored rate |
| AC-26 | The external API is unavailable and a cached rate exists | Conversion is requested | Use the cached rate and display a stale-rate warning |
| AC-27 | No valid exchange rate exists | A mixed-currency transaction is recorded | Preserve the original amount and indicate unavailable conversion |

### 7.7 Category Management

| ID | Given | When | Then |
|---|---|---|---|
| AC-28 | A category contains existing transactions | The user archives the category | Preserve all associated transactions |
| AC-29 | A category is archived | A new transaction is created | Exclude the archived category from available choices |

### 7.8 Security

| ID | Given | When | Then |
|---|---|---|---|
| AC-30 | A user is not authenticated | A protected endpoint is requested | Reject access |
| AC-31 | A transaction belongs to User A | User B attempts to retrieve it | Deny access |
| AC-32 | A transaction belongs to User A | User B attempts to modify or delete it | Deny the operation |

### Requirements Status

These business rules and acceptance criteria represent the initial requirements baseline. Additional acceptance criteria covering analytics, CSV export, profile settings, localization, responsiveness, and other requirements will be developed before implementation and release.

## 8. Requirements Prioritization

FinTrack uses the MoSCoW prioritization method to determine the importance of features within Version 1.0.

### 8.1 Must Have

| ID | Module |
|---|---|
| F01 | User Authentication |
| F02 | Financial Dashboard |
| F03 | Transaction Management |
| F04 | Category Management |
| F05 | Budget Management |
| F08 | Dual-Currency Management |
| F09 | User Settings and Language Support |
| F10 | Responsive Design |

### 8.2 Should Have

| ID | Module |
|---|---|
| F06 | Savings Goal Management |
| F07 | Financial Analytics and CSV Reports |

### 8.3 Could Have

No additional optional features are committed to the initial release.

### 8.4 Won't Have in Version 1.0

- Direct bank integration.
- Actual money transfers.
- Machine learning predictions.
- Native mobile applications.
- Cryptocurrency management.
- Business accounting.
- Receipt scanning.
- AI financial assistants.
- Automatic transaction imports.
- Email budget notifications.

### 8.5 Prioritization Rules

- Must Have requirements shall receive development priority.
- Should Have requirements remain within the planned scope but may be postponed if necessary.
- Security, privacy, and financial data integrity shall not be compromised to meet deadlines.
- Changes to requirements shall be evaluated against project scope, available resources, and development effort.

## 9. Requirements Baseline

The initial Software Requirements Specification establishes the agreed functional requirements, non-functional requirements, business rules, acceptance criteria, and feature priorities for FinTrack Version 1.0.

Detailed implementation decisions and remaining acceptance criteria will be refined during system design and incremental development.

## 10. Outstanding Decisions

- Authentication implementation.
- Exchange rate provider and historical exchange rate policy.
- Financial precision and rounding policy.
- Savings withdrawal behavior.
- Performance testing conditions.
- Complete acceptance criteria for all modules.

## 11. Validation Status

The requirements are based on developer-defined product decisions and hypothetical user scenarios. External user validation has not been conducted.

## 12. Document Status

Version: 1.0

Status: Initial requirements baseline approved for system design.