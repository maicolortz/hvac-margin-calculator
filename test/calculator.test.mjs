import assert from "node:assert/strict";
import test from "node:test";
import calc from "../calculator.js";

test("priceFromMargin computes true gross margin not markup", () => {
  assert.equal(calc.priceFromMargin(500, 50), 1000);
  assert.equal(calc.priceFromMargin(600, 40), 1000);
});

test("calculateQuote returns ordered Good-Better-Best USD tiers", () => {
  const res = calc.calculateQuote({
    hourlyWageUsd: 40,
    payrollBurdenPct: 25,
    laborHours: 6,
    techCount: 2,
    truckOverheadPerHrUsd: 40,
    equipmentCostUsd: 2500,
    materialsCostUsd: 400,
    permitsUsd: 100,
    betterUpgradeCostUsd: 400,
    bestUpgradeCostUsd: 1000,
    goodMarginPct: 40,
    betterMarginPct: 45,
    bestMarginPct: 50,
  });
  assert.equal(res.burdenedHourlyRateUsd, 50);
  assert.equal(res.breakdown.laborCostUsd, 600);
  assert.equal(res.breakdown.overheadCostUsd, 240);
  assert.equal(res.breakdown.directCostUsd, 3840);
  assert.equal(res.tiers.length, 3);
  assert.ok(res.tiers[0].priceUsd < res.tiers[1].priceUsd);
  assert.ok(res.tiers[1].priceUsd < res.tiers[2].priceUsd);
  assert.match(res.tiers[0].priceFormatted, /USD$/);
});

test("toMarkdownQuote emits explicit USD labels", () => {
  const md = calc.toMarkdownQuote(calc.calculateQuote({}), "Sample Job");
  assert.ok(md.includes("## Sample Job"));
  assert.ok(md.includes("USD"));
});
