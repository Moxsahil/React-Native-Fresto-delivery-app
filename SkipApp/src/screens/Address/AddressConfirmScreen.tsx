import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { Address } from '../../types';
import { useStore } from '../../store/useStore';

const AddressConfirmScreen = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const { address } = route.params as { address: Address };
  const setCurrentAddress = useStore((state) => state.setCurrentAddress);
  const addAddress = useStore((state) => state.addAddress);

  const [aptUnit, setAptUnit] = useState(address.aptUnit || '');
  const [deliveryInstructions, setDeliveryInstructions] = useState(
    address.deliveryInstructions || ''
  );

  // Modal states
  const [showAptModal, setShowAptModal] = useState(false);
  const [showInstructionsModal, setShowInstructionsModal] = useState(false);

  // Temp values for modals
  const [tempAptUnit, setTempAptUnit] = useState('');
  const [tempInstructions, setTempInstructions] = useState('');

  const fullAddress = `${address.street}, ${address.city}, ${address.province} ${address.postalCode}`;

  const handleSaveAddress = () => {
    const updatedAddress: Address = {
      ...address,
      id: address.id || `addr-${Date.now()}`,
      aptUnit: aptUnit || undefined,
      deliveryInstructions: deliveryInstructions || undefined,
    };
    setCurrentAddress(updatedAddress);
    addAddress(updatedAddress);
    navigation.navigate('HomeTabs');
  };

  const handleOpenAptModal = () => {
    setTempAptUnit(aptUnit);
    setShowAptModal(true);
  };

  const handleSaveAptUnit = () => {
    setAptUnit(tempAptUnit.trim());
    setShowAptModal(false);
  };

  const handleOpenInstructionsModal = () => {
    setTempInstructions(deliveryInstructions);
    setShowInstructionsModal(true);
  };

  const handleSaveInstructions = () => {
    setDeliveryInstructions(tempInstructions.trim());
    setShowInstructionsModal(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.gray} />

      {/* Map Placeholder Area */}
      <View style={styles.mapContainer}>
        <Text style={styles.mapPlaceholderText}>Map View</Text>

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.black} />
        </TouchableOpacity>

        {/* Orange Pin Marker */}
        <View style={styles.pinContainer}>
          <Ionicons name="location" size={40} color={COLORS.primary} />
        </View>

        {/* Edit Pin Location */}
        <TouchableOpacity style={styles.editPinButton} activeOpacity={0.7}>
          <Text style={styles.editPinText}>Edit Pin Location</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Card */}
      <View style={styles.bottomCard}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.bottomCardContent}
        >
          {/* Address Section */}
          <Text style={styles.sectionLabel}>Address</Text>

          {/* GPS Indicator */}
          {address.label === 'Current Location' && (
            <View style={styles.gpsIndicator}>
              <Ionicons name="navigate" size={14} color={COLORS.success} />
              <Text style={styles.gpsIndicatorText}>Detected via GPS</Text>
            </View>
          )}

          {/* Address Row */}
          <View style={styles.infoRow}>
            <View style={styles.infoRowIconLeft}>
              <Ionicons name="navigate-outline" size={20} color={COLORS.black} />
            </View>
            <Text style={styles.infoRowText} numberOfLines={2}>
              {fullAddress}
            </Text>
            <View style={styles.infoRowIconRight}>
              <Ionicons name="locate-outline" size={20} color={COLORS.grayDark} />
            </View>
          </View>

          {/* Add Apt / Unit Number Row */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={handleOpenAptModal}
            activeOpacity={0.7}
          >
            <View style={styles.infoRowIconLeft}>
              <Ionicons name="business-outline" size={20} color={COLORS.black} />
            </View>
            {aptUnit ? (
              <>
                <Text style={styles.infoRowText}>Apt / Unit: {aptUnit}</Text>
                <View style={styles.infoRowIconRight}>
                  <Ionicons name="pencil-outline" size={18} color={COLORS.grayDark} />
                </View>
              </>
            ) : (
              <>
                <View style={styles.infoRowTextContainer}>
                  <Text style={styles.infoRowLabel}>Add Apt / Unit Number</Text>
                  <Text style={styles.infoRowPlaceholder}>Tap to add</Text>
                </View>
                <View style={styles.infoRowIconRight}>
                  <Ionicons name="add" size={22} color={COLORS.grayDark} />
                </View>
              </>
            )}
          </TouchableOpacity>

          {/* Add Delivery Instructions Row */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={handleOpenInstructionsModal}
            activeOpacity={0.7}
          >
            <View style={styles.infoRowIconLeft}>
              <Ionicons name="walk-outline" size={20} color={COLORS.black} />
            </View>
            {deliveryInstructions ? (
              <>
                <Text style={styles.infoRowText} numberOfLines={2}>
                  {deliveryInstructions}
                </Text>
                <View style={styles.infoRowIconRight}>
                  <Ionicons name="pencil-outline" size={18} color={COLORS.grayDark} />
                </View>
              </>
            ) : (
              <>
                <View style={styles.infoRowTextContainer}>
                  <Text style={styles.infoRowLabel}>Add Delivery Instructions</Text>
                  <Text style={styles.infoRowPlaceholder}>Tap to add</Text>
                </View>
                <View style={styles.infoRowIconRight}>
                  <Ionicons name="add" size={22} color={COLORS.grayDark} />
                </View>
              </>
            )}
          </TouchableOpacity>
        </ScrollView>

        {/* Save Address Button */}
        <View style={styles.saveButtonContainer}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSaveAddress}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>Save Address</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Apt / Unit Modal */}
      <Modal
        visible={showAptModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowAptModal(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setShowAptModal(false)}
          />
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add apt / unit number</Text>

            <Text style={styles.modalInputLabel}>Apt / Unit Number</Text>
            <View style={styles.modalInputWrapper}>
              <Ionicons
                name="business-outline"
                size={20}
                color={COLORS.grayDark}
                style={styles.modalInputIconLeft}
              />
              <TextInput
                style={styles.modalInput}
                value={tempAptUnit}
                onChangeText={setTempAptUnit}
                placeholder="Enter apt / unit number"
                placeholderTextColor={COLORS.grayDark}
                autoFocus
              />
              {tempAptUnit.length > 0 && (
                <TouchableOpacity
                  onPress={() => setTempAptUnit('')}
                  style={styles.modalInputClear}
                >
                  <Ionicons
                    name="close-circle"
                    size={20}
                    color={COLORS.grayDark}
                  />
                </TouchableOpacity>
              )}
            </View>
            <Text style={styles.modalHelperText}>e.g. 15F, Unit # 123</Text>

            <TouchableOpacity
              style={styles.modalSaveButton}
              onPress={handleSaveAptUnit}
              activeOpacity={0.8}
            >
              <Text style={styles.modalSaveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Delivery Instructions Modal */}
      <Modal
        visible={showInstructionsModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowInstructionsModal(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setShowInstructionsModal(false)}
          />
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add delivery instructions</Text>

            <Text style={styles.modalInputLabel}>Delivery Instructions</Text>
            <View
              style={[styles.modalInputWrapper, styles.modalInputWrapperMultiline]}
            >
              <TextInput
                style={[styles.modalInput, styles.modalInputMultiline]}
                value={tempInstructions}
                onChangeText={setTempInstructions}
                placeholder="Enter delivery instructions"
                placeholderTextColor={COLORS.grayDark}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                autoFocus
              />
            </View>
            <Text style={styles.modalHelperText}>
              e.g. Leave at backdoor, buzz code #, floor
            </Text>

            <TouchableOpacity
              style={styles.modalSaveButton}
              onPress={handleSaveInstructions}
              activeOpacity={0.8}
            >
              <Text style={styles.modalSaveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray,
  },
  // Map Area
  mapContainer: {
    flex: 1,
    backgroundColor: COLORS.gray,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  mapPlaceholderText: {
    fontSize: FONTS.sizes.xl,
    color: COLORS.grayDark,
    fontWeight: '500',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? SPACING.lg : SPACING.xl,
    left: SPACING.lg,
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  pinContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editPinButton: {
    position: 'absolute',
    bottom: SPACING.xl,
  },
  editPinText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  // Bottom Card
  bottomCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    paddingTop: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
    maxHeight: '50%',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
  },
  bottomCardContent: {
    paddingBottom: SPACING.md,
  },
  sectionLabel: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: SPACING.lg,
  },
  gpsIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
    marginTop: -SPACING.sm,
  },
  gpsIndicatorText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.success,
  },
  // Info Rows
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  infoRowIconLeft: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  infoRowText: {
    flex: 1,
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    fontWeight: '500',
  },
  infoRowTextContainer: {
    flex: 1,
  },
  infoRowLabel: {
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    fontWeight: '600',
    marginBottom: 2,
  },
  infoRowPlaceholder: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayDark,
  },
  infoRowIconRight: {
    marginLeft: SPACING.sm,
  },
  // Save Button
  saveButtonContainer: {
    paddingVertical: SPACING.lg,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  // Modals
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: COLORS.overlay,
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xxl,
    paddingBottom: Platform.OS === 'ios' ? SPACING.xxxl + SPACING.lg : SPACING.xxxl,
  },
  modalTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: SPACING.xxl,
  },
  modalInputLabel: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: SPACING.sm,
  },
  modalInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.md,
    height: 48,
  },
  modalInputWrapperMultiline: {
    height: 100,
    alignItems: 'flex-start',
    paddingVertical: SPACING.md,
  },
  modalInputIconLeft: {
    marginRight: SPACING.sm,
  },
  modalInput: {
    flex: 1,
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
    paddingVertical: 0,
  },
  modalInputMultiline: {
    height: '100%',
    textAlignVertical: 'top',
  },
  modalInputClear: {
    marginLeft: SPACING.sm,
    padding: SPACING.xs,
  },
  modalHelperText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xxl,
  },
  modalSaveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSaveButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default AddressConfirmScreen;
