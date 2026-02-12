import React, { memo, useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { Restaurant } from '../types';

interface RecommendedCardProps {
  restaurant: Restaurant;
  onPress: (restaurant: Restaurant) => void;
}

const CARD_WIDTH = 155;
const IMAGE_HEIGHT = 115;

const RecommendedCard: React.FC<RecommendedCardProps> = ({ restaurant, onPress }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handlePress = useCallback(() => {
    onPress(restaurant);
  }, [restaurant, onPress]);

  const ratingColor =
    restaurant.rating >= 4.5
      ? '#1B8A2D'
      : restaurant.rating >= 4.0
        ? '#3E8B2F'
        : '#DB7C38';

  const ratingBg =
    restaurant.rating >= 4.5
      ? '#E6F4EA'
      : restaurant.rating >= 4.0
        ? '#EEF6EC'
        : '#FFF3E0';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.85}
    >
      {/* Image */}
      <View style={styles.imageContainer}>
        {!imageLoaded && <View style={styles.imagePlaceholder} />}
        <Image
          source={{ uri: restaurant.image }}
          style={[styles.image, !imageLoaded && styles.imageHidden]}
          resizeMode="cover"
          onLoad={() => setImageLoaded(true)}
        />

        {/* Rating badge */}
        <View style={[styles.ratingBadge, { backgroundColor: ratingBg }]}>
          <Ionicons name="star" size={10} color={ratingColor} />
          <Text style={[styles.ratingText, { color: ratingColor }]}>
            {restaurant.rating.toFixed(1)}
          </Text>
        </View>
      </View>

      {/* Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={1}>
          {restaurant.name}
        </Text>
        <View style={styles.deliveryRow}>
          <Ionicons name="time-outline" size={12} color={COLORS.grayDark} />
          <Text style={styles.deliveryText}>{restaurant.deliveryTime}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    marginRight: SPACING.md,
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(0,0,0,0.12)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  imageContainer: {
    width: '100%',
    height: IMAGE_HEIGHT,
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderTopRightRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.gray,
  },
  imagePlaceholder: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.grayMedium,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageHidden: {
    opacity: 0,
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 3,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
  },
  infoContainer: {
    paddingHorizontal: SPACING.sm + 2,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  name: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 3,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  deliveryText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayDark,
    fontWeight: '400',
  },
});

export default memo(RecommendedCard);
