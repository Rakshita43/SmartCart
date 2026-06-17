import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { CartColors } from '@/constants/cart-colors';
import { useCart } from '@/hooks/use-cart';

import { ProductForm } from '@/components/cart/product-form';
import { QuickAddRow } from '@/components/cart/quick-add-row';
import { CartSummaryCard } from '@/components/cart/cart-summary-card';
import { CartList } from '@/components/cart/cart-list';
import { DiscountCard } from '@/components/cart/discount-card';
import { OrderSummaryCard } from '@/components/cart/order-summary-card';

export default function HomeScreen() {
  const {
    items,
    discount,
    setDiscount,
    addProduct,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    subtotal,
    totalQuantity,
    discountAmount,
    finalAmount,
  } = useCart();

  function handleQuickAdd(name: string, price: number) {
    addProduct(name, price, 1);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>SmartCart</Text>
        <Text style={styles.subtitle}>Manage your cart and track savings in real time</Text>
      </View>

      <ProductForm onAddProduct={addProduct} />

      <QuickAddRow onQuickAdd={handleQuickAdd} />

      <CartSummaryCard
        productCount={items.length}
        totalQuantity={totalQuantity}
        subtotal={subtotal}
      />

      <CartList
        items={items}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeItem}
      />

      <DiscountCard discount={discount} onChangeDiscount={setDiscount} />

      <OrderSummaryCard
        subtotal={subtotal}
        discountAmount={discountAmount}
        finalAmount={finalAmount}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CartColors.background,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 40,
  },
  header: {
    gap: 4,
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: CartColors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: CartColors.textSecondary,
  },
});