export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface ValidationErrors {
  name?: string;
  price?: string;
  quantity?: string;
}