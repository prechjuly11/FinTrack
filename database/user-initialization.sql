BEGIN;

-- ==========================================
-- FinTrack - Automatic User Initialization
-- ==========================================

CREATE OR REPLACE FUNCTION private.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN

    -- Ensure this function is used in its intended trigger.
    IF TG_TABLE_SCHEMA <> 'auth'
       OR TG_TABLE_NAME <> 'users'
       OR TG_OP <> 'INSERT' THEN
        RAISE EXCEPTION 'Invalid user initialization event';
    END IF;

    -- ======================================
    -- 1. Create the user profile
    -- ======================================

    INSERT INTO public.profiles (
        id,
        display_name
    )
    VALUES (
        NEW.id,
        COALESCE(
            NULLIF(
                TRIM(NEW.raw_user_meta_data ->> 'display_name'),
                ''
            ),
            'FinTrack User'
        )
    );

    -- ======================================
    -- 2. Create default income categories
    -- ======================================

    INSERT INTO public.categories (
        user_id,
        name,
        type,
        is_default
    )
    VALUES
        (NEW.id, 'Salary', 'income', TRUE),
        (NEW.id, 'Freelance', 'income', TRUE),
        (NEW.id, 'Other Income', 'income', TRUE);

    -- ======================================
    -- 3. Create default expense categories
    -- ======================================

    INSERT INTO public.categories (
        user_id,
        name,
        type,
        is_default
    )
    VALUES
        (NEW.id, 'Food & Drinks', 'expense', TRUE),
        (NEW.id, 'Transportation', 'expense', TRUE),
        (NEW.id, 'Shopping', 'expense', TRUE),
        (NEW.id, 'Housing & Utilities', 'expense', TRUE),
        (NEW.id, 'Education', 'expense', TRUE),
        (NEW.id, 'Entertainment', 'expense', TRUE),
        (NEW.id, 'Other Expenses', 'expense', TRUE);

    RETURN NEW;

END;
$$;


-- Restrict direct access to the function

REVOKE ALL ON FUNCTION private.handle_new_user()
FROM PUBLIC, anon, authenticated;


-- ==========================================
-- Trigger: Automatically initialize new users
-- ==========================================

CREATE TRIGGER trg_fintrack_new_user
AFTER INSERT
ON auth.users
FOR EACH ROW
EXECUTE FUNCTION private.handle_new_user();

COMMIT;