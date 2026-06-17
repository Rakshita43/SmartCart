import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CartColors } from '@/constants/cart-colors';
import { SAMPLE_PRODUCTS } from '@/constants/sample-products';
import { formatCurrency } from '@/utils/currency';

interface QuickAddRowProps {
  onQuickAdd: (name: string, price: number) => void;
}

/**
 * Optional convenience row of sample products for fast demoing.
 * Manual entry via ProductForm is still the primary, required path —
 * this only calls the same addProduct logic with quantity fixed at 1.
 */
export function QuickAddRow({ onQuickAdd }: QuickAddRowProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Quick Add</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {SAMPLE_PRODUCTS.map((product) => (
          <Pressable
            key={product.id}
            style={({ pressed }) => [styles.chip, pressed && styles.chipPressed]}
            onPress={() => onQuickAdd(product.name, product.price)}
          >
            <Text style={styles.chipName} numberOfLines={1}>
              {product.name}
            </Text>
            <Text style={styles.chipPrice}>{formatCurrency(product.price)}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: CartColors.textSecondary,
  },
  row: {
    gap: 10,
    paddingRight: 4,
  },
  chip: {
    backgroundColor: CartColors.card,
    borderWidth: 1,
    borderColor: CartColors.border,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    minWidth: 120,
    gap: 2,
  },
  chipPressed: {
    backgroundColor: CartColors.background,
    borderColor: CartColors.accent,
  },
  chipName: {
    fontSize: 13,
    fontWeight: '600',
    color: CartColors.textPrimary,
  },
  chipPrice: {
    fontSize: 12,
    color: CartColors.accent,
    fontWeight: '700',
  },
});