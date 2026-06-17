/** Validates product name input, returns an error message or null if valid */
export function validateProductName(name: string): string | null {
  if (!name || name.trim().length === 0) {
    return 'Product name is required';
  }
  if (name.trim().length < 2) {
    return 'Product name must be at least 2 characters';
  }
  return null;
}

/** Validates price input, returns an error message or null if valid */
export function validatePrice(price: string): string | null {
  if (!price || price.trim().length === 0) {
    return 'Price is required';
  }
  const num = Number(price);
  if (Number.isNaN(num)) {
    return 'Price must be a valid number';
  }
  if (num <= 0) {
    return 'Price must be greater than 0';
  }
  return null;
}

/** Validates quantity input, returns an error message or null if valid */
export function validateQuantity(quantity: string): string | null {
  if (!quantity || quantity.trim().length === 0) {
    return 'Quantity is required';
  }
  const num = Number(quantity);
  if (Number.isNaN(num) || !Number.isInteger(num)) {
    return 'Quantity must be a whole number';
  }
  if (num <= 0) {
    return 'Quantity must be at least 1';
  }
  return null;
}

/** Validates discount percentage input, returns an error message or null if valid */
export function validateDiscount(discount: string): string | null {
  if (!discount || discount.trim().length === 0) {
    return null;
  }
  const num = Number(discount);
  if (Number.isNaN(num)) {
    return 'Discount must be a valid number';
  }
  if (num < 0 || num > 100) {
    return 'Discount must be between 0 and 100';
  }
  return null;
}