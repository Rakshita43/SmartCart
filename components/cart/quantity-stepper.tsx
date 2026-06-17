import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CartColors } from '@/constants/cart-colors';

interface QuantityStepperProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export function QuantityStepper({ quantity, onIncrease, onDecrease }: QuantityStepperProps) {
  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={onDecrease}
        accessibilityLabel="Decrease quantity"
      >
        <Text style={styles.buttonText}>−</Text>
      </Pressable>

      <Text style={styles.quantityText}>{quantity}</Text>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={onIncrease}
        accessibilityLabel="Increase quantity"
      >
        <Text style={styles.buttonText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  button: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: CartColors.background,
    borderWidth: 1,
    borderColor: CartColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: CartColors.border,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: CartColors.textPrimary,
  },
  quantityText: {
    fontSize: 15,
    fontWeight: '600',
    color: CartColors.textPrimary,
    minWidth: 20,
    textAlign: 'center',
  },
});