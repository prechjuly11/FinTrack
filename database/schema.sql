
-- ==================================================
-- FINTRACK - SMART PERSONAL FINANCE MANAGEMENT SYSTEM
-- Database: PostgreSQL (Supabase)
-- Version: 1.0
-- Description: Initial database schema
-- ==================================================

BEGIN;

-- ==================================================
-- TABLE 1: PROFILES
-- ==================================================

CREATE TABLE public.profiles (
    id UUID PRIMARY KEY
        REFERENCES auth.users(id)
        ON DELETE CASCADE,

    display_name TEXT NOT NULL,

    preferred_currency TEXT NOT NULL DEFAULT 'USD'
        CHECK (preferred_currency IN ('USD', 'KHR')),

    language TEXT NOT NULL DEFAULT 'en'
        CHECK (language IN ('en', 'km')),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles
ENABLE ROW LEVEL SECURITY;


-- ==================================================
-- TABLE 2: CATEGORIES
-- ==================================================

CREATE TABLE public.categories (
    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES public.profiles(id)
        ON DELETE CASCADE,

    name TEXT NOT NULL,

    type TEXT NOT NULL
        CHECK (type IN ('income', 'expense')),

    is_default BOOLEAN NOT NULL DEFAULT FALSE,

    is_archived BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_categories_id_user
        UNIQUE (id, user_id),

    CONSTRAINT uq_categories_id_user_type
        UNIQUE (id, user_id, type)
);

CREATE INDEX idx_categories_user_id
ON public.categories(user_id);

ALTER TABLE public.categories
ENABLE ROW LEVEL SECURITY;


-- ==================================================
-- TABLE 3: EXCHANGE RATES
-- ==================================================

CREATE TABLE public.exchange_rates (
    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    base_currency TEXT NOT NULL DEFAULT 'USD'
        CHECK (base_currency = 'USD'),

    target_currency TEXT NOT NULL DEFAULT 'KHR'
        CHECK (target_currency = 'KHR'),

    rate NUMERIC(18, 8) NOT NULL
        CHECK (
            rate > 0
            AND rate <> 'NaN'::NUMERIC
        ),

    effective_at TIMESTAMPTZ NOT NULL,

    fetched_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    source TEXT NOT NULL
);

CREATE INDEX idx_exchange_rates_effective_at
ON public.exchange_rates(effective_at);

ALTER TABLE public.exchange_rates
ENABLE ROW LEVEL SECURITY;


-- ==================================================
-- TABLE 4: TRANSACTIONS
-- ==================================================

CREATE TABLE public.transactions (
    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES public.profiles(id)
        ON DELETE CASCADE,

    category_id UUID NOT NULL,

    exchange_rate_id UUID
        REFERENCES public.exchange_rates(id)
        ON DELETE RESTRICT,

    type TEXT NOT NULL
        CHECK (type IN ('income', 'expense')),

    amount NUMERIC(14, 2) NOT NULL
        CHECK (
            amount > 0
            AND amount <> 'NaN'::NUMERIC
        ),

    currency TEXT NOT NULL
        CHECK (currency IN ('USD', 'KHR')),

    description TEXT,

    transaction_date DATE NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_transactions_category
        FOREIGN KEY (category_id, user_id, type)
        REFERENCES public.categories(id, user_id, type)
        ON DELETE RESTRICT
);

CREATE INDEX idx_transactions_user_date
ON public.transactions(user_id, transaction_date);

CREATE INDEX idx_transactions_category
ON public.transactions(category_id, user_id, type);

CREATE INDEX idx_transactions_exchange_rate
ON public.transactions(exchange_rate_id);

ALTER TABLE public.transactions
ENABLE ROW LEVEL SECURITY;


-- ==================================================
-- TABLE 5: BUDGETS
-- ==================================================

CREATE TABLE public.budgets (
    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES public.profiles(id)
        ON DELETE CASCADE,

    category_id UUID NOT NULL,

    exchange_rate_id UUID
        REFERENCES public.exchange_rates(id)
        ON DELETE RESTRICT,

    amount NUMERIC(14, 2) NOT NULL
        CHECK (
            amount > 0
            AND amount <> 'NaN'::NUMERIC
        ),

    currency TEXT NOT NULL
        CHECK (currency IN ('USD', 'KHR')),

    month DATE NOT NULL
        CHECK (
            EXTRACT(DAY FROM month) = 1
        ),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_budgets_category
        FOREIGN KEY (category_id, user_id)
        REFERENCES public.categories(id, user_id)
        ON DELETE RESTRICT,

    CONSTRAINT uq_budgets_user_category_month
        UNIQUE (user_id, category_id, month)
);

CREATE INDEX idx_budgets_user_month
ON public.budgets(user_id, month);

CREATE INDEX idx_budgets_category
ON public.budgets(category_id, user_id);

CREATE INDEX idx_budgets_exchange_rate
ON public.budgets(exchange_rate_id);

ALTER TABLE public.budgets
ENABLE ROW LEVEL SECURITY;


-- ==================================================
-- TABLE 6: SAVINGS GOALS
-- ==================================================

CREATE TABLE public.savings_goals (
    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES public.profiles(id)
        ON DELETE CASCADE,

    name TEXT NOT NULL,

    target_amount NUMERIC(14, 2) NOT NULL
        CHECK (
            target_amount > 0
            AND target_amount <> 'NaN'::NUMERIC
        ),

    currency TEXT NOT NULL
        CHECK (currency IN ('USD', 'KHR')),

    target_date DATE,

    is_archived BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_savings_goals_id_user
        UNIQUE (id, user_id)
);

CREATE INDEX idx_savings_goals_user_id
ON public.savings_goals(user_id);

ALTER TABLE public.savings_goals
ENABLE ROW LEVEL SECURITY;


-- ==================================================
-- TABLE 7: SAVINGS CONTRIBUTIONS
-- ==================================================

CREATE TABLE public.savings_contributions (
    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES public.profiles(id)
        ON DELETE CASCADE,

    goal_id UUID NOT NULL,

    amount NUMERIC(14, 2) NOT NULL
        CHECK (
            amount > 0
            AND amount <> 'NaN'::NUMERIC
        ),

    currency TEXT NOT NULL
        CHECK (currency IN ('USD', 'KHR')),

    exchange_rate_id UUID
        REFERENCES public.exchange_rates(id)
        ON DELETE RESTRICT,

    contribution_date DATE NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_contributions_goal
        FOREIGN KEY (goal_id, user_id)
        REFERENCES public.savings_goals(id, user_id)
        ON DELETE RESTRICT
);

CREATE INDEX idx_contributions_goal
ON public.savings_contributions(goal_id, user_id);

CREATE INDEX idx_contributions_user_date
ON public.savings_contributions(user_id, contribution_date);

CREATE INDEX idx_contributions_exchange_rate
ON public.savings_contributions(exchange_rate_id);

ALTER TABLE public.savings_contributions
ENABLE ROW LEVEL SECURITY;


-- ==================================================
-- INITIAL SECURITY PERMISSIONS
-- ==================================================

-- Prevent application clients from accessing tables
-- until the appropriate RLS policies and permissions
-- have been implemented.

REVOKE ALL ON TABLE
    public.profiles,
    public.categories,
    public.exchange_rates,
    public.transactions,
    public.budgets,
    public.savings_goals,
    public.savings_contributions
FROM PUBLIC, anon, authenticated;


-- ==================================================
-- END OF INITIAL DATABASE SCHEMA
-- ==================================================

COMMIT;
