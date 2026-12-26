# hvac-margin-calculator

Zero-dependency web application and Node.js module for calculating true HVAC technician burdened labor rates, overhead allocations, gross margins, and Good-Better-Best 3-tier pricing quotes.

## Files

- `index.html` - Standalone offline-capable browser interface.
- `calculator.js` - Core calculation logic (CommonJS/ESM compatible).
- `test/calculator.test.mjs` - Node.js test suite.

## Features

- **Burdened Labor Rate:** Computes total hourly technician cost including base wage, payroll taxes, workers' compensation, insurance, and benefits.
- **Overhead Allocation:** Distributes fixed operating expenses across billable labor hours.
- **True Gross Margin:** Calculates pricing using the proper gross margin formula ($\text{Cost} / (1 - \text{Margin})$), avoiding markup errors.
- **Good-Better-Best Quotes:** Generates 3-tier customer pricing options in explicit USD.
- **Markdown Export:** Formats calculation outputs and quotes into clean Markdown for proposals.

## Installation & Testing

No external dependencies are required. Clone the repository and execute tests via the native Node.js test runner:

```bash
git clone https://github.com/<org>/hvac-margin-calculator.git
cd hvac-margin-calculator
node --test test/calculator.test.mjs
```

## Usage

### Browser
Open `index.html` directly in any modern browser. Calculations execute locally in client memory with no external network requests.

### Node.js Module
Import `calculator.js` to integrate margin logic into backend routines:

```javascript
import { calculateRate, generateTiers } from './calculator.js';

const laborCost = calculateRate({
  baseWage: 35.00,
  taxesAndInsurancePct: 0.18,
  benefitsHourly: 8.50,
  overheadHourly: 25.00,
  targetMarginPct: 0.50
});

const tiers = generateTiers(laborCost, materialsCost);
```

## License

MIT License. See `LICENSE` for details.

---

[Professional Excel workbooks and multi-trade widget solutions available at TradeQuote ($29.00 USD – $349.00 USD one-time)](https://tools.universomaoai.com/tradequote/)
