export const validateLoan = ({ amount, annualRate, months }) => {
  const errors = {};

  const parsedAmount = Number(amount);
  const parsedRate = Number(annualRate);
  const parsedMonth = Number(months);

  if (
    amount.trim() === "" ||
    !Number.isFinite(parsedAmount) ||
    parsedAmount <= 0
  ) {
    errors.amount = "Enter an amount greater than 0.";
  }

  if (
    annualRate.trim() === "" ||
    !Number.isFinite(parsedRate) ||
    parsedRate < 0 ||
    parsedRate > 100
  ) {
    errors.annualRate = "Enter an interest rate from 0% to 100%.";
  }

  if (
    months.trim() === "" ||
    !Number.isInteger(parsedMonth) ||
    parsedMonth <= 0 ||
    parsedMonth > 600
  ) {
    errors.months = "Enter 1 to 600 whole months.";
  }

  if (Object.keys(errors).length > 0) {
    return { loan: null, errors };
  }

  return {
    loan: {
      amount: parsedAmount,
      annualRate: parsedRate,
      months: parsedMonth,
    },
    errors,
  };
};
