export const CART_KEY = 'rizvi_cart';
export const USER_KEY = 'rizvi_current_user';
export const TOKEN_KEY = 'rizvi_token';

/**
 * Read a value from localStorage; returns null on error.
 * @param {string} key
 */
export function lsGet(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Write a value to localStorage; silently ignores errors.
 * @param {string} key
 * @param {any} value
 */
export function lsSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* noop */
  }
}

/**
 * Remove a key from localStorage.
 * @param {string} key
 */
export function lsRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* noop */
  }
}
