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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';

const SignUpScreen = ({ navigation }: { navigation: any }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { signup, authLoading, authError } = useStore();

  const handleSignUp = async () => {
    if (!fullName || !phone || !email || !password) return;
    try {
      await signup(fullName, phone, email, password);
      navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
    } catch {
      // authError already set in store
    }
  };

  const getInputStyle = (fieldName: string) => [
    styles.inputContainer,
    focusedField === fieldName && styles.inputContainerFocused,
  ];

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
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={28} color={COLORS.secondary} />
          </TouchableOpacity>

          {/* Heading */}
          <Text style={styles.heading}>Sign Up With Email</Text>

          {authError && (
            <Text style={styles.errorText}>{authError}</Text>
          )}

          {/* Full Name Input */}
          <View style={getInputStyle('fullName')}>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor={COLORS.grayDark}
              value={fullName}
              onChangeText={setFullName}
              onFocus={() => setFocusedField('fullName')}
              onBlur={() => setFocusedField(null)}
              autoCapitalize="words"
              editable={!authLoading}
            />
          </View>

          {/* Phone Number Input */}
          <View style={getInputStyle('phone')}>
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              placeholderTextColor={COLORS.grayDark}
              value={phone}
              onChangeText={setPhone}
              onFocus={() => setFocusedField('phone')}
              onBlur={() => setFocusedField(null)}
              keyboardType="phone-pad"
              editable={!authLoading}
            />
          </View>

          {/* Email Input */}
          <View style={getInputStyle('email')}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={COLORS.grayDark}
              value={email}
              onChangeText={setEmail}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!authLoading}
            />
          </View>

          {/* Password Input */}
          <View style={getInputStyle('password')}>
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={COLORS.grayDark}
              value={password}
              onChangeText={setPassword}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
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

          {/* Sign Up Button */}
          <TouchableOpacity
            style={[styles.signUpButton, authLoading && styles.signUpButtonDisabled]}
            onPress={handleSignUp}
            activeOpacity={0.8}
            disabled={authLoading}
          >
            {authLoading ? (
              <ActivityIndicator size="small" color={COLORS.white} />
            ) : (
              <Text style={styles.signUpButtonText}>Sign Up</Text>
            )}
          </TouchableOpacity>

          {/* Terms Text */}
          <Text style={styles.termsText}>
            By signing up, you agree to our{' '}
            <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>.
          </Text>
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
  backButton: {
    alignSelf: 'flex-start',
    padding: SPACING.sm,
    marginTop: SPACING.sm,
  },
  heading: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.secondary,
    textAlign: 'center',
    marginTop: SPACING.xl,
    marginBottom: SPACING.xxxl,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONTS.sizes.sm,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  inputContainer: {
    borderBottomWidth: 1.5,
    borderBottomColor: COLORS.grayMedium,
    marginBottom: SPACING.xl,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputContainerFocused: {
    borderBottomColor: COLORS.primary,
    borderBottomWidth: 2,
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
  signUpButton: {
    backgroundColor: COLORS.black,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.xxl,
  },
  signUpButtonDisabled: {
    opacity: 0.7,
  },
  signUpButtonText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
  },
  termsText: {
    textAlign: 'center',
    color: COLORS.grayDark,
    fontSize: FONTS.sizes.sm,
    lineHeight: 18,
    paddingHorizontal: SPACING.lg,
  },
  termsLink: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});

export default SignUpScreen;
