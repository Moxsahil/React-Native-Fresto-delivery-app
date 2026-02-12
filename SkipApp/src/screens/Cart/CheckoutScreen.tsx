import React, { useState } from 'react';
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

const TIP_OPTIONS = [2.25, 3.25, 4.25];
const POINT_OPTIONS = [2.5, 5, 10, 15];

const CheckoutScreen = ({ navigation }: { navigation: any }) => {
  const cartItems = useStore((state) => state.cartItems);
  const getCartTotal = useStore((state) => state.getCartTotal);
  const currentAddress = useStore((state) => state.currentAddress);
  const placeOrder = useStore((state) => state.placeOrder);

  const [selectedTip, setSelectedTip] = useState<number>(2.25);
  const [customTip, setCustomTip] = useState<string>('');
  const [isCustomTip, setIsCustomTip] = useState<boolean>(false);
  const [selectedPoints, setSelectedPoints] = useState<number>(0);
  const [orderExpanded, setOrderExpanded] = useState<boolean>(false);

  const subtotal = getCartTotal();
  const deliveryFee = 2.09;
  const courierTip = isCustomTip ? parseFloat(customTip) || 0 : selectedTip;
  const taxesAndFees = parseFloat((subtotal * 0.13).toFixed(2));
  const discount = 5.0;
  const total = parseFloat(
    (subtotal + deliveryFee + courierTip + taxesAndFees - discount).toFixed(2)
  );
  const originalTotal = parseFloat(
    (subtotal + deliveryFee + courierTip + taxesAndFees).toFixed(2)
  );

  const restaurantName =
    cartItems.length > 0 ? cartItems[0].restaurantName : 'Restaurant';

  const handlePlaceOrder = () => {
    placeOrder(courierTip, 'BOOST2');
    navigation.navigate('OrderTracking');
  };

  const handleSelectTip = (tip: number) => {
    setSelectedTip(tip);
    setIsCustomTip(false);
  };

  const handleCustomTip = () => {
    setIsCustomTip(true);
    setCustomTip(selectedTip.toFixed(2));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Map Preview Placeholder */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map-outline" size={48} color={COLORS.grayDark} />
            <View style={styles.mapMarkers}>
              <View style={styles.restaurantMarker}>
                <Ionicons name="restaurant" size={16} color={COLORS.white} />
              </View>
              <View style={styles.mapDottedLine} />
              <View style={styles.deliveryMarker}>
                <Ionicons name="location" size={16} color={COLORS.white} />
              </View>
            </View>
          </View>
          {/* Restaurant Name Overlay */}
          <View style={styles.mapOverlay}>
            <View style={styles.mapOverlayIcon}>
              <Ionicons name="storefront" size={16} color={COLORS.primary} />
            </View>
            <View style={styles.mapOverlayTextContainer}>
              <Text style={styles.mapOverlayName} numberOfLines={1}>
                {restaurantName}
              </Text>
              <Text style={styles.mapOverlayTime}>19 - 29 mins</Text>
            </View>
          </View>
        </View>

        {/* Your Delivery Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Delivery</Text>
            <TouchableOpacity>
              <Text style={styles.editLink}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.deliveryRow}>
            <Ionicons name="time-outline" size={20} color={COLORS.black} />
            <Text style={styles.deliveryText}>ASAP (19 - 29 mins)</Text>
          </View>

          <View style={styles.deliveryRow}>
            <Ionicons name="location-outline" size={20} color={COLORS.black} />
            <Text style={styles.deliveryText} numberOfLines={2}>
              {currentAddress.street}, {currentAddress.aptUnit ? `Unit ${currentAddress.aptUnit}, ` : ''}
              {currentAddress.city}, {currentAddress.province} {currentAddress.postalCode}
            </Text>
          </View>

          <View style={styles.deliveryRow}>
            <Ionicons name="hand-left-outline" size={20} color={COLORS.black} />
            <Text style={styles.deliveryText}>Meet at front door</Text>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={COLORS.grayDark}
              style={styles.chevron}
            />
          </View>
        </View>

        {/* Tip Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tip your courier</Text>
          <Text style={styles.tipDescription}>
            We never take a cut. 100% of your tip goes to your courier.
          </Text>
          <View style={styles.tipRow}>
            {TIP_OPTIONS.map((tip) => (
              <TouchableOpacity
                key={tip}
                style={[
                  styles.tipButton,
                  !isCustomTip && selectedTip === tip && styles.tipButtonSelected,
                ]}
                onPress={() => handleSelectTip(tip)}
              >
                <Text
                  style={[
                    styles.tipButtonText,
                    !isCustomTip && selectedTip === tip && styles.tipButtonTextSelected,
                  ]}
                >
                  ${tip.toFixed(2)}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[
                styles.tipButton,
                isCustomTip && styles.tipButtonSelected,
              ]}
              onPress={handleCustomTip}
            >
              <Text
                style={[
                  styles.tipButtonText,
                  isCustomTip && styles.tipButtonTextSelected,
                ]}
              >
                ${isCustomTip ? customTip : courierTip.toFixed(2)}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Points Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Use your Points</Text>
            <Text style={styles.pointsBalance}>0 pts</Text>
          </View>
          <View style={styles.pointsRow}>
            {POINT_OPTIONS.map((points) => (
              <TouchableOpacity
                key={points}
                style={[
                  styles.pointButton,
                  selectedPoints === points && styles.pointButtonSelected,
                ]}
                onPress={() =>
                  setSelectedPoints(selectedPoints === points ? 0 : points)
                }
              >
                <Text
                  style={[
                    styles.pointButtonText,
                    selectedPoints === points && styles.pointButtonTextSelected,
                  ]}
                >
                  ${points.toFixed(2)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Discount Banner */}
        <View style={styles.discountBanner}>
          <Ionicons name="cash-outline" size={20} color={COLORS.discountText} />
          <Text style={styles.discountBannerText}>You're saving $5.00</Text>
        </View>

        {/* Skip+ Row */}
        <View style={styles.skipPlusRow}>
          <Text style={styles.skipPlusText}>Save more with Skip+.</Text>
          <TouchableOpacity>
            <Text style={styles.joinNowLink}>Join now</Text>
          </TouchableOpacity>
        </View>

        {/* View Your Order */}
        <TouchableOpacity
          style={styles.viewOrderRow}
          onPress={() => setOrderExpanded(!orderExpanded)}
        >
          <Text style={styles.viewOrderText}>View Your Order</Text>
          <Ionicons
            name={orderExpanded ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={COLORS.black}
          />
        </TouchableOpacity>

        {orderExpanded && (
          <View style={styles.orderItemsContainer}>
            {cartItems.map((item) => (
              <View key={item.id} style={styles.orderItem}>
                <View style={styles.orderItemLeft}>
                  <Text style={styles.orderItemQuantity}>{item.quantity}x</Text>
                  <Text style={styles.orderItemName} numberOfLines={1}>
                    {item.menuItem.name}
                  </Text>
                </View>
                <Text style={styles.orderItemPrice}>
                  ${(item.totalPrice * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Price Breakdown */}
        <View style={styles.priceBreakdown}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Order Subtotal</Text>
            <Text style={styles.priceValue}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Delivery Fee</Text>
            <Text style={styles.priceValue}>${deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Courier Tip</Text>
            <Text style={styles.priceValue}>${courierTip.toFixed(2)}</Text>
          </View>
          <View style={styles.priceRow}>
            <View style={styles.taxesLabel}>
              <Text style={styles.priceLabel}>Taxes & Fees</Text>
              <Ionicons
                name="information-circle-outline"
                size={16}
                color={COLORS.grayDark}
                style={{ marginLeft: SPACING.xs }}
              />
            </View>
            <Text style={styles.priceValue}>${taxesAndFees.toFixed(2)}</Text>
          </View>
          <View style={styles.priceRow}>
            <View style={styles.promoLeft}>
              <Ionicons
                name="pricetag"
                size={16}
                color={COLORS.discountText}
              />
              <Text style={styles.promoLabel}>Promo code</Text>
            </View>
            <Text style={styles.promoValue}>-${discount.toFixed(2)}</Text>
          </View>

          {/* Total */}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <View style={styles.totalRight}>
              {discount > 0 && (
                <Text style={styles.originalPrice}>
                  ${originalTotal.toFixed(2)}
                </Text>
              )}
              <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <TouchableOpacity style={styles.paymentRow}>
          <View style={styles.paymentLeft}>
            <Ionicons name="card-outline" size={22} color={COLORS.black} />
            <Text style={styles.paymentText}>Visa ****1787</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={COLORS.grayDark}
          />
        </TouchableOpacity>
      </ScrollView>

      {/* Place Order Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.placeOrderButton}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.placeOrderButtonText}>Place Order</Text>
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

  // Map
  mapContainer: {
    position: 'relative',
  },
  mapPlaceholder: {
    height: 180,
    backgroundColor: COLORS.gray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapMarkers: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    bottom: 40,
    left: 60,
    right: 60,
  },
  restaurantMarker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapDottedLine: {
    flex: 1,
    height: 2,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: COLORS.grayDark,
    marginHorizontal: SPACING.sm,
  },
  deliveryMarker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapOverlay: {
    position: 'absolute',
    bottom: SPACING.md,
    left: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mapOverlayIcon: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.discount,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  mapOverlayTextContainer: {
    flexShrink: 1,
  },
  mapOverlayName: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    color: COLORS.black,
  },
  mapOverlayTime: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.grayText,
    marginTop: 1,
  },

  // Section
  section: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.black,
  },
  editLink: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary,
    fontWeight: '600',
  },

  // Delivery
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  deliveryText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    marginLeft: SPACING.md,
    flex: 1,
  },
  chevron: {
    marginLeft: SPACING.sm,
  },

  // Tip
  tipDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
  },
  tipRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tipButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    marginHorizontal: SPACING.xs,
    borderRadius: BORDER_RADIUS.xxl,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  tipButtonSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tipButtonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.black,
  },
  tipButtonTextSelected: {
    color: COLORS.white,
  },

  // Points
  pointsBalance: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    fontWeight: '500',
  },
  pointsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pointButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    marginHorizontal: SPACING.xs,
    borderRadius: BORDER_RADIUS.xxl,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  pointButtonSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  pointButtonText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.black,
  },
  pointButtonTextSelected: {
    color: COLORS.white,
  },

  // Discount Banner
  discountBanner: {
    backgroundColor: COLORS.discount,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  discountBannerText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    color: COLORS.discountText,
    marginLeft: SPACING.md,
  },

  // Skip+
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

  // View Order
  viewOrderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  viewOrderText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.black,
  },
  orderItemsContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  orderItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.md,
  },
  orderItemQuantity: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.primary,
    marginRight: SPACING.sm,
  },
  orderItemName: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    flex: 1,
  },
  orderItemPrice: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.black,
  },

  // Price Breakdown
  priceBreakdown: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
  },
  priceLabel: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
  },
  priceValue: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    fontWeight: '500',
  },
  taxesLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoLabel: {
    fontSize: FONTS.sizes.md,
    color: COLORS.discountText,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
  promoValue: {
    fontSize: FONTS.sizes.md,
    color: COLORS.discountText,
    fontWeight: '700',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.md,
    marginTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalLabel: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
  },
  totalRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  originalPrice: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayDark,
    textDecorationLine: 'line-through',
    marginRight: SPACING.sm,
  },
  totalValue: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
  },

  // Payment
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    fontWeight: '500',
    marginLeft: SPACING.md,
  },

  // Bottom
  bottomContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  placeOrderButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeOrderButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default CheckoutScreen;
