import { StyleSheet, View } from 'react-native';
import { CartItem } from '@/types/cart';
import { CartItemCard } from './cart-item-card';
import { EmptyCart } from './empty-cart';

interface CartListProps {
  items: CartItem[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
}

export function CartList({ items, onIncrease, onDecrease, onRemove }: CartListProps) {
  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <View style={styles.list}>
      {items.map((item) => (
        <CartItemCard
          key={item.id}
          item={item}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          onRemove={onRemove}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 10,
  },
});