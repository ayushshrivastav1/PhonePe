import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii, Typography } from '../theme';
import { AppIcon } from './AppIcon';

interface ServiceTileProps {
  label: string;
  iconName?: string;
  iconColor?: string;
  customIcon?: React.ReactNode;
  badgeText?: string;
  badgeColor?: string;
  onPress: () => void;
}

export const ServiceTile: React.FC<ServiceTileProps> = React.memo(
  ({ label, iconName = 'zap', iconColor = '#FFFFFF', customIcon, badgeText, badgeColor, onPress }) => {
    const { colors, settings } = useDemoState();
    const scale = useRef(new Animated.Value(1)).current;

    const animateTo = (toValue: number) => {
      if (settings.reduceMotion) return;
      Animated.spring(scale, {
        toValue,
        useNativeDriver: true,
        speed: 45,
        bounciness: 6,
      }).start();
    };

    return (
      <Pressable
        style={styles.wrapper}
        onPress={onPress}
        onPressIn={() => animateTo(0.93)}
        onPressOut={() => animateTo(1)}
      >
        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.border,
              transform: [{ scale }],
            },
          ]}
        >
          {customIcon ? customIcon : <AppIcon name={iconName} size={27} color={iconColor} strokeWidth={2} />}
          {badgeText ? (
            <View style={[styles.badge, { backgroundColor: badgeColor ?? colors.gold }]}>
              <Text style={styles.badgeText}>{badgeText}</Text>
            </View>
          ) : null}
        </Animated.View>
        <Text style={[styles.label, { color: colors.textPrimary }]} numberOfLines={2}>
          {label}
        </Text>
      </Pressable>
    );
  }
);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    height: 54,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
    position: 'relative',
  },
  label: {
    ...Typography.tileLabel,
    fontSize: 11.5,
  },
  badge: {
    position: 'absolute',
    bottom: -4,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 8.5,
    fontWeight: '800',
    color: '#111827',
  },
});
