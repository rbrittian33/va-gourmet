import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { CarbCounter } from '../../components/shared/CarbCounter';
import { CarbBadge } from '../../components/shared/CarbBadge';
import { EmptyState } from '../../components/shared/EmptyState';
import { useCart } from '../../contexts/CartContext';
import { VAColors } from '../../constants/colors';
import { VASpacing, VABorderRadius } from '../../constants/spacing';
import { VATypography } from '../../constants/typography';

interface CartScreenProps {
  navigation: any;
}

export const CartScreen: React.FC<CartScreenProps> = ({ navigation }) => {
  const { cartItems, totalCarbs, removeFromCart, updateQuantity, clearCart, itemCount } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart before checking out.');
      return;
    }

    Alert.alert(
      'Order Placed',
      `Your order with ${itemCount} items (${totalCarbs.toFixed(1)} carbs) has been placed!`,
      [
        {
          text: 'View Orders',
          onPress: () => {
            clearCart();
            navigation.navigate('Orders');
          },
        },
        {
          text: 'OK',
          onPress: () => clearCart(),
        },
      ]
    );
  };

  const handleClearCart = () => {
    Alert.alert('Clear Cart', 'Are you sure you want to clear all items from your cart?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearCart },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={28} color={VAColors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Order</Text>
        {cartItems.length > 0 && (
          <TouchableOpacity onPress={handleClearCart}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
        {cartItems.length === 0 && <View style={{ width: 50 }} />}
      </View>

      {/* Carb Counter */}
      {cartItems.length > 0 && <CarbCounter totalCarbs={totalCarbs} showDetails />}

      {/* Cart Items */}
      <FlatList
        data={cartItems}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <View style={styles.cartItem}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemName}>{item.menuItem.name}</Text>
              <CarbBadge carbServings={item.totalCarbs} size="small" />
            </View>

            {item.selectedOptions.length > 0 && (
              <Text style={styles.options}>• {item.selectedOptions.join(', ')}</Text>
            )}

            {item.notes && <Text style={styles.notes}>Note: {item.notes}</Text>}

            <View style={styles.itemFooter}>
              <View style={styles.quantityControls}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(index, item.quantity - 1)}
                >
                  <Icon name="minus" size={20} color={VAColors.primary} />
                </TouchableOpacity>

                <Text style={styles.quantity}>{item.quantity}</Text>

                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(index, item.quantity + 1)}
                >
                  <Icon name="plus" size={20} color={VAColors.primary} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={() => removeFromCart(index)}>
                <Icon name="delete-outline" size={24} color={VAColors.danger} />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="cart-off"
            title="Your cart is empty"
            message="Add items from the menu to get started"
            actionLabel="Browse Menu"
            onAction={() => navigation.goBack()}
          />
        }
      />

      {/* Checkout Button */}
      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.summary}>
            <Text style={styles.summaryLabel}>Total Items:</Text>
            <Text style={styles.summaryValue}>{itemCount}</Text>
          </View>
          <View style={styles.summary}>
            <Text style={styles.summaryLabel}>Total Carbs:</Text>
            <Text style={styles.summaryValue}>{totalCarbs.toFixed(1)}</Text>
          </View>

          <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
            <Text style={styles.checkoutButtonText}>Place Order</Text>
            <Icon name="check-circle" size={24} color={VAColors.textWhite} />
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: VAColors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: VASpacing.md,
    backgroundColor: VAColors.surface,
    borderBottomWidth: 1,
    borderBottomColor: VAColors.divider,
  },
  headerTitle: {
    fontSize: VATypography.h3,
    fontWeight: VATypography.bold,
    color: VAColors.textPrimary,
  },
  clearText: {
    fontSize: VATypography.body,
    color: VAColors.danger,
    fontWeight: VATypography.semibold,
  },
  list: {
    paddingVertical: VASpacing.md,
  },
  cartItem: {
    backgroundColor: VAColors.surface,
    borderRadius: VABorderRadius.large,
    padding: VASpacing.md,
    marginHorizontal: VASpacing.md,
    marginBottom: VASpacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: VASpacing.xs,
  },
  itemName: {
    fontSize: VATypography.body,
    fontWeight: VATypography.semibold,
    color: VAColors.textPrimary,
    flex: 1,
  },
  options: {
    fontSize: VATypography.caption,
    color: VAColors.textSecondary,
    marginBottom: VASpacing.xs,
  },
  notes: {
    fontSize: VATypography.caption,
    color: VAColors.textSecondary,
    fontStyle: 'italic',
    marginBottom: VASpacing.xs,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: VASpacing.sm,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: VASpacing.md,
  },
  quantityButton: {
    width: 36,
    height: 36,
    borderRadius: VABorderRadius.medium,
    backgroundColor: VAColors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    fontSize: VATypography.h4,
    fontWeight: VATypography.semibold,
    color: VAColors.textPrimary,
    minWidth: 30,
    textAlign: 'center',
  },
  footer: {
    padding: VASpacing.md,
    backgroundColor: VAColors.surface,
    borderTopWidth: 1,
    borderTopColor: VAColors.divider,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: VASpacing.sm,
  },
  summaryLabel: {
    fontSize: VATypography.body,
    color: VAColors.textSecondary,
  },
  summaryValue: {
    fontSize: VATypography.body,
    fontWeight: VATypography.bold,
    color: VAColors.textPrimary,
  },
  checkoutButton: {
    flexDirection: 'row',
    backgroundColor: VAColors.success,
    borderRadius: VABorderRadius.large,
    padding: VASpacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: VASpacing.md,
    gap: VASpacing.sm,
  },
  checkoutButtonText: {
    fontSize: VATypography.button,
    fontWeight: VATypography.bold,
    color: VAColors.textWhite,
  },
});
