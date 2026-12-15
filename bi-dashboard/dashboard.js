const DATASET = [
  // Barcelona · Controlling Público (ES)
  { unit: "ES", unitLabel: "Barcelona · Controlling", q: "Q1", cat: "Infraestructura", solpeds: 42, budget: 820, actual: 795, sla: 3.1, comp: 95, ariba: 92 },
  { unit: "ES", unitLabel: "Barcelona · Controlling", q: "Q2", cat: "Infraestructura", solpeds: 48, budget: 910, actual: 888, sla: 2.9, comp: 96, ariba: 93 },
  { unit: "ES", unitLabel: "Barcelona · Controlling", q: "Q3", cat: "Infraestructura", solpeds: 45, budget: 860, actual: 842, sla: 3.0, comp: 94, ariba: 91 },
  { unit: "ES", unitLabel: "Barcelona · Controlling", q: "Q4", cat: "Infraestructura", solpeds: 52, budget: 980, actual: 962, sla: 2.8, comp: 97, ariba: 94 },
  { unit: "ES", unitLabel: "Barcelona · Controlling", q: "Q1", cat: "Vivienda Pública", solpeds: 64, budget: 1120, actual: 1085, sla: 3.4, comp: 92, ariba: 90 },
  { unit: "ES", unitLabel: "Barcelona · Controlling", q: "Q2", cat: "Vivienda Pública", solpeds: 70, budget: 1240, actual: 1215, sla: 3.2, comp: 94, ariba: 91 },
  { unit: "ES", unitLabel: "Barcelona · Controlling", q: "Q3", cat: "Vivienda Pública", solpeds: 66, budget: 1180, actual: 1140, sla: 3.1, comp: 95, ariba: 92 },
  { unit: "ES", unitLabel: "Barcelona · Controlling", q: "Q4", cat: "Vivienda Pública", solpeds: 74, budget: 1310, actual: 1288, sla: 2.9, comp: 96, ariba: 93 },
  // Colombia · Compras SAP MM (CO)
  { unit: "CO", unitLabel: "Colombia · SAP MM", q: "Q1", cat: "Suministros Industriales", solpeds: 95, budget: 640, actual: 618, sla: 3.8, comp: 88, ariba: 87 },
  { unit: "CO", unitLabel: "Colombia · SAP MM", q: "Q2", cat: "Suministros Industriales", solpeds: 108, budget: 710, actual: 694, sla: 3.5, comp: 91, ariba: 89 },
  { unit: "CO", unitLabel: "Colombia · SAP MM", q: "Q3", cat: "Suministros Industriales", solpeds: 102, budget: 690, actual: 672, sla: 3.3, comp: 93, ariba: 90 },
  { unit: "CO", unitLabel: "Colombia · SAP MM", q: "Q4", cat: "Suministros Industriales", solpeds: 118, budget: 780, actual: 765, sla: 3.2, comp: 94, ariba: 91 },
  { unit: "CO", unitLabel: "Colombia · SAP MM", q: "Q1", cat: "Logística", solpeds: 58, budget: 410, actual: 422, sla: 4.1, comp: 84, ariba: 85 },
  { unit: "CO", unitLabel: "Colombia · SAP MM", q: "Q2", cat: "Logística", solpeds: 62, budget: 440, actual: 432, sla: 3.7, comp: 89, ariba: 88 },
  { unit: "CO", unitLabel: "Colombia · SAP MM", q: "Q3", cat: "Logística", solpeds: 60, budget: 430, actual: 419, sla: 3.5, comp: 91, ariba: 89 },
  { unit: "CO", unitLabel: "Colombia · SAP MM", q: "Q4", cat: "Logística", solpeds: 68, budget: 475, actual: 468, sla: 3.4, comp: 92, ariba: 90 },
  // Ecuador · Compras SAP MM (EC)
  { unit: "EC", unitLabel: "Ecuador · SAP MM", q: "Q1", cat: "Suministros Industriales", solpeds: 54, budget: 390, actual: 382, sla: 3.9, comp: 87, ariba: 86 },
  { unit: "EC", unitLabel: "Ecuador · SAP MM", q: "Q2", cat: "Suministros Industriales", solpeds: 60, budget: 430, actual: 418, sla: 3.6, comp: 90, ariba: 88 },
  { unit: "EC", unitLabel: "Ecuador · SAP MM", q: "Q3", cat: "Suministros Industriales", solpeds: 57, budget: 415, actual: 404, sla: 3.4, comp: 92, ariba: 89 },
  { unit: "EC", unitLabel: "Ecuador · SAP MM", q: "Q4", cat: "Suministros Industriales", solpeds: 64, budget: 460, actual: 451, sla: 3.3, comp: 93, ariba: 90 },
  { unit: "EC", unitLabel: "Ecuador · SAP MM", q: "Q1", cat: "Logística", solpeds: 36, budget: 260, actual: 268, sla: 4.2, comp: 83, ariba: 84 },
  { unit: "EC", unitLabel: "Ecuador · SAP MM", q: "Q2", cat: "Logística", solpeds: 40, budget: 290, actual: 284, sla: 3.8, comp: 88, ariba: 87 },
  { unit: "EC", unitLabel: "Ecuador · SAP MM", q: "Q3", cat: "Logística", solpeds: 38, budget: 275, actual: 269, sla: 3.6, comp: 90, ariba: 88 },
  { unit: "EC", unitLabel: "Ecuador · SAP MM", q: "Q4", cat: "Logística", solpeds: 44, budget: 315, actual: 309, sla: 3.5, comp: 91, ariba: 89 }
];

function getFiltered() {
  const reg = document.getElementById("fRegion").value;
  const q = document.getElementById("fQuarter").value;
  const cat = document.getElementById("fCategory").value;
  return DATASET.filter(r =>
    (reg === "ALL" || r.unit === reg) &&
    (q === "ALL" || r.q === q) &&
    (cat === "ALL" || r.cat === cat)
  );
}

function fmtMoneyM(kEur) {
  return kEur >= 1000 ? `€${(kEur / 1000).toFixed(2)}M` : `€${Math.round(kEur)}k`;
}

const IS_EN = document.documentElement.lang === "en";

const L10N = IS_EN
  ? {
      ofBudgeted: v => `of ${v} budgeted`,
      compliance: v => `Compliance ≤5 days: ${v}%`,
      solpedsAnalyzed: v => `${v} SOLPEDs analyzed`,
      days: v => `${v} days`,
      budgetTooltip: (q, v) => `Budget ${q}: €${v}k`,
      actualTooltip: (q, v) => `Actual ${q}: €${v}k`,
      empty: "No records for the selected combination.",
      locale: "en-US",
      units: {
        "Barcelona · Controlling": "Barcelona · Controlling",
        "Colombia · SAP MM": "Colombia · SAP MM",
        "Ecuador · SAP MM": "Ecuador · SAP MM"
      },
      cats: {
        "Infraestructura": "Infrastructure & Works",
        "Vivienda Pública": "Public Housing",
        "Suministros Industriales": "Industrial Supplies",
        "Logística": "Logistics & Supply Chain"
      }
    }
  : {
      ofBudgeted: v => `de ${v} presupuestados`,
      compliance: v => `Cumplimiento ≤5 días: ${v}%`,
      solpedsAnalyzed: v => `${v} SOLPED analizadas`,
      days: v => `${v} días`,
      budgetTooltip: (q, v) => `Presupuesto ${q}: €${v}k`,
      actualTooltip: (q, v) => `Real ${q}: €${v}k`,
      empty: "Sin registros para la combinación seleccionada.",
      locale: "es-ES",
      units: {
        "Barcelona · Controlling": "Barcelona · Controlling",
        "Colombia · SAP MM": "Colombia · SAP MM",
        "Ecuador · SAP MM": "Ecuador · SAP MM"
      },
      cats: {
        "Infraestructura": "Infraestructura",
        "Vivienda Pública": "Vivienda Pública",
        "Suministros Industriales": "Suministros Industriales",
        "Logística": "Logística"
      }
    };

function renderDashboard() {
  const rows = getFiltered();
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totalActual = rows.reduce((s, r) => s + r.actual, 0);
  const totalSolpeds = rows.reduce((s, r) => s + r.solpeds, 0);
  const execPct = totalBudget ? (totalActual / totalBudget) * 100 : 0;
  const avgSla = totalSolpeds ? rows.reduce((s, r) => s + r.sla * r.solpeds, 0) / totalSolpeds : 0;
  const avgComp = totalSolpeds ? rows.reduce((s, r) => s + r.comp * r.solpeds, 0) / totalSolpeds : 0;
  const avgAriba = totalActual ? rows.reduce((s, r) => s + r.ariba * r.actual, 0) / totalActual : 0;

  document.getElementById("kpiActual").textContent = fmtMoneyM(totalActual);
  document.getElementById("kpiBudgetSub").textContent = L10N.ofBudgeted(fmtMoneyM(totalBudget));
  const execEl = document.getElementById("kpiExecDelta");
  execEl.textContent = `${execPct.toFixed(1)}%`;
  execEl.className = `delta-badge ${execPct <= 100 ? "delta-good" : "delta-warn"}`;

  document.getElementById("kpiSla").textContent = `${avgSla.toFixed(1)} d`;
  document.getElementById("kpiSlaSub").textContent = L10N.compliance(avgComp.toFixed(1));
  document.getElementById("kpiAriba").textContent = avgAriba.toFixed(1);
  document.getElementById("kpiOrdersSub").textContent = L10N.solpedsAnalyzed(totalSolpeds.toLocaleString(L10N.locale));
  document.getElementById("slaAfterLabel").textContent = L10N.days(avgSla.toFixed(1));
  document.getElementById("slaAfterBar").style.width = `${Math.min(100, (avgSla / 6) * 100).toFixed(0)}%`;

  // Quarterly chart
  const quarters = ["Q1", "Q2", "Q3", "Q4"];
  const qTotals = quarters.map(q => {
    const sub = rows.filter(r => r.q === q);
    return {
      q,
      budget: sub.reduce((s, r) => s + r.budget, 0),
      actual: sub.reduce((s, r) => s + r.actual, 0)
    };
  });
  const maxVal = Math.max(100, ...qTotals.map(t => Math.max(t.budget, t.actual)));
  document.getElementById("quarterChart").innerHTML = qTotals.map(t => {
    const bH = Math.round((t.budget / maxVal) * 145);
    const aH = Math.round((t.actual / maxVal) * 145);
    return `
      <div class="q-col">
        <div class="q-bars">
          <div class="bar-wrap"><span class="bar-val">${t.budget ? Math.round(t.budget) : ""}</span><div class="bar-fill bar-budget" style="height:${bH}px" title="${L10N.budgetTooltip(t.q, t.budget)}"></div></div>
          <div class="bar-wrap"><span class="bar-val">${t.actual ? Math.round(t.actual) : ""}</span><div class="bar-fill bar-actual" style="height:${aH}px" title="${L10N.actualTooltip(t.q, t.actual)}"></div></div>
        </div>
        <span class="q-lbl">${t.q}</span>
      </div>`;
  }).join("");

  // Grouped detail table by unit + category
  const map = new Map();
  rows.forEach(r => {
    const k = `${r.unit}|${r.cat}`;
    if (!map.has(k)) map.set(k, { unitLabel: r.unitLabel, cat: r.cat, solpeds: 0, budget: 0, actual: 0, slaSum: 0, aribaSum: 0 });
    const g = map.get(k);
    g.solpeds += r.solpeds;
    g.budget += r.budget;
    g.actual += r.actual;
    g.slaSum += r.sla * r.solpeds;
    g.aribaSum += r.ariba * r.actual;
  });

  const tbody = document.getElementById("detailBody");
  if (!map.size) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted)">${L10N.empty}</td></tr>`;
    return;
  }
  tbody.innerHTML = Array.from(map.values()).map(g => {
    const varPct = ((g.actual - g.budget) / g.budget) * 100;
    const badgeCls = varPct <= 0 ? "delta-good" : "delta-warn";
    return `
      <tr>
        <td><strong>${L10N.units[g.unitLabel] || g.unitLabel}</strong></td>
        <td>${L10N.cats[g.cat] || g.cat}</td>
        <td>${g.solpeds}</td>
        <td>€${g.budget.toLocaleString(L10N.locale)}k</td>
        <td>€${g.actual.toLocaleString(L10N.locale)}k</td>
        <td><span class="delta-badge ${badgeCls}">${varPct > 0 ? "+" : ""}${varPct.toFixed(1)}%</span></td>
        <td>${(g.slaSum / g.solpeds).toFixed(1)} d</td>
        <td>${(g.aribaSum / g.actual).toFixed(1)} / 100</td>
      </tr>`;
  }).join("");
}

function exportCsv() {
  const rows = getFiltered();
  const header = "Unidad,Trimestre,Categoria,SOLPEDs,Presupuesto_kEUR,Real_kEUR,SLA_Dias,Cumplimiento_Pct,Ariba_Score\n";
  const body = rows.map(r => `${r.unit},${r.q},${r.cat},${r.solpeds},${r.budget},${r.actual},${r.sla},${r.comp},${r.ariba}`).join("\n");
  const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "controlling_sap_bi_dataset.csv";
  a.click();
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    const saved = localStorage.getItem("sergio_cv_theme");
    if (saved === "dark" || saved === "light") document.documentElement.setAttribute("data-theme", saved);
  } catch (_) {}

  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("sergio_cv_theme", next); } catch (_) {}
  });

  ["fRegion", "fQuarter", "fCategory"].forEach(id => {
    document.getElementById(id).addEventListener("change", () => {
      renderDashboard();
      if (typeof window.gtag === "function") {
        window.gtag("event", "bi_dashboard_filter", {
          region_filter: document.getElementById("fRegion").value,
          quarter_filter: document.getElementById("fQuarter").value,
          category_filter: document.getElementById("fCategory").value
        });
      }
    });
  });
  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    exportCsv();
    if (typeof window.gtag === "function") window.gtag("event", "bi_dashboard_csv_export");
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.getAttribute("data-tab");
      document.getElementById("tab-exec").hidden = target !== "exec";
      document.getElementById("tab-arch").hidden = target !== "arch";
    });
  });

  renderDashboard();
});
