import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { CartColors } from '@/constants/cart-colors';
import { formatCurrency } from '@/utils/currency';

interface OrderSummaryCardProps {
  subtotal: number;
  discountAmount: number;
  finalAmount: number;
}

export function OrderSummaryCard({ subtotal, discountAmount, finalAmount }: OrderSummaryCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Order Summary</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Subtotal</Text>
        <Text style={styles.value}>{formatCurrency(subtotal)}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Discount</Text>
        <Text style={[styles.value, styles.discountValue]}>− {formatCurrency(discountAmount)}</Text>
      </View>

      {discountAmount > 0 ? <SavingsBanner amount={discountAmount} /> : null}

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.finalLabel}>Final Payable Amount</Text>
        <Text style={styles.finalValue}>{formatCurrency(finalAmount)}</Text>
      </View>
    </View>
  );
}

/** Separated so it gets a fresh pop-in animation each time it mounts (i.e. each time a discount becomes active). */
function SavingsBanner({ amount }: { amount: number }) {
  const scale = useRef(new Animated.Value(0.8)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }),
      Animated.timing(fade, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();
  }, [scale, fade]);

  return (
    <Animated.View style={[styles.savingsBanner, { opacity: fade, transform: [{ scale }] }]}>
      <Text style={styles.savingsText}>You Saved {formatCurrency(amount)}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CartColors.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: CartColors.border,
    gap: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: CartColors.textPrimary,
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
  discountValue: {
    color: CartColors.danger,
  },
  savingsBanner: {
    backgroundColor: CartColors.savingsBackground,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  savingsText: {
    color: CartColors.primaryDark,
    fontWeight: '700',
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: CartColors.border,
    marginVertical: 4,
  },
  finalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: CartColors.textPrimary,
  },
  finalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: CartColors.primaryDark,
  },
});