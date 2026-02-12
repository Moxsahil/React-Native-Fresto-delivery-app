import React, {
  useState,
  useMemo,
  useRef,
  useEffect,
  useCallback,
} from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  StatusBar,
  Keyboard,
  Animated,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from "../../constants/theme";
import { useStore } from "../../store/useStore";
import {
  RESTAURANTS,
  CATEGORIES,
  PROMOTIONS,
  FLYER_DEALS,
  RECOMMENDED_RESTAURANTS,
} from "../../constants/mockData";
import RestaurantCard from "../../components/RestaurantCard";
import CategoryIcon from "../../components/CategoryIcon";
import RecommendedCard from "../../components/RecommendedCard";
import AddressBottomSheet from "../../components/AddressBottomSheet";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const CATEGORY_IMAGES: Record<string, any> = {
  Pizza: require("../../../assets/Images/mini-icons/Images.png"),
  Sandwiches: require("../../../assets/Images/mini-icons/sandwich.png"),
  Burgers: require("../../../assets/Images/mini-icons/burger.png"),
  Pasta: require("../../../assets/Images/mini-icons/spaguetti.png"),
  Noodles: require("../../../assets/Images/mini-icons/ramen.png"),
};

const HERO_COLORS = ["#1B0A2E", "#2D1B4E", "#4A2068"] as const;

// Threshold where sticky header kicks in (approx hero banner height)
const STICKY_THRESHOLD = 180;

const HomeScreen = ({ navigation }: { navigation: any }) => {
  const insets = useSafeAreaInsets();
  const scrollY = useRef(new Animated.Value(0)).current;

  // Animated interpolations for sticky header (no setState, no re-renders)
  const stickyOpacity = scrollY.interpolate({
    inputRange: [STICKY_THRESHOLD - 30, STICKY_THRESHOLD],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });
  const stickyTranslateY = scrollY.interpolate({
    inputRange: [STICKY_THRESHOLD - 30, STICKY_THRESHOLD],
    outputRange: [-20, 0],
    extrapolate: "clamp",
  });
  // Track pointer events with a listener (only fires state change at threshold boundary)
  const [stickyActive, setStickyActive] = useState(false);
  useEffect(() => {
    const id = scrollY.addListener(({ value }) => {
      setStickyActive((prev) => {
        const active = value >= STICKY_THRESHOLD;
        return prev !== active ? active : prev;
      });
    });
    return () => scrollY.removeListener(id);
  }, [scrollY]);

  const {
    currentAddress,
    addresses,
    setCurrentAddress,
    removeAddress,
    favoriteRestaurants,
    toggleFavorite,
    cartItems,
    getCartTotal,
  } = useStore();

  const [showAddressSheet, setShowAddressSheet] = useState(false);

  const handleOpenAddressSheet = () => {
    Keyboard.dismiss();
    setShowAddressSheet(true);
  };

  const handleUseCurrentLocation = () => {
    setShowAddressSheet(false);
    navigation.navigate("LocationPicker");
  };

  const handleAddNewAddress = () => {
    setShowAddressSheet(false);
    navigation.navigate("LocationPicker");
  };

  const handleSelectAddress = (address: typeof currentAddress) => {
    setCurrentAddress(address);
    setShowAddressSheet(false);
  };

  const handleDeleteAddress = (addressId: string) => {
    removeAddress(addressId);
  };

  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (filterId: string) => {
    setActiveFilters((prev) =>
      prev.includes(filterId)
        ? prev.filter((f) => f !== filterId)
        : [...prev, filterId],
    );
  };

  const FILTER_CHIPS = [
    { id: "top_rated", label: "Top Rated", icon: "star" as const },
    { id: "near_fast", label: "Near & Fast", icon: "flash" as const },
    { id: "new", label: "New to You", icon: "sparkles" as const },
    { id: "under_200", label: "Under \u20B9200", icon: "pricetag" as const },
    { id: "pure_veg", label: "Pure Veg", icon: "leaf" as const },
    { id: "rating_4", label: "Rating 4.0+", icon: "thumbs-up" as const },
  ];

  const filteredRestaurants = useMemo(() => {
    if (activeFilters.length === 0) return RESTAURANTS;
    return RESTAURANTS.filter((r) => {
      const deliveryMinutes = parseInt(r.deliveryTime) || 30;
      const deliveryFeeNum =
        parseFloat(r.deliveryFee.replace(/[^\d.]/g, "")) || 0;
      return activeFilters.every((f) => {
        switch (f) {
          case "top_rated":
            return r.rating >= 9.0;
          case "near_fast":
            return deliveryMinutes <= 25;
          case "new":
            return !r.isSponsored;
          case "under_200":
            return deliveryFeeNum < 200;
          case "pure_veg":
            return r.categories.some(
              (c) =>
                c.toLowerCase().includes("vegetarian") ||
                c.toLowerCase().includes("veg"),
            );
          case "rating_4":
            return r.rating >= 4.0;
          default:
            return true;
        }
      });
    });
  }, [activeFilters]);

  const mainPromo = PROMOTIONS[0];
  const sponsoredRestaurants = RESTAURANTS.filter((r) => r.isSponsored);
  const mustEatRestaurants = filteredRestaurants.filter((r) => r.rating >= 9.0);

  const addressTag = currentAddress.label || "Other";
  const addressFull = [
    currentAddress.street,
    currentAddress.aptUnit ? `#${currentAddress.aptUnit}` : "",
    currentAddress.city,
  ]
    .filter(Boolean)
    .join(", ");

  // ------------------------------------------------------------------
  // RENDER HELPERS
  // ------------------------------------------------------------------

  const renderAddressBar = () => (
    <View style={styles.addressRow}>
      <TouchableOpacity
        style={styles.addressLeft}
        onPress={handleOpenAddressSheet}
      >
        <Ionicons name="location-sharp" size={22} color={COLORS.primary} />
        <View style={styles.addressInfo}>
          <View style={styles.addressTagRow}>
            <Text style={styles.addressTagLabel} numberOfLines={1}>
              {addressTag}
            </Text>
            <Ionicons
              name="chevron-down"
              size={16}
              color="rgba(255,255,255,0.6)"
              style={styles.addressChevron}
            />
          </View>
          <Text style={styles.addressFullText} numberOfLines={1}>
            {addressFull}
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.profileButton}
        onPress={() => navigation.navigate("Profile")}
      >
        <Ionicons name="person-circle-outline" size={32} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );

  const renderSearchBar = () => (
    <TouchableOpacity
      style={styles.searchBar}
      onPress={() => navigation.navigate("Search")}
      activeOpacity={0.8}
    >
      <Ionicons name="search" size={18} color={COLORS.grayDark} />
      <Text style={styles.searchPlaceholder}>
        Search for restaurants, dishes...
      </Text>
      <View style={styles.searchDivider} />
      <Ionicons name="mic-outline" size={20} color={COLORS.primary} />
    </TouchableOpacity>
  );

  const renderHeroPromo = () => (
    <View style={styles.heroPromo}>
      <View style={styles.heroPromoContent}>
        <Text style={styles.heroPromoTag}>LIMITED OFFER</Text>
        <Text style={styles.heroPromoTitle}>
          {mainPromo?.title || "Delicious Deals Await"}
        </Text>
        <Text style={styles.heroPromoSubtitle}>
          {mainPromo?.description || "Order now and enjoy exclusive savings"}
        </Text>
      </View>
      <View style={styles.heroPromoGraphic}>
        <Text style={styles.heroPromoEmoji}>🍕</Text>
      </View>
    </View>
  );

  const renderCategoryRow = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.categoryScroll}
    >
      {CATEGORIES.slice(0, 5).map((cat) => (
        <CategoryIcon
          key={cat.id}
          name={cat.name}
          imageSource={CATEGORY_IMAGES[cat.name]}
          onPress={() => {}}
        />
      ))}
    </ScrollView>
  );

  const renderFilterChips = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.filterChipsScroll}
    >
      {FILTER_CHIPS.map((chip) => {
        const isActive = activeFilters.includes(chip.id);
        return (
          <TouchableOpacity
            key={chip.id}
            style={[styles.filterChip, isActive && styles.filterChipActive]}
            onPress={() => toggleFilter(chip.id)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={chip.icon as keyof typeof Ionicons.glyphMap}
              size={14}
              color={isActive ? COLORS.white : COLORS.secondary}
            />
            <Text
              style={[
                styles.filterChipText,
                isActive && styles.filterChipTextActive,
              ]}
            >
              {chip.label}
            </Text>
            {isActive && (
              <Ionicons name="close-circle" size={14} color={COLORS.white} />
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );

  const recommendedColumns = useMemo(() => {
    const row1 = RECOMMENDED_RESTAURANTS.slice(0, 13);
    const row2 = RECOMMENDED_RESTAURANTS.slice(13, 26);
    return row1.map((top, i) => ({ top, bottom: row2[i] }));
  }, []);

  const handleRecommendedPress = useCallback(
    (restaurant: any) => {
      navigation.navigate("RestaurantDetail", { restaurant });
    },
    [navigation],
  );

  const renderRecommendedForYou = () => (
    <View style={styles.recommendedSection}>
      <Text style={styles.recommendedTitle}>RECOMMENDED FOR YOU</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.recommendedScroll}
      >
        {recommendedColumns.map((col, index) => (
          <View key={index} style={styles.recommendedColumn}>
            <RecommendedCard
              restaurant={col.top}
              onPress={handleRecommendedPress}
            />
            {col.bottom && (
              <View style={styles.recommendedColumnGap}>
                <RecommendedCard
                  restaurant={col.bottom}
                  onPress={handleRecommendedPress}
                />
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const renderRestaurantList = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>All Restaurants</Text>
      </View>
      {filteredRestaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          isFavorite={favoriteRestaurants.includes(restaurant.id)}
          onFavorite={() => toggleFavorite(restaurant.id)}
          onPress={() =>
            navigation.navigate("RestaurantDetail", { restaurant })
          }
        />
      ))}
    </View>
  );

  const renderBackToSchool = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Back to School</Text>
      </View>
      <View style={styles.backToSchoolBanner}>
        <Text style={styles.backToSchoolTitle}>Your School List for Less</Text>
        <Text style={styles.backToSchoolSubtitle}>
          Get all your school essentials delivered right to your door.
        </Text>
      </View>
    </View>
  );

  const renderFlyerDeals = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Flyer Deals</Text>
        <TouchableOpacity>
          <Text style={styles.viewAllLink}>View All &gt;</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flyerScroll}
      >
        {FLYER_DEALS.map((deal) => (
          <View key={deal.id} style={styles.flyerCard}>
            <Image
              source={{ uri: deal.image }}
              style={styles.flyerImage}
              resizeMode="cover"
            />
            <Text style={styles.flyerName} numberOfLines={2}>
              {deal.name}
            </Text>
            <View style={styles.flyerPriceRow}>
              <Text style={styles.flyerPrice}>${deal.price.toFixed(2)}</Text>
              {deal.originalPrice && (
                <Text style={styles.flyerOriginalPrice}>
                  ${deal.originalPrice.toFixed(2)}
                </Text>
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const renderMustEatRestaurants = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Must-Eat Restaurants</Text>
        <TouchableOpacity>
          <Text style={styles.viewAllLink}>View All &gt;</Text>
        </TouchableOpacity>
      </View>
      {mustEatRestaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          isFavorite={favoriteRestaurants.includes(restaurant.id)}
          onFavorite={() => toggleFavorite(restaurant.id)}
          onPress={() =>
            navigation.navigate("RestaurantDetail", { restaurant })
          }
        />
      ))}
    </View>
  );

  const renderSortButton = () => (
    <TouchableOpacity style={styles.sortFab}>
      <Ionicons name="filter" size={18} color={COLORS.white} />
      <Text style={styles.sortFabText}>Sort</Text>
    </TouchableOpacity>
  );

  // ------------------------------------------------------------------
  // MAIN RENDER
  // ------------------------------------------------------------------

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = getCartTotal();

  const stickyTopPadding = insets.top;

  return (
    <View style={styles.screen}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {/* Sticky Header Overlay — always mounted, animated in/out */}
      <Animated.View
        style={[
          styles.stickyHeader,
          { paddingTop: stickyTopPadding },
          {
            opacity: stickyOpacity,
            transform: [{ translateY: stickyTranslateY }],
          },
        ]}
        pointerEvents={stickyActive ? "auto" : "none"}
      >
        <TouchableOpacity
          style={styles.stickySearchBar}
          onPress={() => navigation.navigate("Search")}
          activeOpacity={0.8}
        >
          <Ionicons name="search" size={18} color={COLORS.grayDark} />
          <Text style={styles.searchPlaceholder}>
            Search for restaurants, dishes...
          </Text>
          <View style={styles.searchDivider} />
          <Ionicons name="mic-outline" size={20} color={COLORS.primary} />
        </TouchableOpacity>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.stickyCategoryScroll}
        >
          {CATEGORIES.slice(0, 5).map((cat) => (
            <CategoryIcon
              key={cat.id}
              name={cat.name}
              imageSource={CATEGORY_IMAGES[cat.name]}
              onPress={() => {}}
            />
          ))}
        </ScrollView>
      </Animated.View>

      <Animated.ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false },
        )}
        scrollEventThrottle={16}
      >
        {/* Hero Banner */}
        <LinearGradient
          colors={[...HERO_COLORS]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.heroBanner, { paddingTop: insets.top + SPACING.sm }]}
        >
          {renderAddressBar()}
          {renderSearchBar()}
          {renderHeroPromo()}
        </LinearGradient>

        {/* Category Icons */}
        {renderCategoryRow()}

        {/* Filter Chips */}
        {renderFilterChips()}

        {/* Recommended For You */}
        {renderRecommendedForYou()}

        {/* Restaurant List */}
        {renderRestaurantList()}

        {/* Back to School */}
        {renderBackToSchool()}

        {/* Flyer Deals */}
        {renderFlyerDeals()}

        {/* Must-Eat Restaurants */}
        {renderMustEatRestaurants()}

        {/* Bottom padding for tab bar */}
        <View style={styles.bottomPadding} />
      </Animated.ScrollView>

      {/* Floating Sort Button */}
      {renderSortButton()}

      {/* Cart FAB */}
      {cartCount > 0 && (
        <TouchableOpacity
          style={styles.cartFab}
          onPress={() => navigation.navigate("Cart")}
          activeOpacity={0.9}
        >
          <View style={styles.cartFabBadge}>
            <Text style={styles.cartFabBadgeText}>{cartCount}</Text>
          </View>
          <Text style={styles.cartFabText}>View Cart</Text>
          <Text style={styles.cartFabPrice}>${cartTotal.toFixed(2)}</Text>
        </TouchableOpacity>
      )}
      {/* Address Bottom Sheet */}
      <AddressBottomSheet
        visible={showAddressSheet}
        onClose={() => setShowAddressSheet(false)}
        onUseCurrentLocation={handleUseCurrentLocation}
        onAddNewAddress={handleAddNewAddress}
        onSelectAddress={handleSelectAddress}
        onDeleteAddress={handleDeleteAddress}
        addresses={addresses}
        currentAddressId={currentAddress.id}
        isDetectingLocation={false}
        locationError={null}
      />
    </View>
  );
};

// --------------------------------------------------------------------
// STYLES
// --------------------------------------------------------------------

// --- Spacing constants for consistent section gaps ---
const SCREEN_PADDING = SPACING.lg; // 16px horizontal padding
const TAB_BAR_HEIGHT = 80; // custom tab bar height
const SORT_FAB_BOTTOM = TAB_BAR_HEIGHT + 16; // above tab bar

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 0, // bottomPadding view handles this
  },

  /* ---- Sticky Header ---- */
  stickyHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    backgroundColor: COLORS.white,
    elevation: 6,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  stickySearchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.gray,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SCREEN_PADDING,
    paddingVertical: SPACING.sm + 2,
    marginHorizontal: SCREEN_PADDING,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  stickyCategoryScroll: {
    paddingHorizontal: SCREEN_PADDING,
    paddingVertical: SPACING.sm,
  },

  /* ---- Hero Banner ---- */
  heroBanner: {
    paddingHorizontal: SCREEN_PADDING,
    paddingBottom: SPACING.xxl,
    borderBottomLeftRadius: BORDER_RADIUS.xxl,
    borderBottomRightRadius: BORDER_RADIUS.xxl,
    overflow: "hidden",
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.md,
  },
  addressLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: SPACING.md,
  },
  addressInfo: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  addressTagRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  addressTagLabel: {
    fontSize: FONTS.sizes.lg,
    fontWeight: "700",
    color: COLORS.white,
    maxWidth: 160,
  },
  addressChevron: {
    marginLeft: SPACING.xs,
    marginTop: 1,
  },
  addressFullText: {
    fontSize: FONTS.sizes.sm,
    color: "rgba(255,255,255,0.55)",
    marginTop: 2,
  },
  profileButton: {
    padding: SPACING.xs,
  },

  /* ---- Search Bar ---- */
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SCREEN_PADDING,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.lg,
    elevation: 3,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: FONTS.sizes.md,
    color: COLORS.grayDark,
    marginLeft: SPACING.sm,
  },
  searchDivider: {
    width: 1,
    height: 20,
    backgroundColor: COLORS.grayMedium,
    marginHorizontal: SPACING.sm,
  },

  /* ---- Hero Promo ---- */
  heroPromo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: BORDER_RADIUS.xl,
    padding: SCREEN_PADDING,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  heroPromoContent: {
    flex: 1,
  },
  heroPromoTag: {
    fontSize: FONTS.sizes.xs,
    fontWeight: "800",
    color: COLORS.primary,
    letterSpacing: 1,
    marginBottom: SPACING.xs,
  },
  heroPromoTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: "700",
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  heroPromoSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: "rgba(255,255,255,0.65)",
    lineHeight: 18,
  },
  heroPromoGraphic: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,128,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: SPACING.md,
  },
  heroPromoEmoji: {
    fontSize: 28,
  },

  /* ---- Category Icons ---- */
  categoryScroll: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.md,
  },

  /* ---- Filter Chips ---- */
  filterChipsScroll: {
    paddingHorizontal: SCREEN_PADDING,
    paddingBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.md + 2,
    borderRadius: BORDER_RADIUS.xxl,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.xs,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: "600",
    color: COLORS.secondary,
  },
  filterChipTextActive: {
    color: COLORS.white,
  },

  /* ---- Sections ---- */
  section: {
    paddingHorizontal: SCREEN_PADDING,
    marginBottom: SPACING.xl,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: "700",
    color: COLORS.black,
  },
  viewAllLink: {
    fontSize: FONTS.sizes.md,
    fontWeight: "600",
    color: COLORS.primary,
  },

  /* ---- Back to School ---- */
  backToSchoolBanner: {
    backgroundColor: COLORS.gray,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
  },
  backToSchoolTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: "700",
    color: COLORS.black,
    marginBottom: SPACING.sm,
  },
  backToSchoolSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    lineHeight: 20,
  },

  /* ---- Flyer Deals ---- */
  flyerScroll: {
    paddingRight: SCREEN_PADDING,
  },
  flyerCard: {
    width: 140,
    marginRight: SPACING.md,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  flyerImage: {
    width: "100%",
    height: 110,
    backgroundColor: COLORS.gray,
  },
  flyerName: {
    fontSize: FONTS.sizes.sm,
    fontWeight: "500",
    color: COLORS.black,
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.sm,
  },
  flyerPriceRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  flyerPrice: {
    fontSize: FONTS.sizes.md,
    fontWeight: "700",
    color: COLORS.primary,
    marginRight: SPACING.sm,
  },
  flyerOriginalPrice: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayDark,
    textDecorationLine: "line-through",
  },

  /* ---- Floating Sort Button ---- */
  sortFab: {
    position: "absolute",
    bottom: SORT_FAB_BOTTOM,
    right: SCREEN_PADDING,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.black,
    paddingVertical: SPACING.md,
    paddingHorizontal: SCREEN_PADDING,
    borderRadius: BORDER_RADIUS.full,
    elevation: 6,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    zIndex: 100,
  },
  sortFabText: {
    fontSize: FONTS.sizes.md,
    fontWeight: "700",
    color: COLORS.white,
    marginLeft: SPACING.sm,
  },

  /* ---- Cart FAB ---- */
  cartFab: {
    position: "absolute",
    bottom: TAB_BAR_HEIGHT + 12,
    left: SCREEN_PADDING,
    right: SCREEN_PADDING,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
    elevation: 8,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    zIndex: 200,
  },
  cartFabBadge: {
    backgroundColor: COLORS.white,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  cartFabBadgeText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: "700",
    color: COLORS.primary,
  },
  cartFabText: {
    flex: 1,
    fontSize: FONTS.sizes.lg,
    fontWeight: "700",
    color: COLORS.white,
  },
  cartFabPrice: {
    fontSize: FONTS.sizes.lg,
    fontWeight: "700",
    color: COLORS.white,
  },

  /* ---- Recommended For You ---- */
  recommendedSection: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  recommendedTitle: {
    fontSize: FONTS.sizes.sm,
    fontWeight: "700",
    color: COLORS.secondary,
    letterSpacing: 1.2,
    paddingHorizontal: SCREEN_PADDING,
    marginBottom: SPACING.md,
  },
  recommendedScroll: {
    paddingHorizontal: SCREEN_PADDING,
  },
  recommendedColumn: {
    marginRight: SPACING.md,
  },
  recommendedColumnGap: {
    marginTop: SPACING.lg,
  },

  /* ---- Bottom padding ---- */
  bottomPadding: {
    height: TAB_BAR_HEIGHT + 40,
  },
});

export default HomeScreen;
