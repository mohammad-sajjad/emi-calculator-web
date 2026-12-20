export const calculateEmi = (amount, annualRate, months) => {
  const monthlyRate = annualRate / 1200;

  const monthlyEmi =
    monthlyRate === 0
      ? amount / months
      : (amount * monthlyRate) /
        -Math.expm1(-months * Math.log1p(monthlyRate));

  const totalPayment = monthlyEmi * months;

  return {
    monthlyEmi,
    totalPayment,
    totalInterest: totalPayment - amount,
  };
};
