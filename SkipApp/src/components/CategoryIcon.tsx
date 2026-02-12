import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';

interface CategoryIconProps {
  name: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  imageSource?: ImageSourcePropType;
  onPress?: () => void;
  size?: number;
  iconColor?: string;
  backgroundColor?: string;
}

const CategoryIcon: React.FC<CategoryIconProps> = ({
  name,
  iconName,
  imageSource,
  onPress,
  size = 65,
  iconColor = COLORS.secondary,
  backgroundColor = COLORS.gray,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View
        style={[
          styles.iconCircle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor,
          },
        ]}
      >
        {imageSource ? (
          <Image source={imageSource} style={{ width: size * 0.55, height: size * 0.55 }} resizeMode="contain" />
        ) : (
          <Ionicons name={iconName!} size={size * 0.4} color={iconColor} />
        )}
      </View>
      <Text style={styles.label} numberOfLines={1}>
        {name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: SPACING.md,
    width: 75,
  },
  iconCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.secondary,
    marginTop: SPACING.sm,
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default CategoryIcon;
