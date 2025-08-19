import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useColorScheme } from '../../hooks/useColorScheme';

interface DividerProps {
  style?: ViewStyle;
  marginVertical?: number;
}

export function Divider({ style, marginVertical = 16 }: DividerProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const dividerStyles = [
    styles.base,
    {
      backgroundColor: colors.border,
      marginVertical,
    },
    style,
  ];

  return <View style={dividerStyles} />;
}

const styles = StyleSheet.create({
  base: {
    height: 1,
    flex: 1,
    backgroundColor: '#E1E5E9',
  },
});
