import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useGoogleAuth } from '../../hooks/useGoogleAuth';
import { useStore } from '../../store/useStore';

const CreateAccountScreen = ({ navigation }: { navigation: any }) => {
  const { authLoading, authError } = useStore();
  const { promptAsync, isReady } = useGoogleAuth(() => {
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  });

  const handleGoogleSignIn = async () => {
    if (!isReady) return;
    try {
      await promptAsync();
    } catch {
      Alert.alert('Error', 'Google sign-in could not be started.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Close Button */}
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={28} color={COLORS.secondary} />
        </TouchableOpacity>

        {/* Illustration Placeholder */}
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationCircle}>
            <Ionicons
              name="person-add-outline"
              size={48}
              color={COLORS.primary}
            />
          </View>
        </View>

        {/* Heading */}
        <Text style={styles.heading}>Create Your Account</Text>

        {/* Social Login Row */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={[styles.socialButton, styles.appleBg]}>
            <Ionicons name="logo-apple" size={24} color={COLORS.white} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.socialButton, styles.facebookBg]}>
            <Ionicons name="logo-facebook" size={24} color={COLORS.white} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.socialButton, styles.googleBg]}
            onPress={handleGoogleSignIn}
            disabled={authLoading}
          >
            {authLoading ? (
              <ActivityIndicator size="small" color={COLORS.white} />
            ) : (
              <Ionicons name="logo-google" size={24} color={COLORS.white} />
            )}
          </TouchableOpacity>
        </View>

        {authError && (
          <Text style={styles.errorText}>{authError}</Text>
        )}

        {/* OR Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Sign Up With Email Button */}
        <TouchableOpacity
          style={styles.emailButton}
          onPress={() => navigation.navigate('SignUp')}
          activeOpacity={0.8}
        >
          <Text style={styles.emailButtonText}>Sign Up With Email</Text>
        </TouchableOpacity>

        {/* Already Have Account */}
        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already Have An Account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>Log In</Text>
          </TouchableOpacity>
        </View>

        {/* Legal Text */}
        <Text style={styles.legalText}>
          By creating an account, you agree to our{' '}
          <Text style={styles.legalLink}>Terms of Service</Text> and{' '}
          <Text style={styles.legalLink}>Privacy Policy</Text>.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.xxxl,
  },
  closeButton: {
    alignSelf: 'flex-start',
    padding: SPACING.sm,
    marginTop: SPACING.sm,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginTop: SPACING.xxl,
    marginBottom: SPACING.xxl,
  },
  illustrationCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.gray,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.grayMedium,
  },
  heading: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.secondary,
    textAlign: 'center',
    marginBottom: SPACING.xxl,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.xl,
    marginBottom: SPACING.xxl,
  },
  socialButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appleBg: {
    backgroundColor: COLORS.black,
  },
  facebookBg: {
    backgroundColor: '#1877F2',
  },
  googleBg: {
    backgroundColor: '#DB4437',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.grayMedium,
  },
  dividerText: {
    marginHorizontal: SPACING.lg,
    color: COLORS.grayDark,
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
  },
  emailButton: {
    borderWidth: 2,
    borderColor: COLORS.secondary,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  emailButtonText: {
    color: COLORS.secondary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  loginText: {
    color: COLORS.grayDark,
    fontSize: FONTS.sizes.md,
  },
  loginLink: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
  },
  legalText: {
    textAlign: 'center',
    color: COLORS.grayDark,
    fontSize: FONTS.sizes.sm,
    lineHeight: 18,
    paddingHorizontal: SPACING.lg,
  },
  legalLink: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONTS.sizes.sm,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
});

export default CreateAccountScreen;
