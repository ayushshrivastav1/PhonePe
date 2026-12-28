import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Colors, Radii } from '../theme';

interface DemoBadgeProps {
  label?: string;
  variant?: 'subtle' | 'solid' | 'light';
  style?: ViewStyle;
}

export const DemoBadge: React.FC<DemoBadgeProps> = React.memo(
  ({ label = 'DEMO', variant = 'subtle', style }) => {
    const containerStyle =
      variant === 'solid'
        ? styles.solid
        : variant === 'light'
          ? styles.light
          : styles.subtle;
    const textStyle =
      variant === 'solid'
        ? styles.solidText
        : variant === 'light'
          ? styles.lightText
          : styles.subtleText;

    return (
      <View style={[styles.base, containerStyle, style]}>
        <Text style={[styles.text, textStyle]}>{label}</Text>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radii.pill,
    alignSelf: 'flex-start',
    borderWidth: 1,
  },
  subtle: {
    backgroundColor: Colors.warningBg,
    borderColor: Colors.warningBorder,
  },
  solid: {
    backgroundColor: Colors.warning,
    borderColor: Colors.warning,
  },
  light: {
    backgroundColor: '#FEF3C7',
    borderColor: '#F59E0B',
  },
  text: {
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  subtleText: {
    color: Colors.warning,
  },
  solidText: {
    color: '#111827',
  },
  lightText: {
    color: '#92400E',
  },
});
