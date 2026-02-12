import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  TextInput,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';

const GiftCardScreen = ({ navigation }: { navigation: any }) => {
  const store = useStore();
  const [claimCode, setClaimCode] = useState('');

  const handleRedeem = () => {
    if (claimCode.trim().length > 0) {
      // Redeem logic placeholder
    }
  };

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
        <Text style={styles.headerTitle}>Gift Cards</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.sparkleTopLeft}>
            <Ionicons name="sparkles" size={20} color={COLORS.primary} />
          </View>
          <View style={styles.sparkleTopRight}>
            <Ionicons name="sparkles" size={16} color="#26C6DA" />
          </View>
          <View style={styles.giftCardGraphic}>
            <View style={styles.giftCardInner}>
              <Ionicons name="card-outline" size={48} color={COLORS.white} />
            </View>
          </View>
          <View style={styles.sparkleBottomLeft}>
            <Ionicons name="sparkles" size={14} color="#26C6DA" />
          </View>
          <View style={styles.sparkleBottomRight}>
            <Ionicons name="sparkles" size={18} color={COLORS.primary} />
          </View>
        </View>

        {/* Title & Description */}
        <Text style={styles.title}>The Gift of Skip</Text>
        <Text style={styles.description}>
          Redeem your Skip gift card below.
        </Text>

        {/* Claim Code Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Claim code"
            placeholderTextColor={COLORS.grayDark}
            value={claimCode}
            onChangeText={setClaimCode}
            autoCapitalize="characters"
            autoCorrect={false}
          />
        </View>

        {/* Redeem Button */}
        <TouchableOpacity
          style={[
            styles.redeemButton,
            !claimCode.trim() && styles.redeemButtonDisabled,
          ]}
          onPress={handleRedeem}
          disabled={!claimCode.trim()}
        >
          <Text style={styles.redeemButtonText}>Redeem</Text>
        </TouchableOpacity>

        {/* Buy Gift Card Link */}
        <View style={styles.buyLinkContainer}>
          <Text style={styles.buyLinkText}>
            Don't have a Skip gift card?{' '}
          </Text>
          <TouchableOpacity>
            <Text style={styles.buyLinkAction}>Buy one now!</Text>
          </TouchableOpacity>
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
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.xxxl,
    alignItems: 'center',
  },
  illustrationContainer: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.xxxl,
    marginBottom: SPACING.xxl,
    position: 'relative',
  },
  giftCardGraphic: {
    width: 120,
    height: 120,
    borderRadius: BORDER_RADIUS.xxl,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  giftCardInner: {
    width: 100,
    height: 100,
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sparkleTopLeft: {
    position: 'absolute',
    top: 10,
    left: 10,
  },
  sparkleTopRight: {
    position: 'absolute',
    top: 20,
    right: 15,
  },
  sparkleBottomLeft: {
    position: 'absolute',
    bottom: 20,
    left: 25,
  },
  sparkleBottomRight: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  title: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    textAlign: 'center',
    marginBottom: SPACING.xxxl,
  },
  inputContainer: {
    width: '100%',
    marginBottom: SPACING.lg,
  },
  input: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
  },
  redeemButton: {
    width: '100%',
    backgroundColor: COLORS.black,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  redeemButtonDisabled: {
    opacity: 0.5,
  },
  redeemButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  buyLinkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  buyLinkText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
  },
  buyLinkAction: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.primary,
    textDecorationLine: 'underline',
  },
});

export default GiftCardScreen;
