-- ============================================================================
-- Analytical SQL Pipeline: Budget Controlling & SAP MM SOLPED SLA Tracking
-- Author: Alejandro Ospina Rocha (https://alejandroospina.vercel.app/)
-- Dialect: PostgreSQL / Standard ANSI SQL (CTEs + Window Functions)
-- ============================================================================

WITH cleaned_solped AS (
    -- Step 1: Deduplicate purchase requisitions and standardize SLA business days
    SELECT
        solped_id,
        UPPER(TRIM(country_code)) AS country_code,
        COALESCE(NULLIF(TRIM(cost_center), ''), 'UNASSIGNED_CC') AS cost_center,
        category_name,
        vendor_id,
        created_date,
        approved_date,
        GREATEST(0, (approved_date - created_date)) AS sla_days,
        CAST(budget_eur AS NUMERIC(14, 2)) AS budget_eur,
        CAST(actual_eur AS NUMERIC(14, 2)) AS actual_eur,
        ROW_NUMBER() OVER (
            PARTITION BY solped_id
            ORDER BY updated_at DESC
        ) AS rn
    FROM raw_sap_mm_solped
    WHERE created_date >= DATE '2025-01-01'
),
valid_records AS (
    SELECT *
    FROM cleaned_solped
    WHERE rn = 1
      AND budget_eur > 0
),
quarterly_summary AS (
    -- Step 2: Aggregate by country, quarter, and category with running totals
    SELECT
        country_code,
        EXTRACT(YEAR FROM created_date)::INT AS fiscal_year,
        CONCAT('Q', EXTRACT(QUARTER FROM created_date)::INT) AS fiscal_quarter,
        category_name,
        COUNT(*) AS total_solped,
        ROUND(AVG(sla_days), 2) AS avg_sla_days,
        ROUND(
            100.0 * SUM(CASE WHEN sla_days <= 5 THEN 1 ELSE 0 END) / COUNT(*),
            1
        ) AS sla_compliance_pct,
        SUM(budget_eur) AS total_budget_eur,
        SUM(actual_eur) AS total_actual_eur,
        SUM(actual_eur - budget_eur) AS variance_eur
    FROM valid_records
    GROUP BY 1, 2, 3, 4
)
-- Step 3: Executive Controlling Output with Window-Based Running Variance & Ranking
SELECT
    country_code,
    fiscal_year,
    fiscal_quarter,
    category_name,
    total_solped,
    avg_sla_days,
    sla_compliance_pct,
    total_budget_eur,
    total_actual_eur,
    variance_eur,
    ROUND(100.0 * variance_eur / NULLIF(total_budget_eur, 0), 2) AS variance_pct,
    SUM(total_actual_eur) OVER (
        PARTITION BY country_code, fiscal_year
        ORDER BY fiscal_quarter
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS ytd_actual_eur,
    DENSE_RANK() OVER (
        PARTITION BY country_code, fiscal_quarter
        ORDER BY ABS(variance_eur) DESC
    ) AS variance_priority_rank
FROM quarterly_summary
ORDER BY country_code, fiscal_year, fiscal_quarter, variance_priority_rank;
