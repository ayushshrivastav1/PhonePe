import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface BankLogoProps {
  initials: string;
  color: string;
  size?: number;
  withOuterRing?: boolean;
}

export const BankLogo: React.FC<BankLogoProps> = React.memo(
  ({ initials, color, size = 44, withOuterRing = false }) => {
    const innerSize = withOuterRing ? size - 14 : size;
    const inner = (
      <View
        style={[
          styles.inner,
          {
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
            backgroundColor: color,
          },
        ]}
      >
        <Text style={[styles.text, { fontSize: Math.max(10, innerSize * 0.34) }]}>{initials}</Text>
      </View>
    );

    if (!withOuterRing) return inner;

    return (
      <View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}
      >
        {inner}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  ring: {
    backgroundColor: '#17171B',
    borderWidth: 1.5,
    borderColor: '#3A3A44',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '800',
    letterSpacing: -0.3,
  },
});
