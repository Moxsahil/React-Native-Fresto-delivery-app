import React, { useState, useRef, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';
import { RESTAURANTS, MENU_ITEMS, GROCERY_ITEMS, FOOD_CATEGORIES } from '../../constants/mockData';
import { Restaurant, MenuItem } from '../../types';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HEADER_IMAGE_HEIGHT = 250;

export default function RestaurantDetailScreen({
  route,
  navigation,
}: {
  route: any;
  navigation: any;
}) {
  const { restaurant } = route.params as { restaurant: Restaurant };
  const { favoriteRestaurants, toggleFavorite } = useStore();
  const [menuSearchQuery, setMenuSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const isFavorite = favoriteRestaurants.includes(restaurant.id);
  const isGroceryStore = restaurant.id === '6';

  // Get menu items for this restaurant type
  const menuItems = useMemo(() => {
    if (isGroceryStore) return GROCERY_ITEMS;
    return MENU_ITEMS;
  }, [isGroceryStore]);

  // Get unique categories from menu items
  const menuCategories = useMemo(() => {
    const cats = Array.from(new Set(menuItems.map((item) => item.category)));
    return cats;
  }, [menuItems]);

  // Filter items by search query
  const filteredItems = useMemo(() => {
    if (!menuSearchQuery.trim()) return menuItems;
    const query = menuSearchQuery.trim().toLowerCase();
    return menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );
  }, [menuItems, menuSearchQuery]);

  // Group items by category
  const groupedItems = useMemo(() => {
    const groups: { [key: string]: MenuItem[] } = {};
    filteredItems.forEach((item) => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredItems]);

  const handleMenuItemPress = (item: MenuItem) => {
    navigation.navigate('ProductCustomization', {
      item,
      restaurant,
    });
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleGroceryNavigate = () => {
    navigation.navigate('ProductGrid', { restaurant });
  };

  // If grocery store, redirect to product grid
  if (isGroceryStore) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />

        {/* Header Image */}
        <View style={styles.headerImageContainer}>
          <Image
            source={{ uri: restaurant.image }}
            style={styles.headerImage}
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.6)']}
            style={styles.headerGradient}
          />
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={handleBackPress}
            >
              <Ionicons name="arrow-back" size={24} color={COLORS.white} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => toggleFavorite(restaurant.id)}
            >
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorite ? COLORS.error : COLORS.white}
              />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
          {/* Search Menu Bar */}
          <View style={styles.menuSearchContainer}>
            <View style={styles.menuSearchBar}>
              <Ionicons name="search" size={18} color={COLORS.grayDark} />
              <TextInput
                style={styles.menuSearchInput}
                placeholder="Search Menu"
                placeholderTextColor={COLORS.grayDark}
                value={menuSearchQuery}
                onChangeText={setMenuSearchQuery}
              />
            </View>
          </View>

          {/* Restaurant Info */}
          <View style={styles.restaurantInfoSection}>
            <View style={styles.nameRow}>
              <Text style={styles.restaurantName}>{restaurant.name}</Text>
              <TouchableOpacity>
                <Ionicons name="information-circle-outline" size={22} color={COLORS.grayDark} />
              </TouchableOpacity>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={16} color={COLORS.rating} />
                <Text style={styles.ratingText}>{restaurant.rating}</Text>
              </View>
              <Text style={styles.separatorDot}>{' | '}</Text>
              <Text style={styles.addressText}>{restaurant.address}</Text>
            </View>

            <Text style={styles.deliveryInfo}>
              {restaurant.deliveryTime} {' \u00B7 '} {restaurant.deliveryFee} Delivery Fee
            </Text>

            {restaurant.freeDeliveryOver && (
              <Text style={styles.freeDeliveryText}>
                $0 Delivery Fee Over ${restaurant.freeDeliveryOver}
              </Text>
            )}

            <TouchableOpacity>
              <Text style={styles.serviceFeesText}>Service fees apply</Text>
            </TouchableOpacity>
          </View>

          {/* Promo Banner */}
          {restaurant.promoText && (
            <View style={styles.promoBanner}>
              <Ionicons name="pricetag" size={16} color={COLORS.primary} />
              <Text style={styles.promoText}>{restaurant.promoText}</Text>
            </View>
          )}

          {/* Navigate to Product Grid */}
          <TouchableOpacity style={styles.groceryButton} onPress={handleGroceryNavigate}>
            <Text style={styles.groceryButtonText}>Browse Products</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
          </TouchableOpacity>

          {/* Category Tabs */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryTabsContainer}
            contentContainerStyle={styles.categoryTabsContent}
          >
            {menuCategories.map((cat, index) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryTab,
                  activeCategory === index && styles.categoryTabActive,
                ]}
                onPress={() => setActiveCategory(index)}
              >
                <Text
                  style={[
                    styles.categoryTabText,
                    activeCategory === index && styles.categoryTabTextActive,
                  ]}
                  numberOfLines={1}
                >
                  {cat.length > 15 ? cat.substring(0, 15) + '...' : cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Allergen Info */}
          <TouchableOpacity style={styles.allergenRow}>
            <View style={styles.allergenLeft}>
              <Ionicons name="information-circle-outline" size={20} color={COLORS.grayDark} />
              <Text style={styles.allergenText}>Allergen information and disclaimers</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.grayDark} />
          </TouchableOpacity>

          {/* Menu Sections */}
          {Object.entries(groupedItems).map(([category, items]) => (
            <View key={category} style={styles.menuSection}>
              <Text style={styles.menuSectionTitle}>{category}</Text>
              {items.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.menuItemRow}
                  onPress={() => handleMenuItemPress(item)}
                >
                  <View style={styles.menuItemInfo}>
                    <Text style={styles.menuItemName}>{item.name}</Text>
                    <Text style={styles.menuItemDescription} numberOfLines={2}>
                      {item.description}
                    </Text>
                    <Text style={styles.menuItemPrice}>
                      ${item.price.toFixed(2)}
                    </Text>
                  </View>
                  {item.image && (
                    <Image
                      source={{ uri: item.image }}
                      style={styles.menuItemImage}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          ))}

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header Image */}
      <View style={styles.headerImageContainer}>
        <Image
          source={{ uri: restaurant.image }}
          style={styles.headerImage}
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.6)']}
          style={styles.headerGradient}
        />
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={handleBackPress}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.white} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => toggleFavorite(restaurant.id)}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={24}
              color={isFavorite ? COLORS.error : COLORS.white}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Menu Bar */}
        <View style={styles.menuSearchContainer}>
          <View style={styles.menuSearchBar}>
            <Ionicons name="search" size={18} color={COLORS.grayDark} />
            <TextInput
              style={styles.menuSearchInput}
              placeholder="Search Menu"
              placeholderTextColor={COLORS.grayDark}
              value={menuSearchQuery}
              onChangeText={setMenuSearchQuery}
            />
          </View>
        </View>

        {/* Restaurant Info */}
        <View style={styles.restaurantInfoSection}>
          <View style={styles.nameRow}>
            <Text style={styles.restaurantName}>{restaurant.name}</Text>
            <TouchableOpacity>
              <Ionicons name="information-circle-outline" size={22} color={COLORS.grayDark} />
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color={COLORS.rating} />
              <Text style={styles.ratingText}>{restaurant.rating}</Text>
            </View>
            <Text style={styles.separatorDot}>{' | '}</Text>
            <Text style={styles.addressText}>{restaurant.address}</Text>
          </View>

          <Text style={styles.deliveryInfo}>
            {restaurant.deliveryTime} {' \u00B7 '} {restaurant.deliveryFee} Delivery Fee
          </Text>

          {restaurant.freeDeliveryOver && (
            <Text style={styles.freeDeliveryText}>
              $0 Delivery Fee Over ${restaurant.freeDeliveryOver}
            </Text>
          )}

          <TouchableOpacity>
            <Text style={styles.serviceFeesText}>Service fees apply</Text>
          </TouchableOpacity>
        </View>

        {/* Promo Banner */}
        {restaurant.promoText && (
          <View style={styles.promoBanner}>
            <Ionicons name="pricetag" size={16} color={COLORS.primary} />
            <Text style={styles.promoText}>{restaurant.promoText}</Text>
          </View>
        )}

        {/* Category Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryTabsContainer}
          contentContainerStyle={styles.categoryTabsContent}
        >
          {menuCategories.map((cat, index) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryTab,
                activeCategory === index && styles.categoryTabActive,
              ]}
              onPress={() => setActiveCategory(index)}
            >
              <Text
                style={[
                  styles.categoryTabText,
                  activeCategory === index && styles.categoryTabTextActive,
                ]}
                numberOfLines={1}
              >
                {cat.length > 15 ? cat.substring(0, 15) + '...' : cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Allergen Info */}
        <TouchableOpacity style={styles.allergenRow}>
          <View style={styles.allergenLeft}>
            <Ionicons name="information-circle-outline" size={20} color={COLORS.grayDark} />
            <Text style={styles.allergenText}>Allergen information and disclaimers</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={COLORS.grayDark} />
        </TouchableOpacity>

        {/* Menu Sections */}
        {Object.entries(groupedItems).map(([category, items]) => (
          <View key={category} style={styles.menuSection}>
            <Text style={styles.menuSectionTitle}>{category}</Text>
            {items.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItemRow}
                onPress={() => handleMenuItemPress(item)}
              >
                <View style={styles.menuItemInfo}>
                  <Text style={styles.menuItemName}>{item.name}</Text>
                  <Text style={styles.menuItemDescription} numberOfLines={2}>
                    {item.description}
                  </Text>
                  <Text style={styles.menuItemPrice}>
                    ${item.price.toFixed(2)}
                  </Text>
                </View>
                {item.image && (
                  <Image
                    source={{ uri: item.image }}
                    style={styles.menuItemImage}
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
        ))}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  headerImageContainer: {
    width: SCREEN_WIDTH,
    height: HEADER_IMAGE_HEIGHT,
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: HEADER_IMAGE_HEIGHT / 2,
  },
  headerActions: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 30,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    flex: 1,
  },
  menuSearchContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  menuSearchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.lg,
    height: 40,
  },
  menuSearchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
  },
  restaurantInfoSection: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  restaurantName: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.black,
    flex: 1,
    marginRight: SPACING.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.black,
  },
  separatorDot: {
    color: COLORS.grayDark,
    fontSize: FONTS.sizes.md,
  },
  addressText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
  },
  deliveryInfo: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    marginTop: SPACING.xs,
  },
  freeDeliveryText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  serviceFeesText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary,
    textDecorationLine: 'underline',
    marginTop: SPACING.xs,
  },
  promoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.discount,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
  },
  promoText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.discountText,
    flex: 1,
  },
  groceryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
  },
  groceryButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  categoryTabsContainer: {
    marginTop: SPACING.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  categoryTabsContent: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.xl,
  },
  categoryTab: {
    paddingBottom: SPACING.md,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  categoryTabActive: {
    borderBottomColor: COLORS.primary,
  },
  categoryTabText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '500',
    color: COLORS.grayDark,
  },
  categoryTabTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  allergenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  allergenLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  allergenText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
  },
  menuSection: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  menuSectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: SPACING.md,
  },
  menuItemRow: {
    flexDirection: 'row',
    paddingVertical: SPACING.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  menuItemInfo: {
    flex: 1,
    marginRight: SPACING.md,
  },
  menuItemName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: SPACING.xs,
  },
  menuItemDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    lineHeight: 18,
    marginBottom: SPACING.sm,
  },
  menuItemPrice: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.black,
  },
  menuItemImage: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS.md,
  },
  bottomSpacer: {
    height: 100,
  },
});
