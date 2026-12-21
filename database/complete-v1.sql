BEGIN;


-- ==========================================
-- SECTION 1: EXCHANGE RATE PERMISSIONS
-- ==========================================

GRANT SELECT, INSERT
ON public.exchange_rates
TO service_role;


CREATE UNIQUE INDEX IF NOT EXISTS
    uq_exchange_rate_snapshot
ON public.exchange_rates (
    source,
    effective_at
);


-- ==========================================
-- SECTION 2: ASSIGN EXCHANGE RATE SNAPSHOT
-- ==========================================

CREATE OR REPLACE FUNCTION private.assign_rate_snapshot()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN

    -- Preserve the existing historical rate.

    IF TG_OP = 'UPDATE' THEN

        IF NEW.currency = OLD.currency THEN

            IF TG_TABLE_NAME = 'transactions' THEN

                IF NEW.transaction_date = OLD.transaction_date THEN

                    NEW.exchange_rate_id :=
                        OLD.exchange_rate_id;

                    RETURN NEW;

                END IF;

            ELSIF TG_TABLE_NAME = 'budgets' THEN

                IF NEW.month = OLD.month THEN

                    NEW.exchange_rate_id :=
                        OLD.exchange_rate_id;

                    RETURN NEW;

                END IF;

            ELSE

                IF NEW.contribution_date = OLD.contribution_date THEN

                    NEW.exchange_rate_id :=
                        OLD.exchange_rate_id;

                    RETURN NEW;

                END IF;

            END IF;

        END IF;

    END IF;


    -- Assign the latest available exchange rate.

    SELECT r.id
    INTO NEW.exchange_rate_id
    FROM public.exchange_rates r
    WHERE r.effective_at <= NOW()
    ORDER BY
        r.effective_at DESC,
        r.id DESC
    LIMIT 1;

    RETURN NEW;

END;
$$;


REVOKE ALL
ON FUNCTION private.assign_rate_snapshot()
FROM PUBLIC, anon, authenticated;


-- ==========================================
-- SECTION 3: EXCHANGE RATE TRIGGERS
-- ==========================================

DROP TRIGGER IF EXISTS
    trg_transactions_rate_snapshot
ON public.transactions;


CREATE TRIGGER trg_transactions_rate_snapshot
BEFORE INSERT OR UPDATE
ON public.transactions
FOR EACH ROW
EXECUTE FUNCTION private.assign_rate_snapshot();


DROP TRIGGER IF EXISTS
    trg_budgets_rate_snapshot
ON public.budgets;


CREATE TRIGGER trg_budgets_rate_snapshot
BEFORE INSERT OR UPDATE
ON public.budgets
FOR EACH ROW
EXECUTE FUNCTION private.assign_rate_snapshot();


DROP TRIGGER IF EXISTS
    trg_contributions_rate_snapshot
ON public.savings_contributions;


CREATE TRIGGER trg_contributions_rate_snapshot
BEFORE INSERT OR UPDATE
ON public.savings_contributions
FOR EACH ROW
EXECUTE FUNCTION private.assign_rate_snapshot();


-- ==========================================
-- SECTION 4: VALIDATE SAVINGS CONTRIBUTIONS
-- ==========================================

CREATE OR REPLACE FUNCTION private.validate_contribution()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE

    archived BOOLEAN;

BEGIN

    -- Prevent future-dated contributions.

    IF NEW.contribution_date >
        (NOW() AT TIME ZONE 'Asia/Phnom_Penh')::DATE
    THEN

        RAISE EXCEPTION
            'Contribution date cannot be in the future'
            USING ERRCODE = '23514';

    END IF;


    -- Check the selected savings goal.

    SELECT g.is_archived
    INTO archived
    FROM public.savings_goals g
    WHERE g.id = NEW.goal_id
      AND g.user_id = NEW.user_id
    FOR SHARE;


    -- Reject nonexistent or archived goals.

    IF NOT FOUND OR archived THEN

        RAISE EXCEPTION
            'An active savings goal is required'
            USING ERRCODE = '23514';

    END IF;

    RETURN NEW;

END;
$$;


REVOKE ALL
ON FUNCTION private.validate_contribution()
FROM PUBLIC, anon, authenticated;


DROP TRIGGER IF EXISTS
    trg_contributions_validate
ON public.savings_contributions;


CREATE TRIGGER trg_contributions_validate
BEFORE INSERT OR UPDATE
ON public.savings_contributions
FOR EACH ROW
EXECUTE FUNCTION private.validate_contribution();


-- ==========================================
-- SECTION 5: PROTECT SAVINGS GOAL CURRENCY
-- ==========================================

CREATE OR REPLACE FUNCTION private.protect_goal_currency()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN

    IF NEW.currency IS DISTINCT FROM OLD.currency THEN

        RAISE EXCEPTION
            'Savings goal currency is immutable'
            USING ERRCODE = '23514';

    END IF;

    RETURN NEW;

END;
$$;


REVOKE ALL
ON FUNCTION private.protect_goal_currency()
FROM PUBLIC, anon, authenticated;


DROP TRIGGER IF EXISTS
    trg_goals_currency
ON public.savings_goals;


CREATE TRIGGER trg_goals_currency
BEFORE UPDATE
ON public.savings_goals
FOR EACH ROW
EXECUTE FUNCTION private.protect_goal_currency();


-- ==========================================
-- SECTION 6: CURRENCY CONVERSION FUNCTION
-- ==========================================

CREATE OR REPLACE FUNCTION public.fintrack_convert(
    p_amount NUMERIC,
    p_source TEXT,
    p_target TEXT,
    p_rate NUMERIC
)
RETURNS NUMERIC
LANGUAGE SQL
IMMUTABLE
SECURITY INVOKER
SET search_path = ''
AS $$

    SELECT CASE

        -- Unsupported currency.

        WHEN p_source NOT IN ('USD', 'KHR')
          OR p_target NOT IN ('USD', 'KHR')
        THEN NULL


        -- Same currency.

        WHEN p_source = p_target
        THEN ROUND(p_amount, 2)


        -- Missing or invalid exchange rate.

        WHEN p_rate IS NULL OR p_rate <= 0
        THEN NULL


        -- Convert USD to KHR.

        WHEN p_source = 'USD'
        THEN ROUND(p_amount * p_rate, 2)


        -- Convert KHR to USD.

        ELSE ROUND(p_amount / p_rate, 2)

    END;

$$;


REVOKE ALL
ON FUNCTION public.fintrack_convert(
    NUMERIC,
    TEXT,
    TEXT,
    NUMERIC
)
FROM PUBLIC, anon, authenticated;


GRANT EXECUTE
ON FUNCTION public.fintrack_convert(
    NUMERIC,
    TEXT,
    TEXT,
    NUMERIC
)
TO authenticated;


-- ==========================================
-- SECTION 7: CONVERTED DASHBOARD SUMMARY
-- ==========================================

CREATE OR REPLACE FUNCTION public.get_converted_summary(
    p_month DATE,
    p_currency TEXT
)
RETURNS JSONB
LANGUAGE SQL
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$

    WITH tx AS (

        SELECT
            t.type,

            public.fintrack_convert(
                t.amount,
                t.currency,
                p_currency,
                r.rate
            ) AS value

        FROM public.transactions t

        LEFT JOIN public.exchange_rates r
            ON t.exchange_rate_id = r.id

        WHERE t.user_id = auth.uid()

          AND t.transaction_date >=
              DATE_TRUNC(
                  'month',
                  p_month::TIMESTAMP
              )::DATE

          AND t.transaction_date <
              (
                  DATE_TRUNC(
                      'month',
                      p_month::TIMESTAMP
                  ) + INTERVAL '1 month'
              )::DATE

    ),

    sv AS (

        SELECT
            public.fintrack_convert(
                s.amount,
                s.currency,
                p_currency,
                r.rate
            ) AS value

        FROM public.savings_contributions s

        LEFT JOIN public.exchange_rates r
            ON s.exchange_rate_id = r.id

        WHERE s.user_id = auth.uid()

          AND s.contribution_date >=
              DATE_TRUNC(
                  'month',
                  p_month::TIMESTAMP
              )::DATE

          AND s.contribution_date <
              (
                  DATE_TRUNC(
                      'month',
                      p_month::TIMESTAMP
                  ) + INTERVAL '1 month'
              )::DATE

    ),

    totals AS (

        SELECT

            COALESCE(
                SUM(value)
                FILTER (WHERE type = 'income'),
                0
            ) AS inc,

            COALESCE(
                SUM(value)
                FILTER (WHERE type = 'expense'),
                0
            ) AS exp,

            COUNT(*)
            FILTER (WHERE value IS NULL)
            AS missing

        FROM tx

    ),

    saved AS (

        SELECT

            COALESCE(
                SUM(value),
                0
            ) AS amount,

            COUNT(*)
            FILTER (WHERE value IS NULL)
            AS missing

        FROM sv

    )

    SELECT JSONB_BUILD_OBJECT(

        'currency', p_currency,

        'income', inc::TEXT,

        'expenses', exp::TEXT,

        'net', (inc - exp)::TEXT,

        'savings', saved.amount::TEXT,

        'available',
            (inc - exp - saved.amount)::TEXT,

        'missing_rates',
            totals.missing + saved.missing

    )

    FROM totals
    CROSS JOIN saved;

$$;


-- ==========================================
-- SECTION 8: EXPENSE BREAKDOWN BY CATEGORY
-- ==========================================

CREATE OR REPLACE FUNCTION public.get_expense_breakdown(
    p_month DATE
)
RETURNS TABLE (
    category_id UUID,
    name TEXT,
    currency TEXT,
    amount TEXT
)
LANGUAGE SQL
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$

    SELECT
        c.id,
        c.name,
        t.currency,
        SUM(t.amount)::TEXT

    FROM public.transactions t

    JOIN public.categories c

        ON (
            t.category_id,
            t.user_id,
            t.type
        ) = (
            c.id,
            c.user_id,
            c.type
        )

    WHERE t.user_id = auth.uid()

      AND t.type = 'expense'

      AND t.transaction_date >=
          DATE_TRUNC(
              'month',
              p_month::TIMESTAMP
          )::DATE

      AND t.transaction_date <
          (
              DATE_TRUNC(
                  'month',
                  p_month::TIMESTAMP
              ) + INTERVAL '1 month'
          )::DATE

    GROUP BY
        c.id,
        c.name,
        t.currency

    ORDER BY
        SUM(t.amount) DESC,
        c.id;

$$;


-- ==========================================
-- SECTION 9: MONTHLY BUDGET STATUS
-- ==========================================

CREATE OR REPLACE FUNCTION public.get_budget_status(
    p_month DATE
)
RETURNS JSONB
LANGUAGE SQL
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$

    SELECT COALESCE(

        JSONB_AGG(

            JSONB_BUILD_OBJECT(

                'id', b.id,

                'category_id', b.category_id,

                'category_name', c.name,

                'is_archived', c.is_archived,

                'amount', b.amount::TEXT,

                'currency', b.currency,

                'month', b.month,

                'spent', s.spent::TEXT,

                'remaining',
                    (b.amount - s.spent)::TEXT,

                'usage',
                    ROUND(
                        s.spent / b.amount * 100,
                        2
                    )::TEXT,

                'missing_rates', s.missing,

                'status',

                    CASE

                        WHEN s.spent > b.amount
                        THEN 'exceeded'

                        WHEN s.spent = b.amount
                        THEN 'reached'

                        WHEN s.spent >= b.amount * 0.8
                        THEN 'warning'

                        ELSE 'normal'

                    END

            )

            ORDER BY c.name

        ),

        '[]'::JSONB

    )

    FROM public.budgets b

    JOIN public.categories c

        ON (
            b.category_id,
            b.user_id
        ) = (
            c.id,
            c.user_id
        )

    CROSS JOIN LATERAL (

        SELECT

            COALESCE(
                SUM(x.value),
                0
            ) AS spent,

            COUNT(*)
            FILTER (WHERE x.value IS NULL)
            AS missing

        FROM (

            SELECT

                public.fintrack_convert(
                    t.amount,
                    t.currency,
                    b.currency,
                    r.rate
                ) AS value

            FROM public.transactions t

            LEFT JOIN public.exchange_rates r
                ON t.exchange_rate_id = r.id

            WHERE t.user_id = b.user_id

              AND t.category_id = b.category_id

              AND t.type = 'expense'

              AND t.transaction_date >= b.month

              AND t.transaction_date <
                  (b.month + INTERVAL '1 month')::DATE

        ) x

    ) s

    WHERE b.user_id = auth.uid()

      AND b.month =
          DATE_TRUNC(
              'month',
              p_month::TIMESTAMP
          )::DATE;

$$;


-- ==========================================
-- SECTION 10: SAVINGS GOAL STATUS
-- ==========================================

CREATE OR REPLACE FUNCTION public.get_savings_status()
RETURNS JSONB
LANGUAGE SQL
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$

    SELECT COALESCE(

        JSONB_AGG(

            JSONB_BUILD_OBJECT(

                'id', g.id,

                'name', g.name,

                'currency', g.currency,

                'target_amount', g.target_amount::TEXT,

                'target_date', g.target_date,

                'is_archived', g.is_archived,

                'saved', s.saved::TEXT,

                'progress',
                    ROUND(
                        s.saved / g.target_amount * 100,
                        2
                    )::TEXT,

                'missing_rates', s.missing,

                'achieved',
                    s.saved >= g.target_amount

            )

            ORDER BY
                g.is_archived,
                g.created_at DESC

        ),

        '[]'::JSONB

    )

    FROM public.savings_goals g

    CROSS JOIN LATERAL (

        SELECT

            COALESCE(
                SUM(x.value),
                0
            ) AS saved,

            COUNT(*)
            FILTER (WHERE x.value IS NULL)
            AS missing

        FROM (

            SELECT

                public.fintrack_convert(
                    sc.amount,
                    sc.currency,
                    g.currency,
                    r.rate
                ) AS value

            FROM public.savings_contributions sc

            LEFT JOIN public.exchange_rates r
                ON sc.exchange_rate_id = r.id

            WHERE sc.goal_id = g.id

              AND sc.user_id = g.user_id

        ) x

    ) s

    WHERE g.user_id = auth.uid();

$$;


-- ==========================================
-- SECTION 11: DASHBOARD FUNCTION PERMISSIONS
-- ==========================================

REVOKE ALL
ON FUNCTION
    public.get_converted_summary(DATE, TEXT),
    public.get_expense_breakdown(DATE),
    public.get_budget_status(DATE),
    public.get_savings_status()
FROM PUBLIC, anon, authenticated;


GRANT EXECUTE
ON FUNCTION
    public.get_converted_summary(DATE, TEXT),
    public.get_expense_breakdown(DATE),
    public.get_budget_status(DATE),
    public.get_savings_status()
TO authenticated;


-- ==========================================
-- SECTION 12: CSV TRANSACTION IMPORT
-- ==========================================

CREATE OR REPLACE FUNCTION public.import_transactions(
    p_rows JSONB
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE

    inserted INTEGER;

BEGIN

    -- Validate authentication and input structure.

    IF auth.uid() IS NULL

       OR JSONB_TYPEOF(p_rows)
          IS DISTINCT FROM 'array'

       OR JSONB_ARRAY_LENGTH(p_rows)
          NOT BETWEEN 1 AND 500

    THEN

        RAISE EXCEPTION
            'Expected 1 to 500 transactions'
            USING ERRCODE = '23514';

    END IF;


    -- Validate amounts and descriptions.

    IF EXISTS (

        SELECT 1

        FROM JSONB_TO_RECORDSET(p_rows)
        AS x (
            amount NUMERIC,
            description TEXT
        )

        WHERE x.amount IS NULL

           OR x.amount <= 0

           OR x.amount = 'NaN'::NUMERIC

           OR x.amount > 999999999999.99

           OR SCALE(x.amount) > 2

           OR LENGTH(x.description) > 500

    ) THEN

        RAISE EXCEPTION
            'Invalid import amount or description'
            USING ERRCODE = '23514';

    END IF;


    -- Insert validated transactions.

    INSERT INTO public.transactions (
        user_id,
        category_id,
        type,
        amount,
        currency,
        description,
        transaction_date
    )

    SELECT
        auth.uid(),
        x.category_id,
        x.type,
        x.amount,
        x.currency,
        x.description,
        x.transaction_date

    FROM JSONB_TO_RECORDSET(p_rows)
    AS x (
        category_id UUID,
        type TEXT,
        amount NUMERIC,
        currency TEXT,
        description TEXT,
        transaction_date DATE
    );


    -- Return the number of imported transactions.

    GET DIAGNOSTICS inserted = ROW_COUNT;

    RETURN inserted;

END;
$$;


-- ==========================================
-- SECTION 13: CSV IMPORT PERMISSIONS
-- ==========================================

REVOKE ALL
ON FUNCTION public.import_transactions(JSONB)
FROM PUBLIC, anon, authenticated;


GRANT EXECUTE
ON FUNCTION public.import_transactions(JSONB)
TO authenticated;


-- ==========================================
-- COMMIT DATABASE CHANGES
-- ==========================================

COMMIT;