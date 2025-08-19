import React from 'react';
import {
    Platform,
    StyleSheet,
    View,
    ViewStyle,
} from 'react-native';
import { Colors } from '../../constants/Colors';
import { useColorScheme } from '../../hooks/useColorScheme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: 'small' | 'medium' | 'large';
}

export function Card({ children, style, padding = 'medium' }: CardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const cardStyles = [
    styles.base,
    styles[padding],
    {
      backgroundColor: colors.surface,
      borderColor: colors.border,
    },
    style,
  ];

  return <View style={cardStyles}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  
  small: {
    padding: 16,
  },
  
  medium: {
    padding: 24,
  },
  
  large: {
    padding: 32,
  },
});
