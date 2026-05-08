/**
 * Format a number as a currency string.
 * @param {number} amount
 * @param {string} currency
 */
export function formatPrice(amount, currency = 'USD') {
  if (amount == null) return '';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Calculate percentage discount between two prices.
 * @param {number} original
 * @param {number} sale
 */
export function discountPercent(original, sale) {
  if (!original || !sale || original <= sale) return 0;
  return Math.round(((original - sale) / original) * 100);
}

/**
 * Truncate a string to a given length, appending '…' if needed.
 * @param {string} str
 * @param {number} maxLen
 */
export function truncate(str, maxLen = 100) {
  if (!str) return '';
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen).trimEnd() + '…';
}

/**
 * Generate a random token-like string.
 */
export function generateToken() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
