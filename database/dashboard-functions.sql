BEGIN;

CREATE OR REPLACE FUNCTION public.get_dashboard_summary(
    p_month DATE
)
RETURNS TABLE (
    currency TEXT,
    total_income TEXT,
    total_expenses TEXT,
    net_balance TEXT,
    transaction_count BIGINT
)
LANGUAGE SQL
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
    WITH monthly_totals AS (
        SELECT
            t.currency,

            SUM(t.amount) FILTER (
                WHERE t.type = 'income'
            ) AS income,

            SUM(t.amount) FILTER (
                WHERE t.type = 'expense'
            ) AS expenses,

            COUNT(*) AS total_transactions

        FROM public.transactions AS t

        WHERE t.user_id = auth.uid()

          AND t.transaction_date >=
              DATE_TRUNC('month', p_month::TIMESTAMP)::DATE

          AND t.transaction_date <
              (
                  DATE_TRUNC('month', p_month::TIMESTAMP)
                  + INTERVAL '1 month'
              )::DATE

        GROUP BY t.currency
    )

    SELECT
        c.currency,

        COALESCE(m.income, 0)::TEXT AS total_income,

        COALESCE(m.expenses, 0)::TEXT AS total_expenses,

        (
            COALESCE(m.income, 0)
            - COALESCE(m.expenses, 0)
        )::TEXT AS net_balance,

        COALESCE(m.total_transactions, 0) AS transaction_count

    FROM (
        VALUES
            ('USD', 1),
            ('KHR', 2)
    ) AS c(currency, position)

    LEFT JOIN monthly_totals AS m
        ON c.currency = m.currency

    ORDER BY c.position;
$$;

REVOKE ALL
ON FUNCTION public.get_dashboard_summary(DATE)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE
ON FUNCTION public.get_dashboard_summary(DATE)
TO authenticated;

COMMIT;