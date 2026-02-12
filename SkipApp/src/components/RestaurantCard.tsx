import React from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { Restaurant } from '../types';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress?: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  onPress,
  onFavorite,
  isFavorite = false,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {/* Image Area */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: restaurant.image }}
          style={styles.image}
          resizeMode="cover"
          defaultSource={undefined}
        />
        {/* Fallback overlay if image fails */}
        <View style={styles.imageFallback}>
          <Text style={styles.imageFallbackText}>{restaurant.name}</Text>
        </View>
        <Image
          source={{ uri: restaurant.image }}
          style={[styles.image, styles.imageAbsolute]}
          resizeMode="cover"
        />

        {/* Favorite Heart Icon */}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={(e) => {
            e.stopPropagation?.();
            onFavorite?.();
          }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorite ? COLORS.primary : COLORS.white}
          />
        </TouchableOpacity>

        {/* Sponsored Badge */}
        {restaurant.isSponsored && (
          <View style={styles.sponsoredBadge}>
            <Text style={styles.sponsoredText}>Sponsored</Text>
          </View>
        )}
      </View>

      {/* Info Area */}
      <View style={styles.infoContainer}>
        {/* Restaurant Name */}
        <Text style={styles.name} numberOfLines={1}>
          {restaurant.name}
        </Text>

        {/* Delivery Info Row */}
        <View style={styles.infoRow}>
          <Text style={styles.deliveryTime}>{restaurant.deliveryTime}</Text>
          <Text style={styles.dot}> · </Text>
          <Text style={styles.deliveryFee}>{restaurant.deliveryFee} Delivery Fee</Text>
        </View>

        {/* Rating Row */}
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color={COLORS.rating} />
          <Text style={styles.ratingText}>{restaurant.rating.toFixed(1)}</Text>
          <Text style={styles.reviewCount}>({restaurant.reviewCount}+ ratings)</Text>
        </View>

        {/* Promo Badge */}
        {restaurant.promoText && (
          <View style={styles.promoRow}>
            <Ionicons name="pricetag" size={14} color={COLORS.primary} />
            <Text style={styles.promoText}>{restaurant.promoText}</Text>
          </View>
        )}

        {/* Free Delivery Info */}
        {restaurant.freeDeliveryOver && (
          <Text style={styles.freeDeliveryText}>
            $0 Delivery Fee Over ${restaurant.freeDeliveryOver}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 200,
    backgroundColor: COLORS.grayMedium,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageAbsolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  imageFallback: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.grayMedium,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageFallbackText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.grayDark,
    fontWeight: '600',
  },
  favoriteButton: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: BORDER_RADIUS.full,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  sponsoredBadge: {
    position: 'absolute',
    bottom: SPACING.sm,
    left: SPACING.sm,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    zIndex: 10,
  },
  sponsoredText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.xs,
    fontWeight: '500',
  },
  infoContainer: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xs,
  },
  name: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: SPACING.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  deliveryTime: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
  },
  dot: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayDark,
  },
  deliveryFee: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  ratingText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.black,
    marginLeft: SPACING.xs,
  },
  reviewCount: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginLeft: SPACING.xs,
  },
  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  promoText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
  freeDeliveryText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginTop: SPACING.xs,
  },
});

export default RestaurantCard;
