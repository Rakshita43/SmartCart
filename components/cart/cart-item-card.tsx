import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { CartItem } from '@/types/cart';
import { CartColors } from '@/constants/cart-colors';
import { formatCurrency } from '@/utils/currency';
import { calculateItemTotal } from '@/utils/calculations';
import { QuantityStepper } from './quantity-stepper';

interface CartItemCardProps {
  item: CartItem;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
}

export function CartItemCard({ item, onIncrease, onDecrease, onRemove }: CartItemCardProps) {
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  // Entrance animation when the item first mounts (i.e. when it's added).
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 220, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 6, useNativeDriver: true }),
    ]).start();
  }, [fade, scale]);

  // Fade out before actually removing the item, instead of an abrupt jump.
  function handleRemove() {
    Animated.timing(fade, { toValue: 0, duration: 160, useNativeDriver: true }).start(() => {
      onRemove(item.id);
    });
  }

  return (
    <Animated.View style={[styles.card, { opacity: fade, transform: [{ scale }] }]}>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.price}>{formatCurrency(item.price)} each</Text>
      </View>

      <View style={styles.controls}>
        <QuantityStepper
          quantity={item.quantity}
          onIncrease={() => onIncrease(item.id)}
          onDecrease={() => onDecrease(item.id)}
        />
        <Text style={styles.itemTotal}>{formatCurrency(calculateItemTotal(item))}</Text>
      </View>

      <Pressable
        onPress={handleRemove}
        style={styles.removeButton}
        accessibilityLabel={`Remove ${item.name}`}
      >
        <Text style={styles.removeText}>Remove</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CartColors.card,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: CartColors.border,
    gap: 10,
  },
  info: {
    gap: 2,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: CartColors.textPrimary,
  },
  price: {
    fontSize: 13,
    color: CartColors.textSecondary,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemTotal: {
    fontSize: 15,
    fontWeight: '700',
    color: CartColors.textPrimary,
  },
  removeButton: {
    alignSelf: 'flex-end',
  },
  removeText: {
    fontSize: 13,
    fontWeight: '600',
    color: CartColors.danger,
  },
});