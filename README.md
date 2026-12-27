# hvac-margin-calculator

Zero-dependency web application and Node.js module for calculating true HVAC technician burdened labor rates, overhead allocations, gross margins, and Good-Better-Best 3-tier pricing quotes.

- **Live GitHub Pages Demo:** [HVAC Margin Calculator](https://maicolortz.github.io/hvac-margin-calculator/)

## Files

- `index.html` - Standalone offline-capable browser interface.
- `calculator.js` - Core calculation logic (CommonJS/ESM compatible).
- `test/calculator.test.mjs` - Node.js test suite.

## Features

- **Burdened Labor Rate:** Computes total hourly technician cost from base hourly wage and payroll burden percentage.
- **Overhead Allocation:** Distributes truck and operating overhead across billable labor hours alongside equipment, materials, and permits.
- **True Gross Margin:** Calculates pricing using the proper gross margin formula (`Cost / (1 - Margin)`), avoiding markup errors.
- **Good-Better-Best Quotes:** Generates 3-tier customer pricing options in explicit USD.
- **Markdown Export:** Formats calculation outputs and quotes into clean Markdown for proposals.

## Installation & Testing

No external dependencies are required. Clone the repository and execute tests via the native Node.js test runner:

```bash
git clone https://github.com/maicolortz/hvac-margin-calculator.git
cd hvac-margin-calculator
node --test test/calculator.test.mjs
```

## Usage

### Browser
Open `index.html` directly in any modern browser or use the [live GitHub Pages demo](https://maicolortz.github.io/hvac-margin-calculator/). Calculations execute locally in client memory with no external network requests.

### Node.js Module
Import `calculator.js` to integrate margin logic into backend routines:

```javascript
import calc from './calculator.js';

const quote = calc.calculateQuote({
  hourlyWageUsd: 38.00,
  payrollBurdenPct: 28,
  laborHours: 6,
  techCount: 2,
  truckOverheadPerHrUsd: 42.00,
  equipmentCostUsd: 2600.00,
  materialsCostUsd: 420.00,
  permitsUsd: 150.00,
  goodMarginPct: 38,
  betterMarginPct: 46,
  bestMarginPct: 52
});

console.log(calc.toMarkdownQuote(quote, 'HVAC Replacement Estimate'));
```

## TradeQuote Ecosystem Pricing (One-Time USD Purchases)

- **TradeQuote Web App & Workbook:** [TradeQuote](https://tools.universomaoai.com/tradequote/)
  - `$29.00 USD` — 100-Task Flat-Rate Price Book `.xlsx`
  - `$49.00 USD` — Single-Trade Kit
  - `$119.00 USD` — Pro Multi-Trade License
  - `$149.00 USD` — Done-For-You 48h Setup
  - `$349.00 USD` — Agency 10-Site Pack

## Browser Extension Status (Pending Store Review)

Both submissions are pending store review and are not yet published on public extension stores.

| Store / Platform | Identifier / ID | Submission Status | Notes |
| :--- | :--- | :--- | :--- |
| **Microsoft Edge Add-ons** | `0RDCKB7Q1XQW` | In review | Pending store review; not yet published on public extension stores. |
| **Firefox Add-ons (AMO)** | `6932112` | Version Submitted / in review | Pending store review; not yet published on public extension stores. |

## License

MIT License. See `LICENSE` for details.

---

[Professional Excel workbooks and multi-trade widget solutions available at TradeQuote (`$29.00 USD` – `$349.00 USD` one-time)](https://tools.universomaoai.com/tradequote/)
