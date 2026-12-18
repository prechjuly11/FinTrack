BEGIN;

-- ==========================================
-- BUSINESS RULE 1 & 2:
-- ACTIVE CATEGORIES AND EXPENSE-ONLY BUDGETS
-- ==========================================

CREATE OR REPLACE FUNCTION private.validate_category()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
    category_type TEXT;
    category_archived BOOLEAN;
BEGIN

    -- Allow editing existing records when
    -- their category and owner remain unchanged.
    IF TG_OP = 'UPDATE' THEN
        IF NEW.category_id = OLD.category_id
           AND NEW.user_id = OLD.user_id THEN
            RETURN NEW;
        END IF;
    END IF;

    -- Find the selected category.
    SELECT type, is_archived
    INTO category_type, category_archived
    FROM public.categories
    WHERE id = NEW.category_id
      AND user_id = NEW.user_id
    FOR SHARE;

    -- Ensure the category exists.
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Category does not exist'
            USING ERRCODE = '23503';
    END IF;

    -- Reject archived categories.
    IF category_archived THEN
        RAISE EXCEPTION 'Cannot use an archived category'
            USING ERRCODE = '23514';
    END IF;

    -- Only expense categories can have budgets.
    IF TG_TABLE_NAME = 'budgets'
       AND category_type <> 'expense' THEN
        RAISE EXCEPTION 'Budgets require an expense category'
            USING ERRCODE = '23514';
    END IF;

    RETURN NEW;

END;
$$;

REVOKE ALL ON FUNCTION private.validate_category()
FROM PUBLIC, anon, authenticated;


CREATE TRIGGER trg_transactions_validate_category
BEFORE INSERT OR UPDATE
ON public.transactions
FOR EACH ROW
EXECUTE FUNCTION private.validate_category();


CREATE TRIGGER trg_budgets_validate_category
BEFORE INSERT OR UPDATE
ON public.budgets
FOR EACH ROW
EXECUTE FUNCTION private.validate_category();


-- ==========================================
-- BUSINESS RULE 3:
-- PREVENT CATEGORY TYPE CHANGES
-- ==========================================

CREATE OR REPLACE FUNCTION private.protect_category_type()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN

    IF NEW.type IS DISTINCT FROM OLD.type THEN
        RAISE EXCEPTION 'Category type cannot be changed'
            USING ERRCODE = '23514';
    END IF;

    RETURN NEW;

END;
$$;

REVOKE ALL ON FUNCTION private.protect_category_type()
FROM PUBLIC, anon, authenticated;


CREATE TRIGGER trg_categories_protect_type
BEFORE UPDATE
ON public.categories
FOR EACH ROW
EXECUTE FUNCTION private.protect_category_type();


-- ==========================================
-- BUSINESS RULE 4:
-- PROTECT HISTORICAL EXCHANGE RATES
-- ==========================================

CREATE OR REPLACE FUNCTION private.protect_exchange_rate()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN

    RAISE EXCEPTION
        'Exchange rates cannot be modified. Insert a new rate instead.'
        USING ERRCODE = '23514';

    RETURN NEW;

END;
$$;

REVOKE ALL ON FUNCTION private.protect_exchange_rate()
FROM PUBLIC, anon, authenticated;


CREATE TRIGGER trg_exchange_rates_protect
BEFORE UPDATE
ON public.exchange_rates
FOR EACH ROW
EXECUTE FUNCTION private.protect_exchange_rate();

COMMIT;