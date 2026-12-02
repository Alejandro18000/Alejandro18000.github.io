# Executive BI & SAP Procurement Controlling Suite

**Live Interactive Demo:** https://alejandroospina.vercel.app/bi-dashboard/  
**Author:** Alejandro Ospina Rocha — Business Operations (BizOps), BI & SAP Procurement

## Business Problem
Public-sector budget offices and regional procurement teams (Colombia / Ecuador / Spain) frequently struggle with fragmented spreadsheets, duplicate SAP MM purchase requisitions (SOLPED), inconsistent currency/date formats, and 25+ hours/week spent manually consolidating executive reports.

## Architecture (Star Schema)
- **Fact Table:** `Fact_Budget_Procurement` (granularity: 1 row per validated SOLPED / budget line)
- **Dimensions:** `Dim_Date`, `Dim_CostCenter`, `Dim_Vendor` (with SAP Ariba SLP scores), `Dim_Geography`, `Dim_Category`

## Files in this Technical Showcase
1. `etl_clean_pipeline.py` — Python/pandas ETL cleaning dirty ERP exports (mixed dates, duplicates, null cost centers, FX normalization to EUR).
2. `analytics_queries.sql` — ANSI/PostgreSQL analytical queries using CTEs, `ROW_NUMBER()`, running YTD `SUM() OVER()`, and `DENSE_RANK()` variance prioritization.
3. `dax_measures.dax` — Production-style Power BI DAX measures for Budget Execution %, Variance, SOLPED SLA Compliance, and Weighted Ariba Vendor Score.

*Note: All figures shown in the live interactive web dashboard are realistic anonymized/synthetic datasets modeled after real Controlling (AMB Barcelona) and Procurement (Softys CO/EC) workflows to respect corporate confidentiality.*
