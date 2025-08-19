import React from 'react';
import {
    ActivityIndicator,
    Platform,
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    ViewStyle,
} from 'react-native';
import { Colors } from '../../constants/Colors';
import { useColorScheme } from '../../hooks/useColorScheme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
}: ButtonProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const buttonStyles = [
    styles.base,
    styles[size],
    styles[variant],
    {
      backgroundColor: getBackgroundColor(variant, colors, disabled),
      borderColor: getBorderColor(variant, colors, disabled),
    },
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${size}Text`],
    {
      color: getTextColor(variant, colors, disabled),
    },
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={getTextColor(variant, colors, disabled)}
        />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

function getBackgroundColor(
  variant: string,
  colors: any,
  disabled: boolean
): string {
  if (disabled) return colors.surfaceSecondary;
  
  switch (variant) {
    case 'primary':
      return colors.primary;
    case 'secondary':
      return colors.surface;
    case 'ghost':
      return 'transparent';
    default:
      return colors.primary;
  }
}

function getBorderColor(
  variant: string,
  colors: any,
  disabled: boolean
): string {
  if (disabled) return colors.borderSecondary;
  
  switch (variant) {
    case 'primary':
      return colors.primary;
    case 'secondary':
      return colors.border;
    case 'ghost':
      return 'transparent';
    default:
      return colors.primary;
  }
}

function getTextColor(
  variant: string,
  colors: any,
  disabled: boolean
): string {
  if (disabled) return colors.textTertiary;
  
  switch (variant) {
    case 'primary':
      return colors.textInverse;
    case 'secondary':
      return colors.text;
    case 'ghost':
      return colors.primary;
    default:
      return colors.textInverse;
  }
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderWidth: 1.5,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  
  // Size variants
  small: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    minHeight: 44,
  },
  medium: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    minHeight: 52,
  },
  large: {
    paddingHorizontal: 28,
    paddingVertical: 18,
    minHeight: 56,
  },
  
  // Variant styles
  primary: {},
  secondary: {},
  ghost: {},
  
  // Text sizes
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  smallText: {
    fontSize: 15,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 17,
  },
  
  disabled: {
    opacity: 0.6,
  },
});
