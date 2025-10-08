// src/utils/cartStorage.js

// Single source of truth for the cart storage key
export const CART_KEY = "cart_items";

// Detect storage availability (private helper)
function storageAvailable() {
  try {
    const test = "__t__";
    localStorage.setItem(test, "1");
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

// Safe JSON.parse wrapper
function safeParse(str, fallback) {
  try {
    return JSON.parse(str ?? "[]");
  } catch {
    return fallback;
  }
}

// Read: returns an array like [{id,title,image,priceUSD,qty}, ...]
export function getCart() {
  if (!storageAvailable()) return [];
  const raw = localStorage.getItem(CART_KEY);
  return safeParse(raw, []);
}

// Write: persists the entire cart array
export function setCart(items) {
  if (!storageAvailable()) return;
  localStorage.setItem(CART_KEY, JSON.stringify(items || []));
}
