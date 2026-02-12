import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';

const CartScreen = ({ navigation }: { navigation: any }) => {
  const cartItems = useStore((state) => state.cartItems);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const getCartTotal = useStore((state) => state.getCartTotal);

  const subtotal = getCartTotal();
  const discount = 5.0;
  const freeDeliveryThreshold = 35;
  const amountAwayFromFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
  const deliveryProgress = Math.min(1, subtotal / freeDeliveryThreshold);
  const restaurantName =
    cartItems.length > 0
      ? cartItems[0].restaurantName
      : 'Skip Express Lane (Richmond St. E)';

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.black} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Your Order</Text>
          <View style={styles.headerRight} />
        </View>
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={80} color={COLORS.grayDark} />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add items from a restaurant to start your order.
          </Text>
          <TouchableOpacity
            style={styles.browseButton}
            onPress={() => navigation.navigate('MainTabs')}
          >
            <Text style={styles.browseButtonText}>Browse Restaurants</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Order</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Discount Banner */}
        <View style={styles.discountBanner}>
          <View style={styles.discountLeft}>
            <Ionicons name="cash-outline" size={22} color={COLORS.discountText} />
            <View style={styles.discountTextContainer}>
              <Text style={styles.discountTitle}>You're saving $5.00</Text>
              <Text style={styles.discountSubtitle}>1 Discount applied.</Text>
            </View>
          </View>
        </View>

        {/* Free Delivery Progress */}
        <View style={styles.deliveryProgressContainer}>
          <Text style={styles.deliveryProgressText}>
            {amountAwayFromFreeDelivery > 0 ? (
              <>
                <Text style={styles.deliveryProgressBold}>
                  ${amountAwayFromFreeDelivery.toFixed(2)} away
                </Text>{' '}
                from $0 Delivery Fee.
              </>
            ) : (
              <Text style={styles.deliveryProgressBold}>
                You've unlocked $0 Delivery Fee!
              </Text>
            )}
          </Text>
          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${deliveryProgress * 100}%` },
              ]}
            />
          </View>
        </View>

        {/* Skip+ Upsell */}
        <View style={styles.skipPlusRow}>
          <Text style={styles.skipPlusText}>Save more with Skip+.</Text>
          <TouchableOpacity>
            <Text style={styles.joinNowLink}>Join now</Text>
          </TouchableOpacity>
        </View>

        {/* Restaurant Name Section */}
        <View style={styles.restaurantSection}>
          <View style={styles.restaurantLeft}>
            <Ionicons
              name="storefront-outline"
              size={20}
              color={COLORS.black}
            />
            <Text style={styles.restaurantName} numberOfLines={1}>
              {restaurantName}
            </Text>
          </View>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.addItemsLink}>Add Items</Text>
          </TouchableOpacity>
        </View>

        {/* Cart Items */}
        <View style={styles.cartItemsContainer}>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <View style={styles.cartItemHeader}>
                <View style={styles.cartItemLeft}>
                  <Text style={styles.cartItemQuantity}>{item.quantity}x</Text>
                  <Text style={styles.cartItemName} numberOfLines={1}>
                    {item.menuItem.name}
                  </Text>
                </View>
                <View style={styles.cartItemRight}>
                  <Text style={styles.cartItemPrice}>
                    ${(item.totalPrice * item.quantity).toFixed(2)}
                  </Text>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeFromCart(item.id)}
                  >
                    <Ionicons
                      name="close-circle"
                      size={22}
                      color={COLORS.grayDark}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              {item.customizations && item.customizations.length > 0 && (
                <View style={styles.customizationsContainer}>
                  {item.customizations.map((custom, index) => (
                    <Text key={index} style={styles.customizationText}>
                      {'\u2022'} {custom.selected.join(', ')}
                    </Text>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.orderSummary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Order Subtotal</Text>
            <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
          </View>

          {/* Promo Code */}
          <View style={styles.promoRow}>
            <View style={styles.promoLeft}>
              <View style={styles.promoTag}>
                <Ionicons
                  name="pricetag"
                  size={14}
                  color={COLORS.discountText}
                />
                <Text style={styles.promoTagText}>BOOST2</Text>
              </View>
            </View>
            <Text style={styles.promoDiscount}>-${discount.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Checkout Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={() => navigation.navigate('Checkout')}
        >
          <Text style={styles.checkoutButtonText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },

  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxxl,
  },
  emptyTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.black,
    marginTop: SPACING.lg,
  },
  emptySubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    textAlign: 'center',
    marginTop: SPACING.sm,
    lineHeight: 20,
  },
  browseButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xxxl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    marginTop: SPACING.xxl,
  },
  browseButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },

  // Discount Banner
  discountBanner: {
    backgroundColor: COLORS.discount,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  discountLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  discountTextContainer: {
    marginLeft: SPACING.md,
  },
  discountTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    color: COLORS.discountText,
  },
  discountSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.discountText,
    marginTop: 2,
  },

  // Delivery Progress
  deliveryProgressContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  deliveryProgressText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    marginBottom: SPACING.sm,
  },
  deliveryProgressBold: {
    fontWeight: '700',
    color: COLORS.black,
  },
  progressBarBackground: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
  },

  // Skip+ Row
  skipPlusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  skipPlusText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    fontWeight: '500',
  },
  joinNowLink: {
    fontSize: FONTS.sizes.md,
    color: COLORS.secondary,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },

  // Restaurant Section
  restaurantSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  restaurantLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.md,
  },
  restaurantName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.black,
    marginLeft: SPACING.sm,
    flex: 1,
  },
  addItemsLink: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary,
    fontWeight: '700',
  },

  // Cart Items
  cartItemsContainer: {
    paddingHorizontal: SPACING.lg,
  },
  cartItem: {
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  cartItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cartItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.sm,
  },
  cartItemQuantity: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.primary,
    marginRight: SPACING.sm,
    minWidth: 24,
  },
  cartItemName: {
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    color: COLORS.black,
    flex: 1,
  },
  cartItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartItemPrice: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.black,
    marginRight: SPACING.sm,
  },
  removeButton: {
    padding: SPACING.xs,
  },
  customizationsContainer: {
    marginTop: SPACING.xs,
    marginLeft: SPACING.xxxl,
  },
  customizationText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    lineHeight: 18,
  },

  // Order Summary
  orderSummary: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  summaryLabel: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    fontWeight: '600',
  },
  promoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  promoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.discount,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  promoTagText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    color: COLORS.discountText,
    marginLeft: SPACING.xs,
  },
  promoDiscount: {
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    color: COLORS.discountText,
  },

  // Bottom Checkout
  bottomContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  checkoutButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default CartScreen;
