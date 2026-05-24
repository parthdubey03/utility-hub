/**
 * Formats a numeric price into a localized Indian Rupee (INR) currency string.
 * @param amount - The price amount to format
 * @returns A formatted string e.g., ₹3,249
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
