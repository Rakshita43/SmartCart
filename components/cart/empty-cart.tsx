import { StyleSheet, Text, View } from 'react-native';
import { CartColors } from '@/constants/cart-colors';

export function EmptyCart() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🛒</Text>
      <Text style={styles.title}>Your cart is currently empty</Text>
      <Text style={styles.subtitle}>Add products to begin shopping.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    gap: 6,
  },
  emoji: {
    fontSize: 36,
    marginBottom: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: CartColors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: CartColors.textSecondary,
    textAlign: 'center',
  },
});