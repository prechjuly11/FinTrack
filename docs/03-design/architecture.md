# FinTrack – System Architecture

**Version:** 1.0

**Status:** Approved architecture baseline

## 1. Architecture Overview

FinTrack adopts a three-tier architecture with a modular monolithic backend. The frontend and backend will be maintained within a single GitHub repository.

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React and Vite |
| Programming Language | JavaScript |
| Styling | Tailwind CSS |
| Navigation | React Router |
| Backend | Node.js and Express.js |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Database Security | Row Level Security |
| Visualization | Recharts |
| Internationalization | i18next |
| External Service | USD/KHR Exchange Rate API |
| Testing | Jest, Supertest and Postman |
| Version Control | Git and GitHub |
| UI/UX Design | Figma |
| Containerization | Docker |
| CI/CD | GitHub Actions |

## 3. Architecture Layers

### Presentation Layer

The React frontend manages user interaction, navigation, forms, financial visualizations, localization and responsive layouts.

### Application Layer

The Express backend manages REST APIs, input validation, authorization, financial business logic, currency conversion and error handling.

The backend will be organized into modules while remaining a single deployable application.

### Data Layer

Supabase PostgreSQL stores user profiles, transactions, categories, budgets, savings goals, contributions, preferences and exchange rates.

## 4. Authentication and Security

Supabase Auth manages user registration, login, password recovery and authenticated sessions.

The frontend sends an access token with protected API requests. Express verifies the token and performs user-scoped database operations.

Database Row Level Security policies enforce record ownership. Privileged database credentials must not be exposed to the frontend.

## 5. External API Integration

The Express backend retrieves USD/KHR exchange rates from an external exchange rate provider.

Exchange rates will be cached, and the applied rate will be preserved with relevant financial records.

API failures must be handled without silently inventing exchange rates.

## 6. Communication

- Frontend to backend: HTTPS, REST APIs and JSON.
- Frontend to Supabase Auth: Authentication requests.
- Backend to database: User-scoped database operations.
- Backend to external API: HTTPS requests.

## 7. Repository Organization

The project will use one GitHub repository containing frontend, backend, database migrations and documentation.

## 8. Architecture Decisions

- Modular monolith instead of microservices.
- JavaScript instead of TypeScript for the initial release.
- Managed authentication instead of custom password management.
- PostgreSQL through Supabase.
- React with Vite.
- Single repository for the complete application.

## 9. Outstanding Technical Decisions

- Exchange rate provider and historical rate policy.
- Detailed database schema.
- REST API endpoints.
- Financial precision and rounding policy.
- Hosting provider.
- Detailed session and security configuration.