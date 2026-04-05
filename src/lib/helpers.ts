export const formatAmount = (amount: number) => {
  return `₹${amount.toLocaleString("en-IN")}`;
};