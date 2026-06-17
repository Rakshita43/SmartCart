import { StyleSheet, Text, View } from 'react-native';
import { CartColors } from '@/constants/cart-colors';
import { formatCurrency } from '@/utils/currency';

interface CartSummaryCardProps {
  productCount: number;
  totalQuantity: number;
  subtotal: number;
}

export function CartSummaryCard({ productCount, totalQuantity, subtotal }: CartSummaryCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>Products</Text>
        <Text style={styles.value}>{productCount}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Total Quantity</Text>
        <Text style={styles.value}>{totalQuantity}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Subtotal</Text>
        <Text style={styles.valueStrong}>{formatCurrency(subtotal)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CartColors.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: CartColors.border,
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 14,
    color: CartColors.textSecondary,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: CartColors.textPrimary,
  },
  valueStrong: {
    fontSize: 15,
    fontWeight: '700',
    color: CartColors.textPrimary,
  },
});