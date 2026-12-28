import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell, Clock, Home, Search } from 'lucide-react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { useDemoState } from '../hooks/DemoStateContext';

const QrScanGlyph: React.FC = () => (
  <Svg width={26} height={26} viewBox="0 0 26 26">
    <Path d="M3 8 V5 A2 2 0 0 1 5 3 H8 M18 3 H21 A2 2 0 0 1 23 5 V8 M23 18 V21 A2 2 0 0 1 21 23 H18 M8 23 H5 A2 2 0 0 1 3 21 V18" stroke="#FFFFFF" strokeWidth={2.2} strokeLinecap="round" fill="none" />
    <Rect x={7.5} y={7.5} width={4.2} height={4.2} rx={0.8} stroke="#FFFFFF" strokeWidth={1.7} fill="none" />
    <Rect x={14.3} y={7.5} width={4.2} height={4.2} rx={0.8} stroke="#FFFFFF" strokeWidth={1.7} fill="none" />
    <Rect x={7.5} y={14.3} width={4.2} height={4.2} rx={0.8} stroke="#FFFFFF" strokeWidth={1.7} fill="none" />
    <Rect x={14.3} y={14.3} width={2} height={2} fill="#FFFFFF" />
    <Rect x={16.7} y={16.7} width={2} height={2} fill="#FFFFFF" />
  </Svg>
);

export const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();
  const { unreadAlertsCount, colors, themeMode } = useDemoState();

  const renderTab = (
    routeName: 'Home' | 'Search' | 'Alerts' | 'History',
    label: string,
    index: number
  ) => {
    const isFocused = state.index === index;
    const activeColor = themeMode === 'dark' ? '#FFFFFF' : colors.primaryDeep;
    const color = isFocused ? activeColor : colors.textSecondary;
    const onPress = () => {
      const event = navigation.emit({
        type: 'tabPress',
        target: state.routes[index].key,
        canPreventDefault: true,
      });
      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(routeName);
      }
    };

    return (
      <TouchableOpacity
        key={routeName}
        style={styles.tabItem}
        onPress={onPress}
        activeOpacity={0.75}
      >
        <View style={styles.iconWrap}>
          {routeName === 'Home' && <Home size={22} color={color} fill={isFocused ? color : 'none'} />}
          {routeName === 'Search' && <Search size={22} color={color} strokeWidth={isFocused ? 2.6 : 1.9} />}
          {routeName === 'Alerts' && (
            <>
              <Bell size={22} color={color} strokeWidth={isFocused ? 2.4 : 1.8} />
              {unreadAlertsCount > 0 ? (
                <View style={[styles.badge, { backgroundColor: colors.success, borderColor: colors.bgTabBar }]}>
                  <Text style={styles.badgeText}>{unreadAlertsCount > 9 ? '9+' : unreadAlertsCount}</Text>
                </View>
              ) : null}
            </>
          )}
          {routeName === 'History' && <Clock size={22} color={color} strokeWidth={isFocused ? 2.5 : 1.8} />}
        </View>
        <Text style={[styles.label, { color, fontWeight: isFocused ? '700' : '500' }]}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: colors.bgTabBar,
          borderTopColor: colors.border,
          paddingBottom: Math.max(insets.bottom, 6),
        },
      ]}
    >
      <View style={styles.bar}>
        {renderTab('Home', 'Home', 0)}
        {renderTab('Search', 'Search', 1)}
        <View style={styles.qrSlot}>
          <TouchableOpacity
            style={[styles.qrButton, { backgroundColor: colors.primary }]}
            activeOpacity={0.85}
            accessibilityLabel="Scan any QR"
            onPress={() => {
              const parent = navigation.getParent();
              if (parent) parent.navigate('ScanQR');
            }}
          >
            <QrScanGlyph />
          </TouchableOpacity>
        </View>
        {renderTab('Alerts', 'Alerts', 2)}
        {renderTab('History', 'History', 3)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
    paddingHorizontal: 6,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  iconWrap: {
    position: 'relative',
    marginBottom: 3,
  },
  label: {
    fontSize: 11,
  },
  qrSlot: {
    width: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#8522EE',
    shadowOpacity: 0.45,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -7,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#052E16',
  },
});
