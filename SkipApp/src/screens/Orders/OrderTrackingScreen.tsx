import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';

const OrderTrackingScreen = ({ navigation }: { navigation: any }) => {
  const { activeOrder } = useStore();

  const orderTime = activeOrder?.placedAt || '12:30 pm';
  const estimatedTime = activeOrder?.estimatedTime || '27 - 37 minutes';
  const deliveryAddress = activeOrder?.deliveryAddress || '380 University Avenue';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={26} color={COLORS.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Tracker</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="receipt-outline" size={22} color={COLORS.black} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="help-circle-outline" size={22} color={COLORS.black} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Timeline Card */}
      <View style={styles.timelineCard}>
        <View style={styles.timelineRow}>
          <View style={styles.timelineLeft}>
            <Text style={styles.timelineTime}>{orderTime}</Text>
            <Text style={styles.timelineText}>Your order was placed.</Text>
          </View>
          <TouchableOpacity style={styles.timelineChevron}>
            <Ionicons name="chevron-forward" size={20} color={COLORS.grayDark} />
          </TouchableOpacity>
        </View>
        <View style={styles.dotIndicator}>
          <View style={styles.dotActive} />
          <View style={styles.dotInactive} />
          <View style={styles.dotInactive} />
          <View style={styles.dotInactive} />
        </View>
      </View>

      {/* Map Area */}
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map-outline" size={48} color={COLORS.grayDark} />
          <Text style={styles.mapPlaceholderText}>Map View</Text>

          {/* Restaurant Marker */}
          <View style={styles.restaurantMarker}>
            <View style={styles.restaurantMarkerCircle}>
              <Ionicons name="bag-handle" size={18} color={COLORS.white} />
            </View>
            <Text style={styles.markerLabel}>Restaurant</Text>
          </View>

          {/* Delivery Marker */}
          <View style={styles.deliveryMarker}>
            <Ionicons name="location" size={32} color={COLORS.primary} />
            <Text style={styles.markerLabel}>Delivery</Text>
          </View>
        </View>

        {/* Info Card Overlay */}
        <View style={styles.infoCardOverlay}>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardTime}>{estimatedTime}</Text>
            <Text style={styles.infoCardAddress}>{deliveryAddress}</Text>
          </View>
        </View>
      </View>

      {/* Bottom Promo Bar */}
      <View style={styles.promoBar}>
        <View style={styles.promoLeft}>
          <View style={styles.promoBagIcon}>
            <Ionicons name="bag-handle" size={20} color={COLORS.primary} />
          </View>
          <Text style={styles.promoText}>
            <Text style={styles.promoTextBold}>Get $3 off!</Text>
            {' '}Share your order with a friend
          </Text>
        </View>
        <TouchableOpacity style={styles.promoShareButton}>
          <Ionicons name="share-outline" size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerButton: {
    padding: SPACING.xs,
  },
  headerTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.black,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  timelineCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timelineLeft: {
    flex: 1,
  },
  timelineTime: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayDark,
    marginBottom: SPACING.xs,
  },
  timelineText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.black,
  },
  timelineChevron: {
    padding: SPACING.xs,
  },
  dotIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
    gap: SPACING.sm,
  },
  dotActive: {
    width: 8,
    height: 8,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.primary,
  },
  dotInactive: {
    width: 8,
    height: 8,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.grayMedium,
  },
  mapContainer: {
    flex: 1,
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: COLORS.grayMedium,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.lg,
  },
  mapPlaceholderText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.grayDark,
    marginTop: SPACING.sm,
    fontWeight: '500',
  },
  restaurantMarker: {
    position: 'absolute',
    top: '30%',
    left: '30%',
    alignItems: 'center',
  },
  restaurantMarkerCircle: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  deliveryMarker: {
    position: 'absolute',
    bottom: '35%',
    right: '25%',
    alignItems: 'center',
  },
  markerLabel: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
    color: COLORS.secondary,
    marginTop: SPACING.xs,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.sm,
    overflow: 'hidden',
  },
  infoCardOverlay: {
    position: 'absolute',
    bottom: SPACING.lg,
    right: SPACING.lg,
  },
  infoCard: {
    backgroundColor: COLORS.secondary,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderWidth: 2,
    borderColor: COLORS.primary,
    minWidth: 160,
  },
  infoCardTime: {
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  infoCardAddress: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayMedium,
  },
  promoBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    borderRadius: BORDER_RADIUS.xl,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  promoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  promoBagIcon: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.discount,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  promoText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    flex: 1,
  },
  promoTextBold: {
    fontWeight: '700',
    color: COLORS.black,
  },
  promoShareButton: {
    padding: SPACING.sm,
  },
});

export default OrderTrackingScreen;
