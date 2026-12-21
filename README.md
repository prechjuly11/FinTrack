# FinTrack – Smart Personal Finance Management System

A portfolio project for Cambodian students and working individuals. React/Vite frontend, Express REST API, Supabase Auth and PostgreSQL. USD/KHR tracking, budgets, savings, reporting and English/Khmer UI.

## Before you start

This is an expanded implementation based on July's uploaded FinTrack ZIP. Your original project is not changed. The new SQL migration and integrated browser flows still need local verification. Do not use real financial data in demo accounts until testing is complete.

### Upgrade your existing project (recommended)

1. Back up your existing `D:\FinTrack` folder, including its local `.git` folder and local environment files. Extract the supplied ZIP into a separate folder first.
2. In Supabase, back up any important data. In the existing project, verify that you previously ran all seven original SQL files (see Fresh database below). Run **database/complete-v1.sql** in the SQL Editor once. This is an additive migration, not a reset. Do not re-run the original CREATE TABLE scripts on an existing database. If migration fails, copy the error and stop; do not drop tables.
3. Copy the new project files into your existing Git repository. Keep your existing `.git`, `backend/.env` and `frontend/.env.local`. Review Git differences. If you prefer to test in a separate copy, copy the environment files to that copy locally and run from there; the same Supabase database will be used.
4. Update the backend environment file with the new optional server-only `SUPABASE_SECRET_KEY` for automatic exchange-rate storage. Never put a secret key into the frontend. Use the project's own Supabase dashboard to obtain the values. The frontend and regular request client must only use the publishable key.
5. Install dependencies and run the servers as shown below. Start with the local test checklist.

### Fresh database (only if creating a new Supabase project)

Run each file individually, in this order, using SQL Editor:
1. `database/schema.sql`
2. `database/triggers.sql`
3. `database/business-rules.sql`
4. `database/user-initialization.sql`
5. `database/rls-policies.sql`
6. `database/dashboard-functions.sql`
7. `database/dashboard-trends.sql`
8. `database/complete-v1.sql`

Configure Auth email confirmation and redirect URLs. For local testing set Site URL to `http://localhost:5173` and allow `http://localhost:5173/reset-password` and `http://localhost:5173/dashboard` (also allow the root if used in the email link). Test sign-up and password recovery using a fresh demo account.

### Environment files

Use Node.js 22.18+ or a version meeting the Vite package's engine requirement. Use the existing lockfiles and `npm ci` in each folder. Copy examples if you do not already have local files:

```powershell
cd D:\FinTrack\backend
Copy-Item .env.example .env
# Edit .env in VS Code with your real local configuration
npm ci
npm test
npm run dev
```

In another PowerShell terminal:

```powershell
cd D:\FinTrack\frontend
Copy-Item .env.example .env.local
# Edit .env.local in VS Code with your real local configuration
npm ci
npm test
npm run dev
```

Do NOT run Copy-Item over existing environment files. Open http://localhost:5173. Backend health check: http://localhost:3000/api/v1/health. Both terminals must remain running. If you get Failed to fetch, check the backend port, CORS and terminal errors.

### Exchange-rate policy

The server requests the latest USD→KHR quote from [ExchangeRate-API](https://www.exchangerate-api.com), caches snapshots, and does not update historical rate rows. If the provider is unavailable, use the existing cached rate. When currency or transaction date changes, the current available snapshot is attached; otherwise keep the original snapshot. Backdated records use a quote available when entered (an estimate, **not an actual historical market quote**). Existing records lacking rate references remain unchanged. Missing conversions are excluded and counted in the converted dashboard, budgets and goals. Original currency amounts remain visible. Rates are indicative only; no trading or transfers are performed. Configure the rate cache before adding records for conversion.

### Architecture

```text
React page → apiClient (HTTP + access token)
           → Express route → requireAuth → controller → service
           → Supabase/PostgreSQL (RLS + constraints)
           → JSON response → React page
```

- `frontend/src/features/`: UI modules and auth state.
- `frontend/src/lib/`: Supabase client, authenticated HTTP and CSV utilities.
- `backend/src/modules/`: route/controller/service for feature modules.
- `database/`: schema, triggers, access policies and functions.
- `docs/`: original planning/design documents and final verification/learning notes.

## Local verification and deployment

See [TESTING.md](TESTING.md) and [DEPLOYMENT.md](DEPLOYMENT.md). This delivery is code, not a hosted application. The build and browser integration must be verified locally before publishing.
