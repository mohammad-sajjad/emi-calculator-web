import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { useEmiCalculator } from "./hooks/useEmiCalculator";

function App() {
  const { fields, errors, result, updateField } = useEmiCalculator();

  return (
    <main>
      <h1>Loan EMI Calculator</h1>
      <p>Enter your loan details to estimate your monthly payment.</p>
      <label htmlFor="amount">Loan amount (₹)</label>

      <input
        id="amount"
        type="number"
        min={0}
        value={fields.amount}
        onChange={(event) => updateField("amount", event.target.value)}
        area-invalid={Boolean(errors.amount)}
      />

      {errors.amount && <p role="Alert"> {errors.amount}</p>}

      <label htmlFor="annualRate">Annual interest rate (%)</label>
      <input
        id="annualRate"
        type="number"
        min="0"
        max="100"
        step="any"
        value={fields.annualRate}
        onChange={(event) => updateField("annualRate", event.target.value)}
        aria-invalid={Boolean(errors.annualRate)}
      />
      {errors.annualRate && <p role="alert">{errors.annualRate}</p>}

      <label htmlFor="months">Tenure (months)</label>
      <input
        id="months"
        type="number"
        min="1"
        step="1"
        value={fields.months}
        onChange={(event) => updateField("months", event.target.value)}
        aria-invalid={Boolean(errors.months)}
      />
      {errors.months && <p role="alert">{errors.months}</p>}

      <section aria-label="Loan estimate" aria-live="polite">
        {result ? (
          <>
            <h2>Your estimate</h2>
            <p>Monthly EMI: {formatCurrency(result.monthlyEmi)}</p>
            <p>Total interest: {formatCurrency(result.totalInterest)}</p>
            <p>Total payment: {formatCurrency(result.totalPayment)}</p>
          </>
        ) : (
          <p>Enter valid loan details to see your estimate.</p>
        )}
      </section>
    </main>
  );
}

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);

export default App;
