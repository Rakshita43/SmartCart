export interface SampleProduct {
  id: string;
  name: string;
  price: number;
}

/**
 * Pre-defined products for the "Quick Add" row.
 * This is purely an additive convenience — manual entry via
 * ProductForm remains the primary, required way to add products.
 */
export const SAMPLE_PRODUCTS: SampleProduct[] = [
  { id: 'sp1', name: 'Wireless Mouse', price: 799 },
  { id: 'sp2', name: 'Notebook', price: 150 },
  { id: 'sp3', name: 'Bluetooth Speaker', price: 1499 },
  { id: 'sp4', name: 'Coffee Mug', price: 249 },
  { id: 'sp5', name: 'Desk Lamp', price: 899 },
];