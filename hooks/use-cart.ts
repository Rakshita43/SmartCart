import { useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { CartItem } from '@/types/cart';
import {
  calculateDiscountAmount,
  calculateFinalAmount,
  calculateSubtotal,
  calculateTotalQuantity,
} from '@/utils/calculations';

const ITEMS_KEY = 'smartcart:items';
const DISCOUNT_KEY = 'smartcart:discount';

let nextId = 1;

/**
 * Centralizes all cart state, persistence, and derived totals.
 * Keeping this logic out of the screen component is what makes
 * the architecture "component-based" rather than one giant file.
 */
export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [discount, setDiscount] = useState('0');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load any previously saved cart when the app starts.
  useEffect(() => {
    async function loadCart() {
      try {
        const [savedItems, savedDiscount] = await Promise.all([
          AsyncStorage.getItem(ITEMS_KEY),
          AsyncStorage.getItem(DISCOUNT_KEY),
        ]);

        if (savedItems) {
          const parsed: CartItem[] = JSON.parse(savedItems);
          setItems(parsed);
          const highestId = parsed.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);
          nextId = highestId + 1;
        }

        if (savedDiscount) {
          setDiscount(savedDiscount);
        }
      } catch (error) {
        console.warn('SmartCart: failed to load saved cart', error);
      } finally {
        setIsLoaded(true);
      }
    }

    loadCart();
  }, []);

  // Persist items whenever they change (after the initial load completes).
  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(items)).catch((error) => {
      console.warn('SmartCart: failed to save cart items', error);
    });
  }, [items, isLoaded]);

  // Persist discount whenever it changes.
  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(DISCOUNT_KEY, discount).catch((error) => {
      console.warn('SmartCart: failed to save discount', error);
    });
  }, [discount, isLoaded]);

  function addProduct(name: string, price: number, quantity: number) {
    const newItem: CartItem = { id: String(nextId++), name, price, quantity };
    setItems((prev) => [...prev, newItem]);
  }

  function increaseQuantity(id: string) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  }

  function decreaseQuantity(id: string) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
      )
    );
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function clearCart() {
    setItems([]);
    setDiscount('0');
  }

  const subtotal = useMemo(() => calculateSubtotal(items), [items]);
  const totalQuantity = useMemo(() => calculateTotalQuantity(items), [items]);
  const discountPercent = Number(discount) || 0;
  const discountAmount = useMemo(
    () => calculateDiscountAmount(subtotal, discountPercent),
    [subtotal, discountPercent]
  );
  const finalAmount = useMemo(
    () => calculateFinalAmount(subtotal, discountAmount),
    [subtotal, discountAmount]
  );

  return {
    items,
    discount,
    setDiscount,
    addProduct,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    subtotal,
    totalQuantity,
    discountAmount,
    finalAmount,
    isLoaded,
  };
}