import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';
import { RESTAURANTS, FOOD_CATEGORIES } from '../../constants/mockData';
import { Restaurant } from '../../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_PADDING = SPACING.lg * 2;
const GRID_GAP = SPACING.md;
const NUM_COLUMNS = SCREEN_WIDTH > 600 ? 4 : 3;
const GRID_ITEM_WIDTH =
  (SCREEN_WIDTH - GRID_PADDING - GRID_GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

const TRENDING_SEARCHES = [
  'Biryani',
  'Pizza',
  'Cake',
  'Burger',
  'Chinese',
  'Rolls',
  'Dosa',
  'Pastry',
  'Ice Cream',
  'Momos',
  'Sandwich',
  'Noodles',
];

const MIND_CATEGORIES = [
  { id: 'mc1', name: 'Pizza', image: require('../../../assets/Images/mini-icons/Images.png') },
  { id: 'mc2', name: 'Burgers', image: require('../../../assets/Images/mini-icons/burger.png') },
  { id: 'mc3', name: 'Sandwiches', image: require('../../../assets/Images/mini-icons/sandwich.png') },
  { id: 'mc4', name: 'Pasta', image: require('../../../assets/Images/mini-icons/spaguetti.png') },
  { id: 'mc5', name: 'Noodles', image: require('../../../assets/Images/mini-icons/ramen.png') },
  { id: 'mc6', name: 'Biryani', iconName: 'flame-outline' as const },
  { id: 'mc7', name: 'Chinese', iconName: 'restaurant-outline' as const },
  { id: 'mc8', name: 'Desserts', iconName: 'ice-cream-outline' as const },
  { id: 'mc9', name: 'Healthy', iconName: 'leaf-outline' as const },
  { id: 'mc10', name: 'Chicken', iconName: 'fast-food-outline' as const },
  { id: 'mc11', name: 'South Indian', iconName: 'cafe-outline' as const },
  { id: 'mc12', name: 'Rolls', iconName: 'nutrition-outline' as const },
];

export default function SearchScreen({ navigation }: { navigation: any }) {
  const [searchQuery, setSearchQuery] = useState('');
  const { addRecentSearch, recentSearches, clearRecentSearches } = useStore();

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!trimmedQuery) return [];
    return FOOD_CATEGORIES.filter((cat) =>
      cat.name.toLowerCase().includes(trimmedQuery)
    );
  }, [trimmedQuery]);

  const filteredRestaurants = useMemo(() => {
    if (!trimmedQuery) return [];
    return RESTAURANTS.filter(
      (r) =>
        r.name.toLowerCase().includes(trimmedQuery) ||
        r.categories.some((c) => c.toLowerCase().includes(trimmedQuery))
    );
  }, [trimmedQuery]);

  const handleRestaurantPress = useCallback(
    (restaurant: Restaurant) => {
      addRecentSearch(restaurant.name);
      navigation.navigate('RestaurantDetail', { restaurant });
    },
    [navigation, addRecentSearch]
  );

  const handleSearchTap = useCallback(
    (term: string) => {
      addRecentSearch(term);
      setSearchQuery(term);
    },
    [addRecentSearch]
  );

  const clearSearch = () => setSearchQuery('');

  // ────────────────────────────────────────────────
  // SEARCH BAR
  // ────────────────────────────────────────────────
  const renderSearchBar = () => (
    <View style={styles.searchBarContainer}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="arrow-back" size={22} color={COLORS.black} />
      </TouchableOpacity>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={COLORS.grayDark} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for restaurants, items..."
          placeholderTextColor={COLORS.grayDark}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="none"
          autoCorrect={false}
          autoFocus
        />
        {searchQuery.length > 0 ? (
          <TouchableOpacity
            onPress={clearSearch}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="close-circle" size={20} color={COLORS.grayDark} />
          </TouchableOpacity>
        ) : (
          <Ionicons name="mic-outline" size={20} color={COLORS.primary} />
        )}
      </View>
    </View>
  );

  // ────────────────────────────────────────────────
  // IDLE STATE (no query)
  // ────────────────────────────────────────────────

  const renderTrendingSearches = () => (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>TRENDING SEARCHES</Text>
      <View style={styles.chipWrap}>
        {TRENDING_SEARCHES.map((term) => (
          <TouchableOpacity
            key={term}
            style={styles.trendingChip}
            onPress={() => handleSearchTap(term)}
            activeOpacity={0.7}
          >
            <Ionicons name="trending-up" size={14} color={COLORS.primary} />
            <Text style={styles.trendingChipText}>{term}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderRecentSearches = () => {
    if (recentSearches.length === 0) return null;
    return (
      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionLabel}>YOUR RECENT SEARCHES</Text>
          <TouchableOpacity onPress={clearRecentSearches}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.chipWrap}>
          {recentSearches.map((term, index) => (
            <TouchableOpacity
              key={`${term}-${index}`}
              style={styles.recentChip}
              onPress={() => handleSearchTap(term)}
              activeOpacity={0.7}
            >
              <Ionicons name="time-outline" size={14} color={COLORS.grayDark} />
              <Text style={styles.recentChipText}>{term}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  const renderWhatsOnYourMind = () => (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>WHAT'S ON YOUR MIND?</Text>
      <View style={styles.categoryGrid}>
        {MIND_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.categoryGridItem, { width: GRID_ITEM_WIDTH }]}
            onPress={() => handleSearchTap(cat.name)}
            activeOpacity={0.7}
          >
            <View style={styles.categoryImageWrapper}>
              {'image' in cat && cat.image ? (
                <Image
                  source={cat.image}
                  style={styles.categoryImage}
                  resizeMode="contain"
                />
              ) : (
                <Ionicons
                  name={(cat as any).iconName || 'restaurant-outline'}
                  size={28}
                  color={COLORS.primary}
                />
              )}
            </View>
            <Text style={styles.categoryGridLabel} numberOfLines={1}>
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderIdleContent = () => (
    <>
      {renderTrendingSearches()}
      {renderRecentSearches()}
      {renderWhatsOnYourMind()}
    </>
  );

  // ────────────────────────────────────────────────
  // SEARCH RESULTS
  // ────────────────────────────────────────────────

  const renderSearchResults = () => (
    <View>
      {/* Search in Items */}
      <TouchableOpacity style={styles.searchInItemsRow}>
        <View style={styles.searchInItemsLeft}>
          <Ionicons name="search" size={20} color={COLORS.primary} />
          <Text style={styles.searchInItemsText}>
            Search "<Text style={styles.searchInItemsBold}>{searchQuery}</Text>" in
            Items
          </Text>
        </View>
        <Ionicons name="arrow-forward" size={20} color={COLORS.primary} />
      </TouchableOpacity>

      {/* Matching Categories */}
      {filteredCategories.length > 0 && (
        <View style={styles.resultSection}>
          <Text style={styles.resultSectionTitle}>Categories</Text>
          {filteredCategories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.resultRow}
              onPress={() => handleSearchTap(cat.name)}
            >
              <Text style={styles.resultRowText}>{cat.name}</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.grayDark} />
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Places Near You */}
      {filteredRestaurants.length > 0 && (
        <View style={styles.resultSection}>
          <View style={styles.resultSectionHeaderRow}>
            <Text style={styles.resultSectionTitle}>Places Near You</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          {filteredRestaurants.map((restaurant) => (
            <TouchableOpacity
              key={restaurant.id}
              style={styles.restaurantRow}
              onPress={() => handleRestaurantPress(restaurant)}
            >
              <View style={styles.restaurantLogo}>
                <Image
                  source={{ uri: restaurant.image }}
                  style={styles.restaurantLogoImage}
                />
              </View>
              <View style={styles.restaurantInfo}>
                <View style={styles.restaurantNameRow}>
                  <Text style={styles.restaurantName} numberOfLines={1}>
                    {restaurant.name}
                  </Text>
                  {restaurant.isSponsored && (
                    <View style={styles.sponsoredBadge}>
                      <Text style={styles.sponsoredText}>Sponsored</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.restaurantMeta}>
                  {restaurant.deliveryTime} {' \u00B7 '} {restaurant.deliveryFee}
                </Text>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color={COLORS.rating} />
                  <Text style={styles.ratingText}>{restaurant.rating}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* No results */}
      {filteredCategories.length === 0 && filteredRestaurants.length === 0 && (
        <View style={styles.noResults}>
          <Ionicons name="search-outline" size={48} color={COLORS.grayDark} />
          <Text style={styles.noResultsText}>
            No results found for "{searchQuery}"
          </Text>
          <Text style={styles.noResultsSubtext}>
            Try searching for something else
          </Text>
        </View>
      )}
    </View>
  );

  // ────────────────────────────────────────────────
  // MAIN RENDER
  // ────────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderSearchBar()}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {trimmedQuery.length > 0 ? renderSearchResults() : renderIdleContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

// ────────────────────────────────────────────────
// STYLES
// ────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxxl + 20,
  },

  /* ── Search Bar ── */
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: SPACING.sm,
  },
  backButton: {
    padding: SPACING.xs,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.lg,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
  },

  /* ── Sections (idle state) ── */
  section: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.grayDark,
    letterSpacing: 1.5,
    marginBottom: SPACING.md,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  clearText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.primary,
  },

  /* ── Trending Chips ── */
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  trendingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    gap: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  trendingChipText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '500',
    color: COLORS.secondary,
  },

  /* ── Recent Chips ── */
  recentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0EFEF',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    gap: 5,
    borderWidth: 1,
    borderColor: COLORS.grayMedium,
  },
  recentChipText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '500',
    color: COLORS.secondary,
  },

  /* ── What's On Your Mind Grid ── */
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GRID_GAP,
  },
  categoryGridItem: {
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  categoryImageWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.gray,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(0,0,0,0.08)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  categoryImage: {
    width: 38,
    height: 38,
  },
  categoryGridLabel: {
    fontSize: FONTS.sizes.xs + 1,
    fontWeight: '500',
    color: COLORS.secondary,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },

  /* ── Search Results ── */
  searchInItemsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  searchInItemsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    flex: 1,
  },
  searchInItemsText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
  },
  searchInItemsBold: {
    fontWeight: '700',
  },
  resultSection: {
    paddingTop: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  resultSectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: SPACING.md,
  },
  resultSectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  viewAllText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: SPACING.md,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  resultRowText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
  },
  restaurantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  restaurantLogo: {
    width: 50,
    height: 50,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
    backgroundColor: COLORS.gray,
    marginRight: SPACING.md,
  },
  restaurantLogoImage: {
    width: 50,
    height: 50,
    borderRadius: BORDER_RADIUS.full,
  },
  restaurantInfo: {
    flex: 1,
  },
  restaurantNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  restaurantName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.black,
    flexShrink: 1,
  },
  sponsoredBadge: {
    backgroundColor: COLORS.gray,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  sponsoredText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.grayDark,
    fontWeight: '500',
  },
  restaurantMeta: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  ratingText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    fontWeight: '500',
  },

  /* ── No Results ── */
  noResults: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    paddingHorizontal: SPACING.xxxl,
  },
  noResultsText: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '600',
    color: COLORS.black,
    marginTop: SPACING.lg,
    textAlign: 'center',
  },
  noResultsSubtext: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
});
