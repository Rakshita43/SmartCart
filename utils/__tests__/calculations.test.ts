import {
  calculateDiscountAmount,
  calculateFinalAmount,
  calculateItemTotal,
  calculateSubtotal,
  calculateTotalQuantity,
} from '../calculations';

const sampleItems = [
  { id: '1', name: 'Mouse', price: 500, quantity: 2 },
  { id: '2', name: 'Notebook', price: 100, quantity: 3 },
];

describe('calculateItemTotal', () => {
  it('multiplies price by quantity', () => {
    expect(calculateItemTotal(sampleItems[0])).toBe(1000);
  });
});

describe('calculateSubtotal', () => {
  it('sums totals across all items', () => {
    expect(calculateSubtotal(sampleItems)).toBe(1300);
  });

  it('returns 0 for an empty cart', () => {
    expect(calculateSubtotal([])).toBe(0);
  });
});

describe('calculateTotalQuantity', () => {
  it('sums quantities across all items', () => {
    expect(calculateTotalQuantity(sampleItems)).toBe(5);
  });
});

describe('calculateDiscountAmount', () => {
  it('applies a percentage discount to the subtotal', () => {
    expect(calculateDiscountAmount(1000, 10)).toBe(100);
  });

  it('caps the discount at 100%', () => {
    expect(calculateDiscountAmount(1000, 150)).toBe(1000);
  });

  it('returns 0 when subtotal or discount is zero or negative', () => {
    expect(calculateDiscountAmount(0, 10)).toBe(0);
    expect(calculateDiscountAmount(1000, 0)).toBe(0);
  });
});

describe('calculateFinalAmount', () => {
  it('subtracts the discount from the subtotal', () => {
    expect(calculateFinalAmount(1000, 100)).toBe(900);
  });

  it('never returns a negative amount', () => {
    expect(calculateFinalAmount(100, 500)).toBe(0);
  });
});