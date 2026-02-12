import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';

const WelcomeScreen = ({ navigation }: { navigation: any }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo Section */}
        <View style={styles.logoSection}>
          <View style={styles.logoRow}>
            <Text style={styles.logoText}>SK</Text>
            <Ionicons
              name="leaf-outline"
              size={36}
              color={COLORS.white}
              style={styles.leafIcon}
            />
            <Text style={styles.logoText}>P</Text>
          </View>
          <Text style={styles.tagline}>Skip to the Good Part</Text>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.getStartedButton}
            onPress={() => navigation.navigate('CreateAccount')}
            activeOpacity={0.8}
          >
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.7}
          >
            <Text style={styles.loginText}>
              Already have an account?{' '}
              <Text style={styles.loginLink}>Log in</Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] })}
            activeOpacity={0.7}
            style={styles.guestButton}
          >
            <Text style={styles.guestText}>Browse as Guest</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.xxxl + 10,
  },
  logoSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 52,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: COLORS.white,
    letterSpacing: 2,
  },
  leafIcon: {
    marginHorizontal: -2,
    marginBottom: 4,
  },
  tagline: {
    fontSize: FONTS.sizes.xl,
    color: COLORS.white,
    marginTop: SPACING.md,
    fontWeight: '400',
  },
  bottomSection: {
    alignItems: 'center',
  },
  getStartedButton: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    width: '100%',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  getStartedText: {
    color: COLORS.black,
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
  },
  loginText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.md,
  },
  loginLink: {
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  guestButton: {
    marginTop: SPACING.lg,
  },
  guestText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: FONTS.sizes.sm,
    textDecorationLine: 'underline',
  },
});

export default WelcomeScreen;
