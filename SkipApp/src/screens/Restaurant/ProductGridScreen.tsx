import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';
import { RESTAURANTS, MENU_ITEMS, GROCERY_ITEMS, FOOD_CATEGORIES } from '../../constants/mockData';
import { Restaurant, MenuItem } from '../../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_PADDING = SPACING.lg;
const GRID_GAP = SPACING.md;
const ITEM_WIDTH = (SCREEN_WIDTH - GRID_PADDING * 2 - GRID_GAP) / 2;

// Grocery category tabs for the store
const GROCERY_CATEGORIES = [
  'All',
  'Ice Cream and Frozen Dessert',
  'Canadian Top Picks',
  'Snacks',
];

// Short display names for tabs
const GROCERY_CATEGORY_LABELS: { [key: string]: string } = {
  'All': 'All',
  'Ice Cream and Frozen Dessert': 'Ice Cream...',
  'Canadian Top Picks': 'Canadian T...',
  'Snacks': 'Snacks',
};

// Items with sale prices for display
const SALE_ITEMS: { [key: string]: number } = {
  g1: 2.79,
  g2: 2.49,
};

// Items with Canadian flag
const CANADIAN_ITEMS = ['g1', 'g2', 'g4', 'g5'];

export default function ProductGridScreen({
  route,
  navigation,
}: {
  route: any;
  navigation: any;
}) {
  const { restaurant } = route.params as { restaurant: Restaurant };
  const { addToCart, cartItems } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(0);

  const selectedCategory = GROCERY_CATEGORIES[activeCategory];

  const filteredItems = useMemo(() => {
    let items = GROCERY_ITEMS;

    // Filter by category
    if (selectedCategory !== 'All') {
      items = items.filter((item) => item.category === selectedCategory);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }

    return items;
  }, [selectedCategory, searchQuery]);

  const handleAddToCart = (item: MenuItem) => {
    const cartItem = {
      id: `${item.id}-${Date.now()}`,
      menuItem: item,
      quantity: 1,
      customizations: [],
      totalPrice: item.price,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
    };
    addToCart(cartItem);
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const renderProductItem = ({ item }: { item: MenuItem }) => {
    const originalPrice = SALE_ITEMS[item.id];
    const isOnSale = !!originalPrice;
    const isCanadian = CANADIAN_ITEMS.includes(item.id);

    return (
      <View style={styles.productCard}>
        <View style={styles.productImageContainer}>
          <Image
            source={{ uri: item.image }}
            style={styles.productImage}
          />
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => handleAddToCart(item)}
          >
            <Ionicons name="add" size={22} color={COLORS.white} />
          </TouchableOpacity>
          {isCanadian && (
            <View style={styles.flagContainer}>
              <Text style={styles.flagEmoji}>{'\uD83C\uDDE8\uD83C\uDDE6'}</Text>
            </View>
          )}
        </View>
        <View style={styles.productInfo}>
          <Text style={styles.productName} numberOfLines={2}>
            {item.name}
          </Text>
          <View style={styles.priceRow}>
            <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
            {isOnSale && (
              <Text style={styles.originalPrice}>
                ${originalPrice.toFixed(2)}
              </Text>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBackPress}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.black} />
        </TouchableOpacity>
        <View style={styles.headerSearchBar}>
          <Ionicons name="search" size={18} color={COLORS.grayDark} />
          <TextInput
            style={styles.headerSearchInput}
            placeholder="Search Menu"
            placeholderTextColor={COLORS.grayDark}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Category Tabs */}
      <View style={styles.categoryTabsWrapper}>
        <FlatList
          data={GROCERY_CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.categoryTabsContent}
          renderItem={({ item, index }) => (
            <TouchableOpacity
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
              >
                {GROCERY_CATEGORY_LABELS[item] || item}
              </Text>
            </TouchableOpacity>
          )}
        />
        <View style={styles.itemCountContainer}>
          <Text style={styles.itemCountText}>{filteredItems.length} items</Text>
        </View>
      </View>

      {/* Product Grid */}
      <FlatList
        data={filteredItems}
        renderItem={renderProductItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.gridContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  headerSearchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.lg,
    height: 40,
  },
  headerSearchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
  },
  categoryTabsWrapper: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  categoryTabsContent: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  categoryTab: {
    paddingBottom: SPACING.sm,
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
  itemCountContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  itemCountText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    textAlign: 'right',
  },
  gridContent: {
    paddingHorizontal: GRID_PADDING,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  productCard: {
    width: ITEM_WIDTH,
  },
  productImageContainer: {
    width: ITEM_WIDTH,
    height: ITEM_WIDTH,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.gray,
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  addButton: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  flagContainer: {
    position: 'absolute',
    bottom: SPACING.sm,
    left: SPACING.sm,
  },
  flagEmoji: {
    fontSize: 20,
  },
  productInfo: {
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xs,
  },
  productName: {
    fontSize: FONTS.sizes.md,
    fontWeight: '500',
    color: COLORS.black,
    lineHeight: 20,
    marginBottom: SPACING.xs,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  productPrice: {
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    color: COLORS.primary,
  },
  originalPrice: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayDark,
    textDecorationLine: 'line-through',
  },
});
