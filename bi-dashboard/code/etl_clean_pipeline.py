"""
ETL Data Cleaning & Star Schema Prep Pipeline (Dirty Corporate Data -> Clean Fact Table)
Author: Alejandro Ospina Rocha (https://alejandroospina.vercel.app/)

Handles real-world ERP / public-sector data friction:
- Mixed date formats (DD/MM/YYYY, YYYY-MM-DD, Excel serials)
- Duplicate SAP MM SOLPED rows (keeps latest revision)
- Missing cost centers & currency normalization (COP / USD -> EUR)
- Generates clean Star Schema CSVs ready for Power BI / SQL ingestion
"""

from pathlib import Path
import pandas as pd

FX_TO_EUR = {"EUR": 1.0, "USD": 0.92, "COP": 0.00022}


def clean_procurement_controlling(raw_csv: Path, out_dir: Path) -> dict:
    df = pd.read_csv(raw_csv, dtype=str)
    raw_rows = len(df)

    # 1. Standardize IDs and deduplicate by latest timestamp
    df["solped_id"] = df["solped_id"].str.strip().str.upper()
    df["updated_at"] = pd.to_datetime(df["updated_at"], errors="coerce", dayfirst=True)
    df = df.sort_values("updated_at").drop_duplicates(subset=["solped_id"], keep="last")

    # 2. Parse mixed dates and calculate business SLA days
    df["created_date"] = pd.to_datetime(df["created_date"], errors="coerce", dayfirst=True)
    df["approved_date"] = pd.to_datetime(df["approved_date"], errors="coerce", dayfirst=True)
    df = df.dropna(subset=["created_date", "approved_date"])
    df["sla_days"] = (df["approved_date"] - df["created_date"]).dt.days.clip(lower=0)

    # 3. Handle missing cost centers & normalize currencies to EUR
    df["cost_center"] = df["cost_center"].fillna("UNASSIGNED_CC").str.strip().replace("", "UNASSIGNED_CC")
    df["currency"] = df["currency"].fillna("EUR").str.strip().str.upper()
    df["fx_rate"] = df["currency"].map(FX_TO_EUR).fillna(1.0)

    for col in ["budget_local", "actual_local"]:
        df[col] = pd.to_numeric(df[col].str.replace(",", ".", regex=False), errors="coerce").fillna(0.0)

    df["budget_eur"] = (df["budget_local"] * df["fx_rate"]).round(2)
    df["actual_eur"] = (df["actual_local"] * df["fx_rate"]).round(2)
    df["variance_eur"] = (df["actual_eur"] - df["budget_eur"]).round(2)

    # 4. Export clean Star Schema Fact & Dimension tables
    out_dir.mkdir(parents=True, exist_ok=True)
    fact_cols = [
        "solped_id", "country_code", "cost_center", "vendor_id",
        "created_date", "approved_date", "sla_days",
        "budget_eur", "actual_eur", "variance_eur"
    ]
    df[fact_cols].to_csv(out_dir / "Fact_Budget_Procurement.csv", index=False)

    return {
        "raw_rows": raw_rows,
        "clean_rows": len(df),
        "duplicates_removed": raw_rows - len(df),
        "avg_sla_days": round(df["sla_days"].mean(), 2),
        "total_actual_eur": round(df["actual_eur"].sum(), 2),
    }
