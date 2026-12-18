BEGIN;

-- ==========================================
-- FinTrack - Row Level Security
-- ==========================================


-- ==========================================
-- 1. ENABLE ROW LEVEL SECURITY
-- ==========================================

ALTER TABLE public.profiles
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.categories
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.exchange_rates
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.transactions
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.budgets
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.savings_goals
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.savings_contributions
ENABLE ROW LEVEL SECURITY;


-- ==========================================
-- 2. REMOVE EXISTING TABLE PERMISSIONS
-- ==========================================

REVOKE ALL ON TABLE
    public.profiles,
    public.categories,
    public.exchange_rates,
    public.transactions,
    public.budgets,
    public.savings_goals,
    public.savings_contributions
FROM PUBLIC, anon, authenticated;


-- ==========================================
-- 3. PROFILES
-- ==========================================

GRANT SELECT
ON public.profiles
TO authenticated;

GRANT UPDATE (
    display_name,
    preferred_currency,
    language
)
ON public.profiles
TO authenticated;


CREATE POLICY profiles_select_own
ON public.profiles
FOR SELECT
TO authenticated
USING ((SELECT auth.uid()) = id);


CREATE POLICY profiles_update_own
ON public.profiles
FOR UPDATE
TO authenticated
USING ((SELECT auth.uid()) = id)
WITH CHECK ((SELECT auth.uid()) = id);


-- ==========================================
-- 4. CATEGORIES
-- ==========================================

GRANT SELECT
ON public.categories
TO authenticated;

GRANT INSERT (
    user_id,
    name,
    type
)
ON public.categories
TO authenticated;

GRANT UPDATE (
    name,
    is_archived
)
ON public.categories
TO authenticated;


CREATE POLICY categories_manage_own
ON public.categories
FOR ALL
TO authenticated
USING ((SELECT auth.uid()) = user_id)
WITH CHECK ((SELECT auth.uid()) = user_id);


-- ==========================================
-- 5. EXCHANGE RATES
-- ==========================================

GRANT SELECT
ON public.exchange_rates
TO authenticated;


CREATE POLICY exchange_rates_select_authenticated
ON public.exchange_rates
FOR SELECT
TO authenticated
USING (TRUE);


-- ==========================================
-- 6. TRANSACTIONS
-- ==========================================

GRANT SELECT, DELETE
ON public.transactions
TO authenticated;

GRANT INSERT (
    user_id,
    category_id,
    exchange_rate_id,
    type,
    amount,
    currency,
    description,
    transaction_date
)
ON public.transactions
TO authenticated;

GRANT UPDATE (
    category_id,
    exchange_rate_id,
    type,
    amount,
    currency,
    description,
    transaction_date
)
ON public.transactions
TO authenticated;


CREATE POLICY transactions_manage_own
ON public.transactions
FOR ALL
TO authenticated
USING ((SELECT auth.uid()) = user_id)
WITH CHECK ((SELECT auth.uid()) = user_id);


-- ==========================================
-- 7. BUDGETS
-- ==========================================

GRANT SELECT, DELETE
ON public.budgets
TO authenticated;

GRANT INSERT (
    user_id,
    category_id,
    amount,
    currency,
    exchange_rate_id,
    month
)
ON public.budgets
TO authenticated;

GRANT UPDATE (
    category_id,
    amount,
    currency,
    exchange_rate_id,
    month
)
ON public.budgets
TO authenticated;


CREATE POLICY budgets_manage_own
ON public.budgets
FOR ALL
TO authenticated
USING ((SELECT auth.uid()) = user_id)
WITH CHECK ((SELECT auth.uid()) = user_id);


-- ==========================================
-- 8. SAVINGS GOALS
-- ==========================================

GRANT SELECT
ON public.savings_goals
TO authenticated;

GRANT INSERT (
    user_id,
    name,
    target_amount,
    currency,
    target_date
)
ON public.savings_goals
TO authenticated;

GRANT UPDATE (
    name,
    target_amount,
    currency,
    target_date,
    is_archived
)
ON public.savings_goals
TO authenticated;


CREATE POLICY savings_goals_manage_own
ON public.savings_goals
FOR ALL
TO authenticated
USING ((SELECT auth.uid()) = user_id)
WITH CHECK ((SELECT auth.uid()) = user_id);


-- ==========================================
-- 9. SAVINGS CONTRIBUTIONS
-- ==========================================

GRANT SELECT, DELETE
ON public.savings_contributions
TO authenticated;

GRANT INSERT (
    user_id,
    goal_id,
    amount,
    currency,
    exchange_rate_id,
    contribution_date
)
ON public.savings_contributions
TO authenticated;

GRANT UPDATE (
    goal_id,
    amount,
    currency,
    exchange_rate_id,
    contribution_date
)
ON public.savings_contributions
TO authenticated;


CREATE POLICY savings_contributions_manage_own
ON public.savings_contributions
FOR ALL
TO authenticated
USING ((SELECT auth.uid()) = user_id)
WITH CHECK ((SELECT auth.uid()) = user_id);


COMMIT;