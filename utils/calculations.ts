import { CartItem } from '@/types/cart';

/** Price x quantity for a single cart item */
export function calculateItemTotal(item: CartItem): number {
  return item.price * item.quantity;
}

/** Sum of all item totals in the cart */
export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + calculateItemTotal(item), 0);
}

/** Sum of quantities across all cart items */
export function calculateTotalQuantity(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

/** Discount amount in rupees, given subtotal and a percentage (0-100) */
export function calculateDiscountAmount(subtotal: number, discountPercent: number): number {
  if (subtotal <= 0 || discountPercent <= 0) return 0;
  const safePercent = Math.min(discountPercent, 100);
  return (subtotal * safePercent) / 100;
}

/** Final payable amount after discount, never negative */
export function calculateFinalAmount(subtotal: number, discountAmount: number): number {
  const final = subtotal - discountAmount;
  return final > 0 ? final : 0;
}