import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { CartColors } from '@/constants/cart-colors';
import { validateProductName, validatePrice, validateQuantity } from '@/utils/validation';

interface ProductFormProps {
  onAddProduct: (name: string, price: number, quantity: number) => void;
}

export function ProductForm({ onAddProduct }: ProductFormProps) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [errors, setErrors] = useState<{ name?: string; price?: string; quantity?: string }>({});

  function handleAdd() {
    const nameError = validateProductName(name);
    const priceError = validatePrice(price);
    const quantityError = validateQuantity(quantity);

    if (nameError || priceError || quantityError) {
      setErrors({
        name: nameError ?? undefined,
        price: priceError ?? undefined,
        quantity: quantityError ?? undefined,
      });
      return;
    }

    setErrors({});
    onAddProduct(name.trim(), Number(price), Number(quantity));
    setName('');
    setPrice('');
    setQuantity('1');
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Add Product</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Product Name</Text>
        <TextInput
          style={[styles.input, errors.name && styles.inputError]}
          placeholder="e.g. Wireless Mouse"
          placeholderTextColor={CartColors.textSecondary}
          value={name}
          onChangeText={setName}
        />
        {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
      </View>

      <View style={styles.row}>
        <View style={[styles.field, styles.flex1]}>
          <Text style={styles.label}>Price (₹)</Text>
          <TextInput
            style={[styles.input, errors.price && styles.inputError]}
            placeholder="0.00"
            placeholderTextColor={CartColors.textSecondary}
            keyboardType="decimal-pad"
            value={price}
            onChangeText={setPrice}
          />
          {errors.price ? <Text style={styles.errorText}>{errors.price}</Text> : null}
        </View>

        <View style={[styles.field, styles.flex1]}>
          <Text style={styles.label}>Quantity</Text>
          <TextInput
            style={[styles.input, errors.quantity && styles.inputError]}
            placeholder="1"
            placeholderTextColor={CartColors.textSecondary}
            keyboardType="number-pad"
            value={quantity}
            onChangeText={setQuantity}
          />
          {errors.quantity ? <Text style={styles.errorText}>{errors.quantity}</Text> : null}
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
        onPress={handleAdd}
      >
        <Text style={styles.addButtonText}>Add to Cart</Text>
      </Pressable>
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
  flex1: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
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
  addButton: {
    backgroundColor: CartColors.accent,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  addButtonPressed: {
    opacity: 0.85,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});