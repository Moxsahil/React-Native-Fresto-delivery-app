import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ScrollView,
  ActivityIndicator,
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { Address } from '../types';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface AddressBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  onUseCurrentLocation: () => void;
  onAddNewAddress: () => void;
  onSelectAddress: (address: Address) => void;
  onDeleteAddress: (addressId: string) => void;
  addresses: Address[];
  currentAddressId: string;
  isDetectingLocation: boolean;
  locationError: string | null;
}

const AddressBottomSheet: React.FC<AddressBottomSheetProps> = ({
  visible,
  onClose,
  onUseCurrentLocation,
  onAddNewAddress,
  onSelectAddress,
  onDeleteAddress,
  addresses,
  currentAddressId,
  isDetectingLocation,
  locationError,
}) => {
  const handleDelete = (addressId: string, street: string) => {
    Alert.alert(
      'Delete Address',
      `Are you sure you want to delete "${street}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDeleteAddress(addressId),
        },
      ]
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>

      <View style={styles.sheetContainer}>
        {/* Drag handle */}
        <View style={styles.handleBar}>
          <View style={styles.handle} />
        </View>

        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Choose delivery address</Text>
          <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="close" size={24} color={COLORS.secondary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Use Current Location */}
          <TouchableOpacity
            style={styles.actionRow}
            onPress={onUseCurrentLocation}
            disabled={isDetectingLocation}
            activeOpacity={0.7}
          >
            <View style={styles.actionIconContainer}>
              {isDetectingLocation ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : (
                <Ionicons name="navigate" size={20} color={COLORS.primary} />
              )}
            </View>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionTitle}>
                {isDetectingLocation ? 'Detecting location...' : 'Use current location'}
              </Text>
              <Text style={styles.actionSubtitle}>Using GPS</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.grayDark} />
          </TouchableOpacity>

          {/* Location Error */}
          {locationError && (
            <View style={styles.errorRow}>
              <Ionicons name="alert-circle" size={16} color={COLORS.error} />
              <Text style={styles.errorText}>{locationError}</Text>
            </View>
          )}

          {/* Add New Address */}
          <TouchableOpacity
            style={styles.actionRow}
            onPress={onAddNewAddress}
            activeOpacity={0.7}
          >
            <View style={styles.actionIconContainer}>
              <Ionicons name="add-circle-outline" size={20} color={COLORS.primary} />
            </View>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionTitle}>Add new address</Text>
              <Text style={styles.actionSubtitle}>Enter address manually</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.grayDark} />
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Saved Addresses Header */}
          <Text style={styles.sectionLabel}>SAVED ADDRESSES</Text>

          {/* Saved Addresses List */}
          {addresses.map((address) => {
            const isSelected = address.id === currentAddressId;
            return (
              <TouchableOpacity
                key={address.id}
                style={[styles.addressRow, isSelected && styles.addressRowSelected]}
                onPress={() => onSelectAddress(address)}
                activeOpacity={0.7}
              >
                <View style={styles.addressIconContainer}>
                  <Ionicons
                    name={
                      address.label === 'Current Location'
                        ? 'navigate'
                        : address.label === 'Home'
                        ? 'home'
                        : address.label === 'Work'
                        ? 'briefcase'
                        : 'location'
                    }
                    size={20}
                    color={isSelected ? COLORS.primary : COLORS.grayDark}
                  />
                </View>

                <View style={styles.addressDetails}>
                  {address.label && (
                    <Text style={[styles.addressLabel, isSelected && styles.addressLabelSelected]}>
                      {address.label}
                    </Text>
                  )}
                  <Text style={styles.addressStreet} numberOfLines={1}>
                    {address.street}
                    {address.aptUnit ? ` #${address.aptUnit}` : ''}
                  </Text>
                  <Text style={styles.addressCity} numberOfLines={1}>
                    {[address.city, address.province, address.postalCode]
                      .filter(Boolean)
                      .join(', ')}
                  </Text>
                </View>

                <View style={styles.addressActions}>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={22} color={COLORS.primary} />
                  )}
                  {addresses.length > 1 && (
                    <TouchableOpacity
                      onPress={() => handleDelete(address.id, address.street)}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      style={styles.deleteButton}
                    >
                      <Ionicons name="trash-outline" size={18} color={COLORS.grayDark} />
                    </TouchableOpacity>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}

          {/* Bottom spacing */}
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
  },
  sheetContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    maxHeight: SCREEN_HEIGHT * 0.65,
    paddingBottom: SPACING.xl,
  },
  handleBar: {
    alignItems: 'center',
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.grayMedium,
    borderRadius: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.secondary,
  },
  scrollContent: {
    flexGrow: 0,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  actionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF3E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  actionSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginTop: 2,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.md,
    gap: SPACING.sm,
  },
  errorText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.error,
    flex: 1,
  },
  divider: {
    height: 8,
    backgroundColor: COLORS.gray,
  },
  sectionLabel: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    color: COLORS.grayDark,
    letterSpacing: 1,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  addressRowSelected: {
    backgroundColor: '#FFF8F0',
  },
  addressIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  addressDetails: {
    flex: 1,
  },
  addressLabel: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    color: COLORS.grayDark,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  addressLabelSelected: {
    color: COLORS.primary,
  },
  addressStreet: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  addressCity: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginTop: 2,
  },
  addressActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  deleteButton: {
    padding: SPACING.xs,
  },
});

export default AddressBottomSheet;
