import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';

const AddAptUnitScreen = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const existingValue = route.params?.aptUnit || '';
  const [aptUnit, setAptUnit] = useState(existingValue);

  const handleSave = () => {
    navigation.navigate('AddressConfirm', {
      ...route.params,
      aptUnit: aptUnit.trim(),
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.inner}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Add apt / unit number</Text>

          <Text style={styles.inputLabel}>Apt / Unit Number</Text>
          <View style={styles.inputWrapper}>
            <Ionicons
              name="business-outline"
              size={20}
              color={COLORS.grayDark}
              style={styles.inputIconLeft}
            />
            <TextInput
              style={styles.input}
              value={aptUnit}
              onChangeText={setAptUnit}
              placeholder="Enter apt / unit number"
              placeholderTextColor={COLORS.grayDark}
              autoFocus
            />
            {aptUnit.length > 0 && (
              <TouchableOpacity
                onPress={() => setAptUnit('')}
                style={styles.inputClear}
              >
                <Ionicons name="close-circle" size={20} color={COLORS.grayDark} />
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.helperText}>e.g. 15F, Unit # 123</Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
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
  inner: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xxl,
  },
  title: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: SPACING.xxl,
  },
  inputLabel: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: SPACING.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.md,
    height: 48,
  },
  inputIconLeft: {
    marginRight: SPACING.sm,
  },
  input: {
    flex: 1,
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
    paddingVertical: 0,
  },
  inputClear: {
    marginLeft: SPACING.sm,
    padding: SPACING.xs,
  },
  helperText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginTop: SPACING.sm,
  },
  buttonContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: Platform.OS === 'ios' ? SPACING.xxxl : SPACING.xxl,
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
});

export default AddAptUnitScreen;
