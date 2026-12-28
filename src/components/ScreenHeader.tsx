import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, HelpCircle } from 'lucide-react-native';
import { useDemoState } from '../hooks/DemoStateContext';
import { Spacing } from '../theme';

interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  showHelp?: boolean;
  onHelpPress?: () => void;
  rightSlot?: React.ReactNode;
  backgroundColor?: string;
  tintColor?: string;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = React.memo(
  ({
    title,
    subtitle,
    onBack,
    showHelp = true,
    onHelpPress,
    rightSlot,
    backgroundColor = 'transparent',
    tintColor,
  }) => {
    const { colors } = useDemoState();
    const fg = tintColor ?? colors.textPrimary;

    return (
      <View style={[styles.container, { backgroundColor }]}>
        <View style={styles.left}>
          {onBack ? (
            <TouchableOpacity
              onPress={onBack}
              hitSlop={10}
              style={styles.iconBtn}
              accessibilityLabel="Go back"
            >
              <ArrowLeft size={23} color={fg} strokeWidth={2.2} />
            </TouchableOpacity>
          ) : null}
          {title ? (
            <View style={styles.titleWrap}>
              <Text style={[styles.title, { color: fg }]} numberOfLines={1}>
                {title}
              </Text>
              {subtitle ? (
                <Text
                  style={[styles.subtitle, { color: tintColor ? 'rgba(255,255,255,0.82)' : colors.textSecondary }]}
                  numberOfLines={1}
                >
                  {subtitle}
                </Text>
              ) : null}
            </View>
          ) : null}
        </View>
        <View style={styles.right}>
          {rightSlot}
          {showHelp ? (
            <TouchableOpacity
              onPress={onHelpPress}
              hitSlop={10}
              style={styles.helpBtn}
              accessibilityLabel="Help"
            >
              <HelpCircle size={22} color={fg} strokeWidth={1.8} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 10,
    minHeight: 52,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  iconBtn: {
    padding: 4,
    marginLeft: -4,
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 11.5,
    marginTop: 1,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  helpBtn: {
    padding: 2,
  },
});
