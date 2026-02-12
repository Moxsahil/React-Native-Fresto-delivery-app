import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';
import { useGoogleAuth } from '../../hooks/useGoogleAuth';

const LoginScreen = ({ navigation }: { navigation: any }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, authLoading, authError, clearAuthError } = useStore();

  const { promptAsync, isReady } = useGoogleAuth(() => {
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  });

  const handleLogin = async () => {
    if (!email || !password) return;
    try {
      await login(email, password);
      navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
    } catch {
      // authError already set in store
    }
  };

  const handleGoogleSignIn = async () => {
    if (!isReady) return;
    clearAuthError();
    try {
      await promptAsync();
    } catch {
      Alert.alert('Error', 'Google sign-in could not be started.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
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
                name="phone-portrait-outline"
                size={48}
                color={COLORS.primary}
              />
            </View>
          </View>

          {/* Heading */}
          <Text style={styles.heading}>Log In To Skip</Text>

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

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or login with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={COLORS.grayDark}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!authLoading}
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={COLORS.grayDark}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              editable={!authLoading}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={22}
                color={COLORS.grayDark}
              />
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.loginButton, authLoading && styles.loginButtonDisabled]}
            onPress={handleLogin}
            activeOpacity={0.8}
            disabled={authLoading}
          >
            {authLoading ? (
              <ActivityIndicator size="small" color={COLORS.white} />
            ) : (
              <Text style={styles.loginButtonText}>Log In</Text>
            )}
          </TouchableOpacity>

          {/* Recover Password */}
          <TouchableOpacity style={styles.recoverContainer}>
            <Text style={styles.recoverText}>Recover Password?</Text>
          </TouchableOpacity>

          {/* Sign Up Link */}
          <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>Need An Account? </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('CreateAccount')}
            >
              <Text style={styles.signUpLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  flex: {
    flex: 1,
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
    marginTop: SPACING.xl,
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
    marginBottom: SPACING.lg,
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
  errorText: {
    color: COLORS.error,
    fontSize: FONTS.sizes.sm,
    textAlign: 'center',
    marginBottom: SPACING.lg,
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
    marginHorizontal: SPACING.md,
    color: COLORS.grayDark,
    fontSize: FONTS.sizes.md,
  },
  inputContainer: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayMedium,
    marginBottom: SPACING.xl,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: FONTS.sizes.lg,
    color: COLORS.secondary,
    paddingVertical: SPACING.md,
  },
  eyeIcon: {
    padding: SPACING.sm,
  },
  loginButton: {
    backgroundColor: COLORS.black,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
  },
  recoverContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  recoverText: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    color: COLORS.grayDark,
    fontSize: FONTS.sizes.md,
  },
  signUpLink: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
  },
});

export default LoginScreen;
