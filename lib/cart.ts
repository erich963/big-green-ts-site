// The shopping cart, kept in the visitor's browser (localStorage).
import { cleanCart, type CartLine } from "./shop";

const CART_KEY = "bgt-cart";
/** Fired on window whenever the cart changes, so the header count updates. */
export const CART_EVENT = "bgt:cart";

// Used when the browser blocks storage: the cart then lasts while the tab is open.
let memoryCart: CartLine[] | null = null;

export function readCart(): CartLine[] {
  if (memoryCart) return memoryCart;
  try {
    return cleanCart(JSON.parse(localStorage.getItem(CART_KEY) || "[]"));
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]) {
  const clean = cleanCart(lines);
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(clean));
    memoryCart = null;
  } catch {
    memoryCart = clean;
  }
  window.dispatchEvent(new Event(CART_EVENT));
}

export function addToCart(line: CartLine) {
  writeCart([...readCart(), line]);
}

export function clearCart() {
  writeCart([]);
}

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);
