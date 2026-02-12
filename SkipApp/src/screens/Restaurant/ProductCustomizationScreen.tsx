import React, { useState, useRef, useCallback } from 'react';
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
import { MenuItem, CustomizationGroup, CustomizationOption } from '../../types';

interface Selections {
  [groupId: string]: string[];
}

const ProductCustomizationScreen = ({
  route,
  navigation,
}: {
  route: any;
  navigation: any;
}) => {
  const { menuItem } = route.params as { menuItem: MenuItem };
  const addToCart = useStore((state) => state.addToCart);
  const cartItems = useStore((state) => state.cartItems);

  const groups = menuItem.customizations || [];
  const [activeTabIndex, setActiveTabIndex] = useState<number>(0);
  const tabScrollRef = useRef<ScrollView>(null);
  const contentScrollRef = useRef<ScrollView>(null);

  // Initialize selections: empty arrays for each group
  const [selections, setSelections] = useState<Selections>(() => {
    const init: Selections = {};
    groups.forEach((group) => {
      init[group.id] = [];
    });
    return init;
  });

  const handleRadioSelect = (groupId: string, optionId: string) => {
    setSelections((prev) => ({
      ...prev,
      [groupId]: [optionId],
    }));
  };

  const handleCheckboxToggle = (groupId: string, optionId: string, maxSelect: number) => {
    setSelections((prev) => {
      const current = prev[groupId] || [];
      if (current.includes(optionId)) {
        return { ...prev, [groupId]: current.filter((id) => id !== optionId) };
      }
      if (current.length >= maxSelect) {
        // Replace last selection if at max
        return { ...prev, [groupId]: [...current.slice(0, -1), optionId] };
      }
      return { ...prev, [groupId]: [...current, optionId] };
    });
  };

  // Calculate required selections remaining
  const getRequiredRemaining = useCallback((): number => {
    let remaining = 0;
    groups.forEach((group) => {
      if (group.required) {
        const selected = selections[group.id] || [];
        if (selected.length < group.minSelect) {
          remaining += 1;
        }
      }
    });
    return remaining;
  }, [groups, selections]);

  // Calculate total price
  const calculateTotal = useCallback((): number => {
    let total = menuItem.price;
    groups.forEach((group) => {
      const selectedIds = selections[group.id] || [];
      group.options.forEach((option) => {
        if (selectedIds.includes(option.id)) {
          total += option.price;
        }
      });
    });
    return total;
  }, [menuItem.price, groups, selections]);

  const requiredRemaining = getRequiredRemaining();
  const isComplete = requiredRemaining === 0;
  const totalPrice = calculateTotal();

  const getHelperText = (group: CustomizationGroup): string => {
    if (group.type === 'radio') {
      return 'Choose exactly 1';
    }
    if (group.minSelect === group.maxSelect) {
      return `Choose exactly ${group.minSelect}`;
    }
    if (group.minSelect > 0) {
      return `Choose ${group.minSelect} to ${group.maxSelect}`;
    }
    return `Choose up to ${group.maxSelect}`;
  };

  const handleAddToCart = () => {
    const customizations = groups
      .filter((group) => (selections[group.id] || []).length > 0)
      .map((group) => {
        const selectedOptionIds = selections[group.id] || [];
        const selectedOptions = group.options.filter((opt) =>
          selectedOptionIds.includes(opt.id)
        );
        const extraPrice = selectedOptions.reduce(
          (sum, opt) => sum + opt.price,
          0
        );
        return {
          groupName: group.name,
          selected: selectedOptions.map((opt) => opt.name),
          extraPrice,
        };
      });

    const cartItem = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      menuItem,
      quantity: 1,
      customizations,
      totalPrice,
      restaurantId: cartItems.length > 0 ? cartItems[0].restaurantId : '1',
      restaurantName:
        cartItems.length > 0
          ? cartItems[0].restaurantName
          : "Osmow's Shawarma",
    };

    addToCart(cartItem);
    navigation.goBack();
  };

  const handleTabPress = (index: number) => {
    setActiveTabIndex(index);
  };

  const renderOption = (
    group: CustomizationGroup,
    option: CustomizationOption
  ) => {
    const isSelected = (selections[group.id] || []).includes(option.id);

    return (
      <TouchableOpacity
        key={option.id}
        style={styles.optionRow}
        onPress={() => {
          if (group.type === 'radio') {
            handleRadioSelect(group.id, option.id);
          } else {
            handleCheckboxToggle(group.id, option.id, group.maxSelect);
          }
        }}
        activeOpacity={0.7}
      >
        <View style={styles.optionLeft}>
          {group.type === 'radio' ? (
            <View
              style={[
                styles.radioOuter,
                isSelected && styles.radioOuterSelected,
              ]}
            >
              {isSelected && <View style={styles.radioInner} />}
            </View>
          ) : (
            <View
              style={[
                styles.checkboxOuter,
                isSelected && styles.checkboxOuterSelected,
              ]}
            >
              {isSelected && (
                <Ionicons name="checkmark" size={16} color={COLORS.white} />
              )}
            </View>
          )}
          <Text style={styles.optionName}>{option.name}</Text>
        </View>
        {option.price > 0 && (
          <Text style={styles.optionPrice}>+ ${option.price.toFixed(2)}</Text>
        )}
      </TouchableOpacity>
    );
  };

  const renderGroup = (group: CustomizationGroup) => {
    return (
      <View key={group.id} style={styles.groupContainer}>
        <View style={styles.groupHeader}>
          <Text style={styles.groupName}>{group.name}</Text>
          {group.required && (
            <View style={styles.requiredBadge}>
              <Text style={styles.requiredBadgeText}>Required</Text>
            </View>
          )}
        </View>
        <Text style={styles.helperText}>{getHelperText(group)}</Text>
        <View style={styles.optionsList}>
          {group.options.map((option) => renderOption(group, option))}
        </View>
      </View>
    );
  };

  // Show only the active tab's group, or all if no tabs
  const activeGroup = groups.length > 0 ? groups[activeTabIndex] : null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft} />
        <Text style={styles.headerTitle} numberOfLines={1}>
          {menuItem.name}
        </Text>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={24} color={COLORS.black} />
        </TouchableOpacity>
      </View>

      {/* Tab Bar */}
      {groups.length > 1 && (
        <View style={styles.tabBarContainer}>
          <ScrollView
            ref={tabScrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabBarContent}
          >
            {groups.map((group, index) => {
              const isActive = index === activeTabIndex;
              const selectedCount = (selections[group.id] || []).length;
              const isFulfilled =
                !group.required || selectedCount >= group.minSelect;

              return (
                <TouchableOpacity
                  key={group.id}
                  style={[styles.tab, isActive && styles.tabActive]}
                  onPress={() => handleTabPress(index)}
                >
                  <Text
                    style={[
                      styles.tabText,
                      isActive && styles.tabTextActive,
                    ]}
                  >
                    {group.name}
                  </Text>
                  {group.required && !isFulfilled && (
                    <View style={styles.tabDot} />
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* Content */}
      <ScrollView
        ref={contentScrollRef}
        style={styles.contentScroll}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {groups.length > 1 && activeGroup
          ? renderGroup(activeGroup)
          : groups.map((group) => renderGroup(group))}
      </ScrollView>

      {/* Bottom Sticky Bar */}
      <View style={styles.bottomBar}>
        {!isComplete ? (
          <View style={styles.requiredBar}>
            <Text style={styles.requiredBarText}>
              {requiredRemaining} selection{requiredRemaining !== 1 ? 's' : ''}{' '}
              required
            </Text>
            <Text style={styles.requiredBarPrice}>
              ${totalPrice.toFixed(2)}
            </Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.addToCartButton}
            onPress={handleAddToCart}
          >
            <Text style={styles.addToCartButtonText}>
              Add To Cart - ${totalPrice.toFixed(2)}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  // Header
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
  headerLeft: {
    width: 40,
  },
  headerTitle: {
    flex: 1,
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
    textAlign: 'center',
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Tab Bar
  tabBarContainer: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  tabBarContent: {
    paddingHorizontal: SPACING.lg,
  },
  tab: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    marginRight: SPACING.xs,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabActive: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '500',
    color: COLORS.grayText,
  },
  tabTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  tabDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginLeft: SPACING.xs,
  },

  // Content
  contentScroll: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: SPACING.xxxl,
  },

  // Group
  groupContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  groupName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.black,
    marginRight: SPACING.sm,
  },
  requiredBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.sm,
  },
  requiredBadgeText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    color: COLORS.white,
  },
  helperText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginBottom: SPACING.md,
  },

  // Options
  optionsList: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.md,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.grayDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  radioOuterSelected: {
    borderColor: COLORS.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  checkboxOuter: {
    width: 22,
    height: 22,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 2,
    borderColor: COLORS.grayDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  checkboxOuterSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  optionName: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    flex: 1,
  },
  optionPrice: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    fontWeight: '500',
  },

  // Bottom Bar
  bottomBar: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  requiredBar: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    opacity: 0.85,
  },
  requiredBarText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  requiredBarPrice: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  addToCartButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToCartButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default ProductCustomizationScreen;
