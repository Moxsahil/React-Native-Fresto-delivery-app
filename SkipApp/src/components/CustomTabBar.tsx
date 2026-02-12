import React, { useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { useStore } from '../store/useStore';

interface TabConfig {
  name: string;
  label: string;
  iconFocused: keyof typeof Ionicons.glyphMap;
  iconDefault: keyof typeof Ionicons.glyphMap;
}

const TABS: TabConfig[] = [
  { name: 'Home', label: 'Home', iconFocused: 'home', iconDefault: 'home-outline' },
  { name: 'Orders', label: 'Orders', iconFocused: 'receipt', iconDefault: 'receipt-outline' },
  { name: 'Favorites', label: 'Favorites', iconFocused: 'heart', iconDefault: 'heart-outline' },
  { name: 'Profile', label: 'Profile', iconFocused: 'person', iconDefault: 'person-outline' },
];

function TabItem({
  tab,
  isFocused,
  onPress,
  onLongPress,
  badge,
}: {
  tab: TabConfig;
  isFocused: boolean;
  onPress: () => void;
  onLongPress: () => void;
  badge?: number;
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pillAnim = useRef(new Animated.Value(isFocused ? 1 : 0)).current;

  useEffect(() => {
    // Icon bounce
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: isFocused ? 1.15 : 0.95,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 200,
        useNativeDriver: true,
      }),
    ]).start();

    // Pill indicator
    Animated.spring(pillAnim, {
      toValue: isFocused ? 1 : 0,
      friction: 6,
      tension: 180,
      useNativeDriver: true,
    }).start();
  }, [isFocused]);

  const pillScale = pillAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const pillOpacity = pillAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.tabItem}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={tab.label}
    >
      {/* Active indicator pill */}
      <Animated.View
        style={[
          styles.activePill,
          {
            opacity: pillOpacity,
            transform: [{ scaleX: pillScale }],
          },
        ]}
      />

      {/* Icon */}
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <View>
          <Ionicons
            name={isFocused ? tab.iconFocused : tab.iconDefault}
            size={22}
            color={isFocused ? COLORS.primary : COLORS.grayDark}
          />
          {badge !== undefined && badge > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {badge > 99 ? '99+' : badge}
              </Text>
            </View>
          )}
        </View>
      </Animated.View>

      {/* Label */}
      <Text
        style={[
          styles.tabLabel,
          { color: isFocused ? COLORS.primary : COLORS.grayDark },
          isFocused && styles.tabLabelActive,
        ]}
      >
        {tab.label}
      </Text>
    </TouchableOpacity>
  );
}

export default function CustomTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();
  const cartItems = useStore((s) => s.cartItems);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const orderCount = useStore((s) => s.orders.filter((o) => o.status === 'placed').length);

  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'android' ? 10 : 0);

  return (
    <View style={[styles.container, { paddingBottom: bottomPadding }]}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const tab = TABS.find((t) => t.name === route.name) || TABS[0];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({ type: 'tabLongPress', target: route.key });
        };

        let badge: number | undefined;
        if (route.name === 'Home' && cartCount > 0) badge = cartCount;
        if (route.name === 'Orders' && orderCount > 0) badge = orderCount;

        return (
          <TabItem
            key={route.key}
            tab={tab}
            isFocused={isFocused}
            onPress={onPress}
            onLongPress={onLongPress}
            badge={badge}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 8,
    // Shadow
    ...Platform.select({
      ios: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 12,
      },
    }),
    // Thin top border for subtle definition
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    minHeight: 52,
  },
  activePill: {
    position: 'absolute',
    top: 0,
    width: 32,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 4,
    letterSpacing: 0.1,
  },
  tabLabelActive: {
    fontWeight: '700',
  },
  badge: {
    position: 'absolute',
    right: -10,
    top: -5,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: 'bold',
  },
});
