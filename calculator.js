// Pure-JS Good-Better-Best HVAC Margin & Quote Engine (MIT License · Zero Dependencies)
// Works in Node.js (ESM/CommonJS) and browsers without any build step.
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.HVACMarginCalc = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function toNum(val, fallback) {
    const n = Number(val);
    return Number.isFinite(n) ? n : fallback;
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function formatUsd(n) {
    return (
      "$" +
      round2(n).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) +
      " USD"
    );
  }

  function priceFromMargin(costUsd, targetMarginPct) {
    const m = clamp(toNum(targetMarginPct, 45), 1, 90) / 100;
    return round2(Math.max(0, costUsd) / (1 - m));
  }

  function calculateQuote(input) {
    const cfg = input || {};
    const baseWage = Math.max(0, toNum(cfg.hourlyWageUsd, 38));
    const burdenPct = clamp(toNum(cfg.payrollBurdenPct, 28), 0, 100);
    const techHours = Math.max(0.25, toNum(cfg.laborHours, 6));
    const techCount = Math.max(1, Math.round(toNum(cfg.techCount, 2)));
    const truckOverheadPerHr = Math.max(0, toNum(cfg.truckOverheadPerHrUsd, 42));
    const equipmentCost = Math.max(0, toNum(cfg.equipmentCostUsd, 2600));
    const materialsCost = Math.max(0, toNum(cfg.materialsCostUsd, 420));
    const permitsCost = Math.max(0, toNum(cfg.permitsUsd, 150));

    const burdenedHourlyRate = round2(baseWage * (1 + burdenPct / 100));
    const totalLaborHours = round2(techHours * techCount);
    const laborCost = round2(totalLaborHours * burdenedHourlyRate);
    const overheadCost = round2(techHours * truckOverheadPerHr);
    const directCost = round2(laborCost + overheadCost + equipmentCost + materialsCost + permitsCost);

    const goodMargin = clamp(toNum(cfg.goodMarginPct, 38), 5, 85);
    const betterMargin = clamp(toNum(cfg.betterMarginPct, 46), 5, 85);
    const bestMargin = clamp(toNum(cfg.bestMarginPct, 52), 5, 85);

    const goodCost = directCost;
    const betterCost = round2(directCost + toNum(cfg.betterUpgradeCostUsd, 450));
    const bestCost = round2(directCost + toNum(cfg.bestUpgradeCostUsd, 1150));

    const buildTier = (key, label, cost, marginPct, scopeNote) => {
      const price = priceFromMargin(cost, marginPct);
      const grossProfit = round2(price - cost);
      return {
        key,
        label,
        costUsd: cost,
        targetMarginPct: marginPct,
        priceUsd: price,
        grossProfitUsd: grossProfit,
        priceFormatted: formatUsd(price),
        grossProfitFormatted: formatUsd(grossProfit),
        scopeNote,
      };
    };

    const tiers = [
      buildTier("good", "Good — Core Replacement", goodCost, goodMargin, "Standard single-stage unit, safety check, and manufacturer warranty."),
      buildTier("better", "Better — High-Efficiency", betterCost, betterMargin, "Two-stage efficiency upgrade, smart thermostat, and surge protection."),
      buildTier("best", "Best — Variable-Speed Comfort", bestCost, bestMargin, "Variable-speed inverter system, zoning/IAQ package, and priority tune-up."),
    ];

    return {
      burdenedHourlyRateUsd: burdenedHourlyRate,
      totalLaborHours,
      breakdown: {
        laborCostUsd: laborCost,
        overheadCostUsd: overheadCost,
        equipmentCostUsd: round2(equipmentCost),
        materialsCostUsd: round2(materialsCost),
        permitsCostUsd: round2(permitsCost),
        directCostUsd: directCost,
      },
      tiers,
    };
  }

  function toMarkdownQuote(result, jobTitle) {
    const title = jobTitle || "HVAC Good-Better-Best Estimate";
    const lines = [
      `## ${title}`,
      "",
      `- **Base Direct Cost:** ${formatUsd(result.breakdown.directCostUsd)}`,
      `- **Burdened Tech Rate:** ${formatUsd(result.burdenedHourlyRateUsd)}/hr (${result.totalLaborHours} total labor hrs)`,
      "",
      "| Tier | Price (USD) | Target Margin | Gross Profit (USD) | Scope |",
      "|---|---:|---:|---:|---|",
    ];
    for (const t of result.tiers) {
      lines.push(`| **${t.label}** | ${t.priceFormatted} | ${t.targetMarginPct}% | ${t.grossProfitFormatted} | ${t.scopeNote} |`);
    }
    return lines.join("\n");
  }

  return {
    formatUsd,
    priceFromMargin,
    calculateQuote,
    toMarkdownQuote,
  };
});
