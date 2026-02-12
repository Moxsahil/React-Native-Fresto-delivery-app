import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';
import { Address } from '../../types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAP_HEIGHT = SCREEN_HEIGHT * 0.45;

const ADDRESS_TAGS = ['Home', 'Work', 'Other'] as const;
type AddressTag = (typeof ADDRESS_TAGS)[number];

const LocationPickerScreen = ({ navigation }: { navigation: any }) => {
  const { setCurrentAddress, addAddress, addresses } = useStore();
  const mapRef = useRef<MapView>(null);

  // Location state
  const [region, setRegion] = useState<Region>({
    latitude: 43.6544,
    longitude: -79.3882,
    latitudeDelta: 0.005,
    longitudeDelta: 0.005,
  });
  const [isLoadingLocation, setIsLoadingLocation] = useState(true);
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);
  const [detectedAddress, setDetectedAddress] = useState('Detecting address...');
  const [detectedCity, setDetectedCity] = useState('');
  const [locationError, setLocationError] = useState<string | null>(null);

  // Form state
  const [houseDetails, setHouseDetails] = useState('');
  const [selectedTag, setSelectedTag] = useState<AddressTag>('Home');
  const [customTagName, setCustomTagName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Geocode state for building the address
  const [geocodedData, setGeocodedData] = useState<Location.LocationGeocodedAddress | null>(null);

  // Debounce timer ref
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Detect user location on mount
  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setLocationError('Location permission denied. You can drag the map to select your address.');
          setIsLoadingLocation(false);
          return;
        }

        const position = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const newRegion: Region = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        };

        setRegion(newRegion);
        mapRef.current?.animateToRegion(newRegion, 500);
        await reverseGeocode(position.coords.latitude, position.coords.longitude);
      } catch (err) {
        setLocationError('Could not detect location. Drag the map to select.');
      } finally {
        setIsLoadingLocation(false);
      }
    })();
  }, []);

  const reverseGeocode = useCallback(async (lat: number, lng: number) => {
    setIsReverseGeocoding(true);
    try {
      const [result] = await Location.reverseGeocodeAsync({
        latitude: lat,
        longitude: lng,
      });

      if (result) {
        setGeocodedData(result);
        const street = [result.streetNumber, result.street].filter(Boolean).join(' ');
        setDetectedAddress(street || `${lat.toFixed(4)}, ${lng.toFixed(4)}`);
        setDetectedCity(
          [result.city || result.subregion, result.region, result.postalCode]
            .filter(Boolean)
            .join(', ')
        );
      } else {
        setDetectedAddress(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
        setDetectedCity('');
        setGeocodedData(null);
      }
    } catch {
      setDetectedAddress(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
      setDetectedCity('');
      setGeocodedData(null);
    } finally {
      setIsReverseGeocoding(false);
    }
  }, []);

  const handleRegionChangeComplete = useCallback(
    (newRegion: Region) => {
      setRegion(newRegion);

      // Debounce reverse geocoding
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      debounceTimer.current = setTimeout(() => {
        reverseGeocode(newRegion.latitude, newRegion.longitude);
      }, 400);
    },
    [reverseGeocode]
  );

  const handleRecenter = async () => {
    try {
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const newRegion: Region = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      };
      mapRef.current?.animateToRegion(newRegion, 500);
    } catch {
      // Silently fail — user can drag manually
    }
  };

  const handleSave = () => {
    setIsSaving(true);

    const tagLabel =
      selectedTag === 'Other' && customTagName.trim()
        ? customTagName.trim()
        : selectedTag;

    const address: Address = {
      id: `loc-${Date.now()}`,
      street: detectedAddress,
      city: geocodedData?.city || geocodedData?.subregion || '',
      province: geocodedData?.region || '',
      postalCode: geocodedData?.postalCode || '',
      aptUnit: houseDetails.trim() || undefined,
      latitude: region.latitude,
      longitude: region.longitude,
      label: tagLabel,
    };

    // Check for duplicate coordinates
    const isDuplicate = addresses.some(
      (a) =>
        a.latitude &&
        Math.abs(a.latitude - region.latitude) < 0.001 &&
        a.longitude &&
        Math.abs(a.longitude - region.longitude) < 0.001
    );

    if (!isDuplicate) {
      addAddress(address);
    }
    setCurrentAddress(address);

    // Navigate back to home
    navigation.navigate('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Map Section */}
        <View style={styles.mapSection}>
          <MapView
            ref={mapRef}
            style={styles.map}
            initialRegion={region}
            onRegionChangeComplete={handleRegionChangeComplete}
            showsUserLocation
            showsMyLocationButton={false}
            showsCompass={false}
          />

          {/* Center Pin (always at center of map) */}
          <View style={styles.centerPin} pointerEvents="none">
            <Ionicons name="location" size={44} color={COLORS.primary} />
            <View style={styles.pinShadow} />
          </View>

          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.black} />
          </TouchableOpacity>

          {/* Recenter Button */}
          <TouchableOpacity
            style={styles.recenterButton}
            onPress={handleRecenter}
            activeOpacity={0.8}
          >
            <Ionicons name="locate" size={22} color={COLORS.primary} />
          </TouchableOpacity>

          {/* Loading Overlay */}
          {isLoadingLocation && (
            <View style={styles.mapLoadingOverlay}>
              <ActivityIndicator size="large" color={COLORS.primary} />
              <Text style={styles.mapLoadingText}>Detecting your location...</Text>
            </View>
          )}
        </View>

        {/* Bottom Sheet Form */}
        <View style={styles.bottomSheet}>
          {/* Handle */}
          <View style={styles.handleBar}>
            <View style={styles.handle} />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.formContent}
            keyboardShouldPersistTaps="handled"
          >
            {/* Detected Address */}
            <View style={styles.addressPreview}>
              <View style={styles.addressPreviewIcon}>
                <Ionicons name="location" size={20} color={COLORS.primary} />
              </View>
              <View style={styles.addressPreviewText}>
                <View style={styles.addressRow}>
                  <Text style={styles.addressStreet} numberOfLines={1}>
                    {detectedAddress}
                  </Text>
                  {isReverseGeocoding && (
                    <ActivityIndicator size="small" color={COLORS.primary} style={{ marginLeft: 8 }} />
                  )}
                </View>
                {detectedCity ? (
                  <Text style={styles.addressCity} numberOfLines={1}>
                    {detectedCity}
                  </Text>
                ) : null}
              </View>
              <TouchableOpacity style={styles.changeButton}>
                <Text style={styles.changeButtonText}>CHANGE</Text>
              </TouchableOpacity>
            </View>

            {/* Location Error */}
            {locationError && (
              <View style={styles.errorRow}>
                <Ionicons name="alert-circle" size={16} color={COLORS.error} />
                <Text style={styles.errorText}>{locationError}</Text>
              </View>
            )}

            {/* House Details */}
            <Text style={styles.fieldLabel}>House / Flat / Block No.</Text>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. Flat 4B, Block C, Tower 2"
              placeholderTextColor={COLORS.grayDark}
              value={houseDetails}
              onChangeText={setHouseDetails}
            />

            {/* Address Tag */}
            <Text style={styles.fieldLabel}>Save as</Text>
            <View style={styles.tagRow}>
              {ADDRESS_TAGS.map((tag) => {
                const isActive = selectedTag === tag;
                const iconName =
                  tag === 'Home'
                    ? 'home'
                    : tag === 'Work'
                    ? 'briefcase'
                    : 'pricetag';
                return (
                  <TouchableOpacity
                    key={tag}
                    style={[styles.tagChip, isActive && styles.tagChipActive]}
                    onPress={() => setSelectedTag(tag)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={iconName as keyof typeof Ionicons.glyphMap}
                      size={16}
                      color={isActive ? COLORS.white : COLORS.secondary}
                    />
                    <Text style={[styles.tagChipText, isActive && styles.tagChipTextActive]}>
                      {tag}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Custom Tag Name */}
            {selectedTag === 'Other' && (
              <>
                <Text style={styles.fieldLabel}>Enter tag name</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. Gym, Partner's Place"
                  placeholderTextColor={COLORS.grayDark}
                  value={customTagName}
                  onChangeText={setCustomTagName}
                />
              </>
            )}

            {/* Save Button */}
            <TouchableOpacity
              style={[
                styles.saveButton,
                (!detectedAddress || detectedAddress === 'Detecting address...') &&
                  styles.saveButtonDisabled,
              ]}
              onPress={handleSave}
              disabled={
                isSaving || !detectedAddress || detectedAddress === 'Detecting address...'
              }
              activeOpacity={0.8}
            >
              {isSaving ? (
                <ActivityIndicator size="small" color={COLORS.white} />
              ) : (
                <Text style={styles.saveButtonText}>Save Address & Proceed</Text>
              )}
            </TouchableOpacity>
          </ScrollView>
        </View>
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

  /* ---- Map ---- */
  mapSection: {
    height: MAP_HEIGHT,
    position: 'relative',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  centerPin: {
    position: 'absolute',
    top: MAP_HEIGHT / 2 - 44,
    left: SCREEN_WIDTH / 2 - 22,
    alignItems: 'center',
  },
  pinShadow: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.2)',
    marginTop: -4,
  },
  backButton: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  recenterButton: {
    position: 'absolute',
    bottom: SPACING.lg,
    right: SPACING.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  mapLoadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapLoadingText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    marginTop: SPACING.md,
  },

  /* ---- Bottom Sheet ---- */
  bottomSheet: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    marginTop: -SPACING.lg,
    elevation: 8,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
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
  formContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },

  /* ---- Address Preview ---- */
  addressPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  addressPreviewIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF3E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  addressPreviewText: {
    flex: 1,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressStreet: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.secondary,
    flexShrink: 1,
  },
  addressCity: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginTop: 2,
  },
  changeButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  changeButtonText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    color: COLORS.primary,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
    backgroundColor: '#FFF0F0',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  errorText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.error,
    flex: 1,
  },

  /* ---- Form Fields ---- */
  fieldLabel: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.grayDark,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    fontSize: FONTS.sizes.md,
    color: COLORS.black,
    marginBottom: SPACING.xl,
    backgroundColor: COLORS.gray,
  },

  /* ---- Tags ---- */
  tagRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.xxl,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  tagChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tagChipText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  tagChipTextActive: {
    color: COLORS.white,
  },

  /* ---- Save Button ---- */
  saveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.xl,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.sm,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default LocationPickerScreen;
