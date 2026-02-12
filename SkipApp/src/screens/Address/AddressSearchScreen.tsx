import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { Address } from '../../types';

interface AddressSuggestion {
  id: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
}

const MOCK_SUGGESTIONS: AddressSuggestion[] = [
  {
    id: '1',
    street: '380 University Avenue',
    city: 'Toronto',
    province: 'ON',
    postalCode: 'M5G 1S5',
  },
  {
    id: '2',
    street: '380 University Avenue West',
    city: 'Windsor',
    province: 'ON',
    postalCode: 'N9A 5S7',
  },
  {
    id: '3',
    street: '380 University Avenue',
    city: 'Charlottetown',
    province: 'PE',
    postalCode: 'C1A 4M9',
  },
  {
    id: '4',
    street: '380 University Avenue West',
    city: 'Waterloo',
    province: 'ON',
    postalCode: 'N2L 3G1',
  },
  {
    id: '5',
    street: '380 University Avenue',
    city: 'Edmonton',
    province: 'AB',
    postalCode: 'T6G 2E1',
  },
];

const AddressSearchScreen = ({ navigation }: { navigation: any }) => {
  const [searchText, setSearchText] = useState('');

  const handleLocate = () => {
    navigation.navigate('LocationPicker');
  };

  const filteredSuggestions = searchText.trim().length > 0
    ? MOCK_SUGGESTIONS.filter((suggestion) => {
        const fullAddress = `${suggestion.street}, ${suggestion.city}, ${suggestion.province}`.toLowerCase();
        return fullAddress.includes(searchText.toLowerCase());
      })
    : [];

  const handleSelectAddress = (suggestion: AddressSuggestion) => {
    const address: Address = {
      id: suggestion.id,
      street: suggestion.street,
      city: suggestion.city,
      province: suggestion.province,
      postalCode: suggestion.postalCode,
    };
    navigation.navigate('AddressConfirm', { address });
  };

  const renderSuggestionItem = ({ item, index }: { item: AddressSuggestion; index: number }) => (
    <TouchableOpacity
      style={[
        styles.suggestionItem,
        index < filteredSuggestions.length - 1 && styles.suggestionItemBorder,
      ]}
      onPress={() => handleSelectAddress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.suggestionIconContainer}>
        <Ionicons name="location-outline" size={20} color={COLORS.grayDark} />
      </View>
      <View style={styles.suggestionTextContainer}>
        <Text style={styles.suggestionStreet}>{item.street}</Text>
        <Text style={styles.suggestionCity}>
          {item.city}, {item.province}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={28} color={COLORS.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Address</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <Ionicons
            name="navigate-outline"
            size={20}
            color={COLORS.grayDark}
            style={styles.searchIconLeft}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Enter your address"
            placeholderTextColor={COLORS.grayDark}
            value={searchText}
            onChangeText={setSearchText}
            autoFocus
            returnKeyType="search"
          />
          <TouchableOpacity
            style={styles.searchIconRight}
            onPress={handleLocate}
            activeOpacity={0.7}
          >
            <Ionicons name="locate" size={20} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Autocomplete Suggestions */}
      {filteredSuggestions.length > 0 && (
        <View style={styles.suggestionsContainer}>
          <FlatList
            data={filteredSuggestions}
            renderItem={renderSuggestionItem}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          />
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
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
  },
  headerSpacer: {
    width: 40,
  },
  searchContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    height: 48,
  },
  searchIconLeft: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
    paddingVertical: 0,
  },
  searchIconRight: {
    marginLeft: SPACING.sm,
    padding: SPACING.xs,
  },
  suggestionsContainer: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  suggestionItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  suggestionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.gray,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  suggestionTextContainer: {
    flex: 1,
  },
  suggestionStreet: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 2,
  },
  suggestionCity: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
  },
});

export default AddressSearchScreen;
