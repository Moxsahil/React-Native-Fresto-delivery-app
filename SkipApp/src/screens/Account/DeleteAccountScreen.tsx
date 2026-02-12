import React, { useState } from 'react';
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

const DELETION_REASONS = [
  'No longer use this service',
  'Unreliable',
  'Privacy concerns',
  'Too expensive',
  'Too many ads',
  'Security concerns',
  'Using another service',
  'Possess multiple accounts',
  'Order issues',
  'Personal reasons',
  'Technical issues',
  'Address out of delivery zone',
  'Other',
];

const BULLET_ITEMS = [
  'Skip Credits',
  'Skip Rewards bonus points',
  'Account details',
  'Order history',
];

const DeleteAccountScreen = ({ navigation }: { navigation: any }) => {
  const store = useStore();
  const [selectedReasons, setSelectedReasons] = useState<string[]>([]);

  const toggleReason = (reason: string) => {
    setSelectedReasons((prev) =>
      prev.includes(reason)
        ? prev.filter((r) => r !== reason)
        : [...prev, reason]
    );
  };

  const handleDelete = () => {
    // Delete account logic placeholder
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
        <Text style={styles.headerTitle}>Delete Account</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Warning Section */}
        <View style={styles.warningSection}>
          <Text style={styles.warningText}>
            By deleting your Skip account, you will lose access to:
          </Text>

          <View style={styles.bulletList}>
            {BULLET_ITEMS.map((item, index) => (
              <View key={index} style={styles.bulletRow}>
                <View style={styles.bulletDot} />
                <Text style={styles.bulletText}>{item}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.warningNote}>
            Once your account is deleted, you will not be able to retrieve any
            balances lost.
          </Text>
        </View>

        {/* Reason Selection Section */}
        <View style={styles.reasonSection}>
          <Text style={styles.reasonTitle}>
            Please let us know why you're deleting your SkipTheDishes account.
            Select all that apply:
          </Text>

          <View style={styles.chipGrid}>
            {DELETION_REASONS.map((reason) => {
              const isSelected = selectedReasons.includes(reason);
              return (
                <TouchableOpacity
                  key={reason}
                  style={[
                    styles.chip,
                    isSelected && styles.chipSelected,
                  ]}
                  onPress={() => toggleReason(reason)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      isSelected && styles.chipTextSelected,
                    ]}
                  >
                    {reason}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Delete Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[
            styles.deleteButton,
            selectedReasons.length === 0 && styles.deleteButtonDisabled,
          ]}
          onPress={handleDelete}
          disabled={selectedReasons.length === 0}
        >
          <Text style={styles.deleteButtonText}>Delete my account</Text>
        </TouchableOpacity>
      </View>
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
  },
  warningSection: {
    paddingTop: SPACING.xxl,
    paddingBottom: SPACING.xl,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  warningText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  bulletList: {
    marginBottom: SPACING.lg,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    paddingLeft: SPACING.sm,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.black,
    marginRight: SPACING.md,
  },
  bulletText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
  },
  warningNote: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    lineHeight: 22,
  },
  reasonSection: {
    paddingTop: SPACING.xxl,
  },
  reasonTitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.grayMedium,
    backgroundColor: COLORS.white,
  },
  chipSelected: {
    backgroundColor: COLORS.black,
    borderColor: COLORS.black,
  },
  chipText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
  },
  chipTextSelected: {
    color: COLORS.white,
    fontWeight: '700',
  },
  bottomContainer: {
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  deleteButton: {
    backgroundColor: COLORS.error,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  deleteButtonDisabled: {
    opacity: 0.5,
  },
  deleteButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default DeleteAccountScreen;
