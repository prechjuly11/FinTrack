
# FinTrack — REST API Design

## Document Information

| Property | Details |
|---|---|
| Project | FinTrack — Smart Personal Finance Management System |
| Document | REST API Design |
| Version | 0.1 |
| Status | Draft — In Progress |
| Development Stage | Stage 3 — System Design |
| API Version | v1 |
| Backend | Node.js and Express.js |
| Database | PostgreSQL (Supabase) |
| Authentication | Supabase Auth |
| Data Format | JSON |
| Last Updated | 2026-12-16 |

---

## 1. Introduction

### 1.1 Purpose

This document defines the REST API design for FinTrack.

The API provides a standardized communication interface between
the React frontend, Express backend, and PostgreSQL database.

It defines the available endpoints, HTTP methods, authentication
requirements, request structures, response structures, validation
rules, and error-handling behavior.

### 1.2 Objectives

- Establish consistent communication between frontend and backend.
- Provide secure access to personal financial information.
- Ensure consistent API naming and response structures.
- Enforce business rules and input validation.
- Support maintainability and future system expansion.
- Support USD and KHR currencies.
- Support English and Khmer user preferences.

### 1.3 Scope

The API supports the functional requirements defined in the
Software Requirements Specification (SRS).

Responsive design is primarily implemented in the frontend
and does not require a dedicated API module.

---

## 2. API Architecture

### 2.1 Architectural Approach

FinTrack follows a modular monolith architecture.

The backend is organized into functional modules within
a single Express application.

### 2.2 System Communication

The system contains the following components:

- React frontend
- Express REST API
- Supabase Auth
- PostgreSQL database
- External exchange rate service

### 2.3 Request Lifecycle

1. The user performs an action in the React frontend.
2. The frontend sends an HTTP request to the Express API.
3. Authentication middleware verifies the access token.
4. Validation middleware validates the request data.
5. The controller processes the request.
6. The service layer executes the business logic.
7. The data access layer communicates with PostgreSQL.
8. Database constraints and RLS enforce data integrity
   and access restrictions.
9. The backend returns an HTTP response.
10. The frontend displays the result.

### 2.4 Communication Format

The API primarily uses JSON for request and response bodies.

Exceptions include file downloads such as CSV exports and
successful responses that do not require a response body.

All production API communication must use HTTPS.

---

## 3. API Standards and Naming Conventions

### 3.1 Base URL

API prefix:

`/api/v1`

Proposed local development URL:

`http://localhost:3000/api/v1`

The production base URL will be determined during deployment.

### 3.2 API Versioning

The API uses URL-based versioning.

Examples:

- `/api/v1/transactions`
- `/api/v1/categories`
- `/api/v1/budgets`
- `/api/v1/savings-goals`

Future breaking changes may introduce a new API version.

### 3.3 Resource Naming

API endpoints use nouns to represent resources.

Collection endpoints generally use plural nouns.

Examples:

| Not Recommended | Recommended |
|---|---|
| /getTransactions | /transactions |
| /createCategory | /categories |
| /updateBudget | /budgets/:id |
| /deleteSavingGoal | /savings-goals/:id |

Singleton resources may use singular names.

Examples:

- `/dashboard`
- `/me`

### 3.4 Naming Conventions

| Component | Convention | Example |
|---|---|---|
| URL paths | kebab-case | savings-goals |
| Database tables | snake_case | savings_goals |
| Database columns | snake_case | user_id |
| JSON properties | snake_case | transaction_date |
| Query parameters | snake_case | category_id |
| Path parameters | camelCase | goalId |
| JavaScript variables | camelCase | userId |
| JavaScript functions | camelCase | createTransaction |
| React components | PascalCase | TransactionForm |
| Backend filenames | kebab-case | transaction-service.js |

### 3.5 HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve resources |
| POST | Create a resource or perform a supported action |
| PUT | Replace a resource |
| PATCH | Partially update a resource |
| DELETE | Delete a resource |

FinTrack primarily uses PATCH for updating existing resources.

### 3.6 Path Parameters

Path parameters identify specific resources.

Examples:

- `/transactions/:id`
- `/categories/:id`
- `/budgets/:id`
- `/savings-goals/:id`

Resource identifiers must be valid UUIDs where applicable.

### 3.7 Query Parameters

Query parameters support filtering, sorting, and pagination.

Illustrative examples:

- `/transactions?type=expense`
- `/transactions?currency=USD`
- `/transactions?month=2026-12`
- `/transactions?category_id=UUID`

Supported parameters and validation rules will be finalized
during the relevant module design.

### 3.8 Nested Resources

Nested routes represent relationships between resources.

Example:

`GET /api/v1/savings-goals/:goalId/contributions`

This endpoint retrieves contributions associated with
a specific savings goal.

Unnecessary nesting should be avoided.

The authenticated user's identity should be determined from
the verified access token rather than a user ID in the URL.

---

## 4. Authentication and Security

### 4.1 Authentication Strategy

FinTrack uses Supabase Auth for user authentication.

Supabase Auth manages:

- User registration
- Email verification
- User login
- User logout
- Password recovery
- Password reset
- Access tokens
- Session refresh

FinTrack does not implement a separate password storage,
password hashing, or token-generation system.

### 4.2 Access Token

Protected Express endpoints require a valid access token.

The frontend sends the token in the Authorization header.

```http
Authorization: Bearer <access_token>
```

The backend must verify the token before processing
protected requests.

Decoding a token without verifying it is not sufficient
for authentication.

### 4.3 Authentication Middleware

The authentication middleware is responsible for:

1. Extracting the access token.
2. Verifying the token and authenticated identity.
3. Rejecting missing, invalid, or expired tokens.
4. Attaching the authenticated user's identity to the request.
5. Passing valid requests to the next middleware or handler.

Invalid authentication requests return HTTP 401.

### 4.4 Authorization

Authorization determines whether an authenticated user
is permitted to perform an operation.

The backend must:

- Retrieve the current user ID from the verified identity.
- Never trust a client-supplied ownership identifier.
- Restrict access to the authenticated user's records.
- Validate ownership of related resources.
- Prevent unauthorized creation, modification, and deletion.

### 4.5 Row Level Security

PostgreSQL Row Level Security provides an additional layer
of protection for personal financial information.

| Table | Ownership Rule |
|---|---|
| profiles | auth.uid() = id |
| categories | auth.uid() = user_id |
| transactions | auth.uid() = user_id |
| budgets | auth.uid() = user_id |
| savings_goals | auth.uid() = user_id |
| savings_contributions | auth.uid() = user_id |
| exchange_rates | Authenticated read-only access |

The backend must use user-scoped database requests
for ordinary user operations.

Privileged credentials must never be exposed to the frontend.

Actual operation-specific RLS policies and database permissions
will be implemented during development.

### 4.6 Sensitive Information

The API must not expose:

- User passwords
- Password hashes
- Privileged database credentials
- Secret API keys
- Other users' personal financial information
- Internal error details in production

Sensitive authentication data must not be written to logs.

---

## 5. Functional API Modules

The API design follows the functional requirements in the SRS.

| ID | Module | Priority | Design Status |
|---|---|---|---|
| F01 | Authentication and User Management | Must | Drafted |
| F02 | Dashboard | Must | Pending |
| F03 | Transaction Management | Must | Pending |
| F04 | Category Management | Must | Pending |
| F05 | Budget Management | Must | Pending |
| F06 | Savings Goals | Should | Pending |
| F07 | Analytics and CSV Export | Should | Pending |
| F08 | Dual-Currency Support | Must | Pending |
| F09 | Settings and Languages | Must | Pending |
| F10 | Responsive Design | Must | Frontend responsibility |

---

## 6. F01 — Authentication and User Management

### 6.1 Module Overview

The authentication module allows users to securely create
accounts, authenticate, recover passwords, maintain sessions,
and manage their personal profiles.

Authentication is managed by Supabase Auth.

Application-specific profile operations are managed
by the FinTrack Express API.

### 6.2 Managed Authentication Operations

| Operation | Managed By |
|---|---|
| Register | Supabase Auth |
| Verify email | Supabase Auth |
| Login | Supabase Auth |
| Logout | Supabase Auth |
| Request password reset | Supabase Auth |
| Reset password | Supabase Auth |
| Refresh session | Supabase Auth |

Custom Express authentication endpoints are not required
for these operations in the initial architecture.

### 6.3 Registration Workflow

Registration requires:

- Display name
- Email address
- Password

Registration process:

1. The user submits the registration form.
2. Supabase Auth processes the registration request.
3. An authentication account is created.
4. A corresponding application profile is initialized.
5. Default income and expense categories are initialized.
6. Email verification is completed if required.
7. The user gains access to authenticated features.

Account initialization must prevent duplicate profiles
and default categories.

The initialization mechanism will be finalized during development.

### 6.4 Database Tables

The authentication and user management module uses:

- auth.users
- profiles
- categories

The auth.users table is managed by Supabase Auth.

The profiles table stores application-specific information
and user preferences.

### 6.5 Endpoint Summary

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| GET | /api/v1/me | Required | Retrieve current user profile |
| PATCH | /api/v1/me | Required | Update current user profile |
| DELETE | /api/v1/me | Required | Permanently delete account (proposed) |

The DELETE endpoint remains subject to final scope approval
and security testing.

---

### 6.6 GET /api/v1/me

#### Purpose

Retrieve the authenticated user's profile and preferences.

#### Authentication

Required.

#### Request Headers

```http
Authorization: Bearer <access_token>
```

#### Request Body

None.

#### Successful Response

HTTP 200 OK

```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "display_name": "Dara",
    "email": "dara@example.com",
    "preferred_currency": "USD",
    "language": "en"
  }
}
```

#### Possible Error Responses

| Status Code | Description |
|---|---|
| 401 | Missing or invalid authentication |
| 404 | Application profile not found |
| 500 | Unexpected internal server error |

---

### 6.7 PATCH /api/v1/me

#### Purpose

Update the authenticated user's profile and preferences.

#### Authentication

Required.

#### Request Headers

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

#### Request Body

```json
{
  "display_name": "Dara Sok",
  "preferred_currency": "KHR",
  "language": "km"
}
```

All supported fields are optional individually.

The request must include at least one supported field.

#### Editable Fields

| Field | Type | Validation |
|---|---|---|
| display_name | string | Non-empty after trimming |
| preferred_currency | string | USD or KHR |
| language | string | en or km |

#### Protected Fields

The following fields cannot be directly modified
through this endpoint:

- id
- user_id
- email
- password
- created_at
- updated_at

Email and password changes must use the appropriate
Supabase Auth operations.

Unexpected request fields must be rejected.

#### Successful Response

HTTP 200 OK

```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "display_name": "Dara Sok",
    "email": "dara@example.com",
    "preferred_currency": "KHR",
    "language": "km"
  }
}
```

#### Possible Error Responses

| Status Code | Description |
|---|---|
| 400 | Invalid request body or unsupported field |
| 401 | Missing or invalid authentication |
| 404 | Application profile not found |
| 500 | Unexpected internal server error |

---

### 6.8 DELETE /api/v1/me (Proposed)

#### Purpose

Allow an authenticated user to permanently delete
their FinTrack account.

#### Authentication

Required.

Additional identity verification is recommended
before performing permanent account deletion.

#### Proposed Deletion Requirements

- Require explicit user confirmation.
- Verify the authenticated user's identity.
- Revoke authentication sessions as appropriate.
- Prevent unauthorized account deletion.
- Delete dependent financial records in a controlled order.
- Delete the associated categories and savings goals.
- Remove the authentication account and profile.
- Preserve shared exchange rate records.
- Handle partial failures safely.

The deletion process must respect existing database
foreign keys and deletion policies.

#### Proposed Successful Response

HTTP 204 No Content

No response body.

#### Implementation Status

Pending final approval, secure deletion workflow design,
and integration testing.

---

### 6.9 Authentication Business Rules

| ID | Business Rule |
|---|---|
| AUTH-BR-01 | Registration requires a name, email, and password. |
| AUTH-BR-02 | Authentication credentials are managed by Supabase Auth. |
| AUTH-BR-03 | Each authentication account has one application profile. |
| AUTH-BR-04 | Default categories are initialized for new users. |
| AUTH-BR-05 | Protected endpoints require valid authentication. |
| AUTH-BR-06 | Users may only access their own personal records. |
| AUTH-BR-07 | User ownership is derived from verified identity. |
| AUTH-BR-08 | Profile currency must be USD or KHR. |
| AUTH-BR-09 | Profile language must be en or km. |
| AUTH-BR-10 | Profile identifiers cannot be modified by users. |
| AUTH-BR-11 | Privileged credentials must remain server-side. |

Proposed additional requirements:

- Require email verification before using financial features.
- Require a minimum password length of eight characters.
- Require additional verification for account deletion.

These requirements must be finalized before implementation.

---

## 7. F02 — Dashboard

Status: Pending API design.

---

## 8. F03 — Transaction Management

Status: Pending API design.

---

## 9. F04 — Category Management

Status: Pending API design.

---

## 10. F05 — Budget Management

Status: Pending API design.

---

## 11. F06 — Savings Goals

Status: Pending API design.

---

## 12. F07 — Analytics and CSV Export

Status: Pending API design.

---

## 13. F08 — Dual-Currency Support

Status: Pending API design.

---

## 14. F09 — Settings and Languages

Status: Pending API design.

Profile preferences are managed through the GET and PATCH
/api/v1/me endpoints.

Additional settings requirements will be reviewed
during the F09 module design.

---

## 15. F10 — Responsive Design

Responsive design is primarily a frontend responsibility.

The same REST API will support both desktop and mobile
web interfaces.

Dedicated mobile-specific API endpoints are not planned
for version 1.0.

---

## 16. Request and Response Standards

Status: Preliminary design.

### 16.1 Successful Response

Illustrative structure:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

The message field may be omitted when unnecessary.

### 16.2 Error Response

Illustrative structure:

```json
{
  "success": false,
  "message": "Invalid request"
}
```

Standard error codes, validation details, and response
structures will be finalized in a later design lesson.

### 16.3 HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

A 204 response must not contain a response body.

The final status code mapping will be defined
during API error-handling design.

---

## 17. Input Validation and Error Handling

Status: Pending detailed design.

General requirements:

- Validate all incoming request data.
- Reject unexpected or unsupported fields.
- Validate resource identifiers.
- Enforce database and application business rules.
- Use consistent error responses.
- Avoid exposing sensitive internal information.

---

## 18. Pagination, Filtering, and Sorting

Status: Pending detailed design.

Collection endpoints should support appropriate pagination,
filtering, and sorting.

Supported parameters, limits, and default behavior
will be defined during the relevant design lessons.

---

## 19. API Testing Strategy

Status: Pending detailed design.

Planned testing includes:

- Successful API requests
- Invalid request data
- Missing authentication
- Invalid and expired access tokens
- Unauthorized resource access
- Database constraint violations
- Business rule validation
- Error response consistency

Both manual and automated testing will be performed.

---

## 20. Outstanding Design Decisions

- Finalize dashboard calculations.
- Finalize transaction and category endpoints.
- Finalize budget and savings endpoints.
- Define currency conversion and rounding rules.
- Finalize analytics and CSV export behavior.
- Finalize API response and error structures.
- Define pagination limits and sorting rules.
- Finalize email verification and password requirements.
- Finalize account initialization workflow.
- Confirm permanent account deletion scope.
- Define operation-specific database permissions.
- Implement and verify RLS policies.
- Determine production API base URL.

---

## 21. Revision History

| Version | Date | Description |
|---|---|---|
| 0.1 | 2026-12-16 | Initial API architecture, naming conventions, security design, and F01 authentication endpoints |

---

## 22. Related Documents

- [Software Requirements Specification](../02-requirements/SRS.md)
- [System Architecture](architecture.md)
- [Database Schema](database-schema.dbml)
- [Database ERD](database-erd.png)

---

End of Document
