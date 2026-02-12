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

const FEEDBACK_OPTIONS = [
  'Friendly greeting',
  'Very polite',
  'Above and beyond',
  'Followed instructions',
];

const FeedbackScreen = ({ navigation }: { navigation: any }) => {
  const { activeOrder } = useStore();
  const courierName = activeOrder?.courierName || 'Rohit';

  const [thumbsSelection, setThumbsSelection] = useState<'up' | 'down' | null>(null);
  const [selectedFeedback, setSelectedFeedback] = useState<string[]>([]);
  const [showTooltip, setShowTooltip] = useState(true);

  const toggleFeedbackOption = (option: string) => {
    setSelectedFeedback((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={26} color={COLORS.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Feedback</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="receipt-outline" size={22} color={COLORS.black} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Delivery Banner */}
        <View style={styles.deliveryBanner}>
          <View style={styles.deliveryPhoto}>
            <Ionicons name="image-outline" size={32} color={COLORS.grayDark} />
          </View>
          <TouchableOpacity style={styles.deliveryInfoRow}>
            <View style={styles.deliveryStatusRow}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
              <Text style={styles.deliveryStatusText}>
                Contactless order delivered
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.grayDark} />
          </TouchableOpacity>
        </View>

        {/* Courier Feedback Section */}
        <View style={styles.courierSection}>
          <Text style={styles.sectionTitle}>
            How was your food courier
          </Text>
          <Text style={styles.courierName}>{courierName}?</Text>

          {/* Thumbs Up / Thumbs Down */}
          <View style={styles.thumbsContainer}>
            <TouchableOpacity
              style={[
                styles.thumbButton,
                thumbsSelection === 'up' && styles.thumbButtonActive,
              ]}
              onPress={() => setThumbsSelection('up')}
            >
              <Ionicons
                name="thumbs-up"
                size={32}
                color={thumbsSelection === 'up' ? COLORS.white : COLORS.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.thumbButton,
                thumbsSelection === 'down' && styles.thumbButtonActive,
              ]}
              onPress={() => setThumbsSelection('down')}
            >
              <Ionicons
                name="thumbs-down"
                size={32}
                color={thumbsSelection === 'down' ? COLORS.white : COLORS.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Chat with Courier */}
          <TouchableOpacity style={styles.chatButton}>
            <Ionicons name="chatbubble-outline" size={20} color={COLORS.primary} />
            <Text style={styles.chatButtonText}>Chat with Courier</Text>
          </TouchableOpacity>
        </View>

        {/* Feedback Options (shown after thumbs up) */}
        {thumbsSelection === 'up' && (
          <View style={styles.feedbackOptionsSection}>
            <Text style={styles.feedbackOptionsTitle}>
              What was great about {courierName}?
            </Text>
            {FEEDBACK_OPTIONS.map((option) => {
              const isSelected = selectedFeedback.includes(option);
              return (
                <TouchableOpacity
                  key={option}
                  style={styles.feedbackOptionRow}
                  onPress={() => toggleFeedbackOption(option)}
                >
                  <View
                    style={[
                      styles.checkbox,
                      isSelected && styles.checkboxSelected,
                    ]}
                  >
                    {isSelected && (
                      <Ionicons name="checkmark" size={16} color={COLORS.white} />
                    )}
                  </View>
                  <Text style={styles.feedbackOptionText}>{option}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* Skip to Order Feedback Link */}
        <TouchableOpacity style={styles.skipLink}>
          <Text style={styles.skipLinkText}>Skip To Order Feedback</Text>
          <Ionicons name="arrow-forward" size={18} color={COLORS.primary} />
        </TouchableOpacity>
      </ScrollView>

      {/* Tooltip / Banner */}
      {showTooltip && (
        <View style={styles.tooltipBanner}>
          <View style={styles.tooltipContent}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={20}
              color={COLORS.primary}
            />
            <Text style={styles.tooltipText}>
              You can chat with your courier here after the order is completed.
            </Text>
          </View>
          <TouchableOpacity
            style={styles.tooltipDismiss}
            onPress={() => setShowTooltip(false)}
          >
            <Ionicons name="close" size={18} color={COLORS.grayDark} />
          </TouchableOpacity>
        </View>
      )}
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
  headerButton: {
    padding: SPACING.xs,
  },
  headerTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.black,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxxl,
  },
  deliveryBanner: {
    backgroundColor: COLORS.gray,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  deliveryPhoto: {
    height: 160,
    backgroundColor: COLORS.grayMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deliveryInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
  },
  deliveryStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  deliveryStatusText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.success,
  },
  courierSection: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    color: COLORS.black,
    textAlign: 'center',
  },
  courierName: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: SPACING.xxl,
  },
  thumbsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xxl,
    marginBottom: SPACING.xxl,
  },
  thumbButton: {
    width: 72,
    height: 72,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.discount,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbButtonActive: {
    backgroundColor: COLORS.primary,
  },
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
  },
  chatButtonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.primary,
  },
  feedbackOptionsSection: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.xxl,
  },
  feedbackOptionsTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: SPACING.lg,
  },
  feedbackOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    gap: SPACING.md,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 2,
    borderColor: COLORS.grayMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  feedbackOptionText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
  },
  skipLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginHorizontal: SPACING.lg,
  },
  skipLinkText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.primary,
  },
  tooltipBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  tooltipContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  tooltipText: {
    flex: 1,
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    lineHeight: 18,
  },
  tooltipDismiss: {
    padding: SPACING.xs,
    marginLeft: SPACING.sm,
  },
});

export default FeedbackScreen;
