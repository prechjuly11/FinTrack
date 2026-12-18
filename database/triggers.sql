BEGIN;

-- ==========================================
-- FUNCTION 1: AUTOMATIC TIMESTAMP UPDATE
-- ==========================================

CREATE SCHEMA IF NOT EXISTS private;

CREATE OR REPLACE FUNCTION private.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
    NEW.updated_at := NOW();

    RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION private.set_updated_at()
FROM PUBLIC, anon, authenticated;

-- ==========================================
-- AUTOMATIC UPDATED_AT TRIGGERS
-- ==========================================

CREATE TRIGGER trg_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION private.set_updated_at();


CREATE TRIGGER trg_transactions_updated_at
BEFORE UPDATE ON public.transactions
FOR EACH ROW
EXECUTE FUNCTION private.set_updated_at();


CREATE TRIGGER trg_budgets_updated_at
BEFORE UPDATE ON public.budgets
FOR EACH ROW
EXECUTE FUNCTION private.set_updated_at();


CREATE TRIGGER trg_savings_goals_updated_at
BEFORE UPDATE ON public.savings_goals
FOR EACH ROW
EXECUTE FUNCTION private.set_updated_at();

-- ==========================================
-- FUNCTION 2: VALIDATE TRANSACTION DATE
-- ==========================================

CREATE OR REPLACE FUNCTION private.validate_transaction_date()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
    IF NEW.transaction_date >
        (NOW() AT TIME ZONE 'Asia/Phnom_Penh')::DATE
    THEN
        RAISE EXCEPTION
            'Transaction date cannot be in the future'
            USING ERRCODE = '23514';
    END IF;

    RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION private.validate_transaction_date()
FROM PUBLIC, anon, authenticated;

CREATE TRIGGER trg_transactions_validate_date
BEFORE INSERT OR UPDATE ON public.transactions
FOR EACH ROW
EXECUTE FUNCTION private.validate_transaction_date();

COMMIT;