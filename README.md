# Loan EMI Calculator

A small React web app that estimates the monthly EMI, total interest, and total payment for a fixed-rate loan. Values update as you edit the inputs.

## Run locally

Requires a recent Node.js LTS release.

```sh
npm install
npm run dev
```

Open the local URL shown by Vite. Before submitting changes:

```sh
npm run lint
npm run build
```

## How it works

Enter a loan amount in rupees, an annual interest rate, and a tenure in whole months. The calculator uses an equal monthly instalment (EMI) formula with a monthly rate of `annualRate / 1200`. A 0% rate uses `amount / months`. Results are rounded only for display.

Inputs are validated before calculation: amount must be greater than zero, annual rate must be between 0% and 100%, and tenure must be 1–600 whole months. Invalid inputs show a field error and hide the estimate.

The calculation and validation live in `src/domain/` without React dependencies. `src/hooks/useEmiCalculator.js` manages input state, and `src/App.jsx` renders the interface.

This is an estimate. It does not include lender fees, taxes, or variable rates.
