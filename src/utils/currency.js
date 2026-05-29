// ─── currency.js ─────────────────────────────────────────────────────────────

/**
 * Format a number as Philippine Peso.
 * formatCurrency(1234.5)  →  "₱1,234.50"
 */
export const formatCurrency = (amount, symbol = "₱") => {
  if (amount == null || isNaN(amount)) return "—";
  return `${symbol}${Number(amount).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

/**
 * Short version — no decimals for whole numbers.
 * formatCurrencyShort(1234)  →  "₱1,234"
 */
export const formatCurrencyShort = (amount, symbol = "₱") => {
  if (amount == null || isNaN(amount)) return "—";
  return `${symbol}${Number(amount).toLocaleString("en-PH")}`;
};

/**
 * Parse a currency string back to a float.
 * parseCurrency("₱1,234.50")  →  1234.5
 */
export const parseCurrency = (str) =>
  parseFloat(str.replace(/[₱,]/g, "")) || 0;
