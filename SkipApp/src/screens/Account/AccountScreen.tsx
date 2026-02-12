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

const MENU_ITEMS_LOGGED_IN = [
  { icon: 'person-outline', label: 'Personal Information', route: 'PersonalInfo' },
  { icon: 'location-outline', label: 'Addresses', route: 'Addresses' },
  { icon: 'card-outline', label: 'Payment Methods', route: 'Payment' },
  { icon: 'gift-outline', label: 'Gift Cards', route: 'GiftCard' },
  { icon: 'star-outline', label: 'Skip Rewards', route: 'Rewards' },
  { icon: 'pricetag-outline', label: 'Promotions', route: 'Promotions' },
  { icon: 'help-circle-outline', label: 'Need Help?', route: 'Help' },
  { icon: 'settings-outline', label: 'Settings', route: 'Settings' },
];

const AccountScreen = ({ navigation }: { navigation: any }) => {
  const { isAuthenticated, user } = useStore();

  const renderLoggedOutView = () => (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Area with Gradient Background */}
      <View style={styles.headerArea}>
        <View style={styles.headerTopRow}>
          <Text style={styles.headerTitle}>My Skip</Text>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={24} color={COLORS.grayDark} />
          </View>
        </View>

        <Text style={styles.headerDescription}>
          Get access to made-for-you offers, partner promos, and other ways to get
          rewarded. Log in to start collecting Points now!{' '}
          <Text style={styles.learnMoreText}>Learn more</Text>
        </Text>

        {/* Log In Button */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate('Auth', { screen: 'Login' })}
        >
          <Text style={styles.loginButtonText}>Log In</Text>
        </TouchableOpacity>

        {/* Sign Up Button */}
        <TouchableOpacity
          style={styles.signupButton}
          onPress={() => navigation.navigate('Auth', { screen: 'Signup' })}
        >
          <Text style={styles.signupButtonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  const renderLoggedInView = () => (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Logged In Header */}
      <View style={styles.loggedInHeader}>
        <View style={styles.headerTopRow}>
          <Text style={styles.headerTitle}>My Skip</Text>
          <View style={styles.avatarCircleLoggedIn}>
            <Text style={styles.avatarInitial}>
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </Text>
          </View>
        </View>

        <Text style={styles.userName}>{user?.name}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
      </View>

      {/* Menu List */}
      <View style={styles.menuSection}>
        {MENU_ITEMS_LOGGED_IN.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.route)}
          >
            <View style={styles.menuItemLeft}>
              <Ionicons
                name={item.icon as any}
                size={22}
                color={COLORS.black}
              />
              <Text style={styles.menuItemLabel}>{item.label}</Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={COLORS.grayDark}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Log Out */}
      <TouchableOpacity style={styles.logoutButton}>
        <Ionicons name="log-out-outline" size={22} color={COLORS.error} />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      {isAuthenticated ? renderLoggedInView() : renderLoggedOutView()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxxl,
  },
  headerArea: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.xxxl,
    paddingBottom: SPACING.xxxl,
    borderBottomLeftRadius: BORDER_RADIUS.xxl,
    borderBottomRightRadius: BORDER_RADIUS.xxl,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  headerTitle: {
    fontSize: FONTS.sizes.title,
    fontWeight: '700',
    color: COLORS.black,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.grayMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCircleLoggedIn: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.white,
  },
  headerDescription: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    lineHeight: 22,
    marginBottom: SPACING.xxl,
  },
  learnMoreText: {
    color: COLORS.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  loginButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  signupButton: {
    backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  signupButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.black,
  },
  loggedInHeader: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.xxxl,
    paddingBottom: SPACING.xxl,
    borderBottomLeftRadius: BORDER_RADIUS.xxl,
    borderBottomRightRadius: BORDER_RADIUS.xxl,
  },
  userName: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: SPACING.xs,
  },
  userEmail: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
  },
  menuSection: {
    paddingTop: SPACING.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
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
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.xl,
    marginTop: SPACING.lg,
  },
  logoutText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.error,
  },
});

export default AccountScreen;
