import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';

interface MenuRow {
  icon?: string;
  label: string;
  rightLabel?: string;
  showChevron: boolean;
  route?: string;
}

const MENU_ITEMS: MenuRow[] = [
  { icon: 'log-in-outline', label: 'Login', showChevron: false, route: 'Login' },
  { icon: 'person-outline', label: 'Create Account', showChevron: false, route: 'Signup' },
  { icon: 'gift-outline', label: 'Buy Gift Card', showChevron: true, route: 'GiftCard' },
  { icon: 'help-circle-outline', label: 'Need Help?', showChevron: true, route: 'Help' },
  { icon: 'moon-outline', label: 'Dark Mode', rightLabel: 'Off', showChevron: true, route: 'DarkMode' },
];

const FOOTER_LINKS: MenuRow[] = [
  { label: 'Terms Of Service', showChevron: false },
  { label: 'Privacy Policy', showChevron: false },
  { label: 'FAQs', showChevron: false },
];

const YourAccountScreen = ({ navigation }: { navigation: any }) => {
  const store = useStore();

  const handleMenuPress = (item: MenuRow) => {
    if (item.route) {
      navigation.navigate(item.route);
    }
  };

  const renderMenuItem = (item: MenuRow, index: number) => (
    <TouchableOpacity
      key={index}
      style={styles.menuItem}
      onPress={() => handleMenuPress(item)}
    >
      <View style={styles.menuItemLeft}>
        {item.icon && (
          <Ionicons
            name={item.icon as any}
            size={22}
            color={COLORS.black}
          />
        )}
        <Text style={[styles.menuItemLabel, !item.icon && styles.menuItemLabelNoIcon]}>
          {item.label}
        </Text>
      </View>
      <View style={styles.menuItemRight}>
        {item.rightLabel && (
          <Text style={styles.menuItemRightLabel}>{item.rightLabel}</Text>
        )}
        {item.showChevron && (
          <Ionicons name="chevron-forward" size={20} color={COLORS.grayDark} />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Account</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Menu Items */}
        <View style={styles.menuSection}>
          {MENU_ITEMS.map((item, index) => renderMenuItem(item, index))}
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Footer Links */}
        <View style={styles.footerSection}>
          {FOOTER_LINKS.map((item, index) => renderMenuItem(item, index))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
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
  },
  backButton: {
    padding: SPACING.xs,
  },
  headerTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.black,
  },
  headerSpacer: {
    width: 32,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxxl,
  },
  menuSection: {
    paddingTop: SPACING.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.lg,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  menuItemLabel: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
  },
  menuItemLabelNoIcon: {
    marginLeft: 0,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  menuItemRightLabel: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
  },
  divider: {
    height: 8,
    backgroundColor: COLORS.gray,
    marginVertical: SPACING.sm,
  },
  footerSection: {
    paddingTop: SPACING.sm,
  },
});

export default YourAccountScreen;
