import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Bell,
  ChevronRight,
  CreditCard,
  Gift,
  Landmark,
  LogOut,
  QrCode,
  RefreshCw,
  Settings,
  ShieldCheck,
} from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { DEMO_CONFIG } from '../constants/demoConfig';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Radii, Spacing } from '../theme';
import { DemoBadge, ScreenHeader } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { linkedBanks } = useDemoState();

  const items = [
    {
      label: 'Payment Methods',
      sub: `${linkedBanks.length} linked demo bank accounts`,
      icon: Landmark,
      color: '#60A5FA',
      onPress: () => navigation.navigate('CheckBalance'),
    },
    {
      label: 'My Demo QR Code',
      sub: DEMO_CONFIG.user.handle,
      icon: QrCode,
      color: '#C084FC',
      onPress: () =>
        Alert.alert('Demo QR Handle', `${DEMO_CONFIG.user.handle}\n\nThis is a synthetic demo handle.`),
    },
    {
      label: 'Offers & Rewards',
      sub: 'Scratch cards & demo cashback coupons',
      icon: Gift,
      color: '#F472B6',
      onPress: () => navigation.navigate('OffersRewards'),
    },
    {
      label: 'Autopay & Cards',
      sub: 'Manage simulated recurring mandates',
      icon: CreditCard,
      color: '#38BDF8',
      onPress: () => navigation.navigate('CheckBalance'),
    },
    {
      label: 'Bill Reminders',
      sub: 'View alerts and due reminders',
      icon: Bell,
      color: '#FBBF24',
      onPress: () => navigation.navigate('MainTabs', { screen: 'Alerts' }),
    },
    {
      label: 'Demo PIN Setup',
      sub: 'Preview ID or card PIN setup flow',
      icon: RefreshCw,
      color: '#34D399',
      onPress: () => navigation.navigate('SetPinMethod'),
    },
    {
      label: 'Settings & Preferences',
      sub: 'Performance, notifications, language',
      icon: Settings,
      color: '#A1A1AA',
      onPress: () => navigation.navigate('Settings'),
    },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Profile"
        onBack={() => navigation.goBack()}
        rightSlot={<DemoBadge label="DEMO" />}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* User card */}
        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{DEMO_CONFIG.user.initials}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{DEMO_CONFIG.user.name}</Text>
            <Text style={styles.phone}>{DEMO_CONFIG.user.phone}</Text>
            <Text style={styles.handle}>{DEMO_CONFIG.user.handle}</Text>
          </View>
        </View>

        {/* Menu card */}
        <View style={styles.menuCard}>
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity
                key={item.label}
                style={[styles.menuRow, idx === items.length - 1 && { borderBottomWidth: 0 }]}
                onPress={item.onPress}
              >
                <View style={styles.iconBox}>
                  <Icon size={20} color={item.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <Text style={styles.menuSub}>{item.sub}</Text>
                </View>
                <ChevronRight size={19} color={Colors.textMuted} />
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.safeBanner}>
          <ShieldCheck size={18} color={Colors.success} />
          <Text style={styles.safeText}>{DEMO_CONFIG.disclaimerShort}</Text>
        </View>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => Alert.alert('Demo Mode', 'You are exploring PayDemo without signing in.')}
        >
          <LogOut size={18} color={Colors.danger} />
          <Text style={styles.logoutText}>Reset Demo Session</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    padding: Spacing.lg,
    gap: 14,
    paddingBottom: 28,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryTintBg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.primaryTintBorder,
    padding: 16,
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.avatarYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  phone: {
    fontSize: 13,
    color: '#E4E4E7',
    marginTop: 2,
  },
  handle: {
    fontSize: 12,
    color: '#C4B5FD',
    marginTop: 2,
  },
  menuCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    fontSize: 14.5,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  menuSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  safeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.successBg,
    borderRadius: Radii.md,
    padding: 12,
    borderWidth: 1,
    borderColor: '#166534',
  },
  safeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#86EFAC',
    flex: 1,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: Radii.md,
    backgroundColor: Colors.dangerBg,
    borderWidth: 1,
    borderColor: '#7F1D1D',
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FCA5A5',
  },
});
