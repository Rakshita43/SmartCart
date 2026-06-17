import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { CartColors } from '@/constants/cart-colors';
import { validateDiscount } from '@/utils/validation';

interface DiscountCardProps {
  discount: string;
  onChangeDiscount: (value: string) => void;
}

export function DiscountCard({ discount, onChangeDiscount }: DiscountCardProps) {
  const [error, setError] = useState<string | null>(null);

  function handleChange(value: string) {
    onChangeDiscount(value);
    setError(validateDiscount(value));
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Discount</Text>
      <View style={styles.field}>
        <Text style={styles.label}>Discount Percentage (%)</Text>
        <TextInput
          style={[styles.input, error && styles.inputError]}
          placeholder="0"
          placeholderTextColor={CartColors.textSecondary}
          keyboardType="decimal-pad"
          value={discount}
          onChangeText={handleChange}
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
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
    gap: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: CartColors.textPrimary,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: CartColors.textSecondary,
  },
  input: {
    borderWidth: 1,
    borderColor: CartColors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: CartColors.textPrimary,
    backgroundColor: CartColors.background,
  },
  inputError: {
    borderColor: CartColors.danger,
  },
  errorText: {
    fontSize: 12,
    color: CartColors.danger,
  },
});