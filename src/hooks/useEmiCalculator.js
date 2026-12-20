import { useState } from "react";
import { calculateEmi } from "../domain/calculateEmi";
import { validateLoan } from "../domain/validateLoan";

export const useEmiCalculator = () => {
  const [fields, setFields] = useState({
    amount: "50000",
    annualRate: "9",
    months: "60",
  });

  const { loan, errors } = validateLoan(fields);

  const result = loan
    ? calculateEmi(loan.amount, loan.annualRate, loan.months)
    : null;

  const updateField = (name, value) => {
    setFields((current) => ({
      ...current,
      [name]: value,
    }));
  };

  return { fields, errors, result, updateField };
};
