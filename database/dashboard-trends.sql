BEGIN;

CREATE OR REPLACE FUNCTION public.get_dashboard_trends(
    p_month DATE
)
RETURNS TABLE (
    month DATE,
    currency TEXT,
    total_income TEXT,
    total_expenses TEXT
)
LANGUAGE SQL
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$

    WITH bounds AS (
        SELECT
            DATE_TRUNC(
                'month',
                p_month::TIMESTAMP
            )::DATE AS last_month
    ),

    months AS (
        SELECT
            g.month_start::DATE AS month_start
        FROM bounds AS b

        CROSS JOIN LATERAL GENERATE_SERIES(
            b.last_month::TIMESTAMP - INTERVAL '5 months',
            b.last_month::TIMESTAMP,
            INTERVAL '1 month'
        ) AS g(month_start)
    ),

    monthly_totals AS (
        SELECT
            DATE_TRUNC(
                'month',
                t.transaction_date::TIMESTAMP
            )::DATE AS month_start,

            t.currency,

            SUM(t.amount) FILTER (
                WHERE t.type = 'income'
            ) AS income,

            SUM(t.amount) FILTER (
                WHERE t.type = 'expense'
            ) AS expenses

        FROM public.transactions AS t

        CROSS JOIN bounds AS b

        WHERE t.user_id = auth.uid()

          AND t.transaction_date >=
              (b.last_month - INTERVAL '5 months')::DATE

          AND t.transaction_date <
              (b.last_month + INTERVAL '1 month')::DATE

        GROUP BY 1, 2
    )

    SELECT
        m.month_start AS month,

        c.currency,

        COALESCE(t.income, 0)::TEXT AS total_income,

        COALESCE(t.expenses, 0)::TEXT AS total_expenses

    FROM months AS m

    CROSS JOIN (
        VALUES
            ('USD', 1),
            ('KHR', 2)
    ) AS c(currency, position)

    LEFT JOIN monthly_totals AS t
        ON t.month_start = m.month_start
        AND t.currency = c.currency

    ORDER BY
        m.month_start,
        c.position;

$$;

REVOKE ALL
ON FUNCTION public.get_dashboard_trends(DATE)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE
ON FUNCTION public.get_dashboard_trends(DATE)
TO authenticated;

COMMIT;