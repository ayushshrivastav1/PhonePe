import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Check, Gamepad2, Gift, Megaphone, Plane, ShoppingBag } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { Colors, Radii, Spacing } from '../theme';
import { BankLogo, DemoBadge } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'BalanceResult'>;

const SPONSORED_APPS = [
  { id: 'sp1', name: 'QuickMart', color: '#EA580C', icon: ShoppingBag },
  { id: 'sp2', name: 'GamesHub', color: '#16A34A', icon: Gamepad2 },
  { id: 'sp3', name: 'Rewards', color: '#7C3AED', icon: Gift },
  { id: 'sp4', name: 'TravelGo', color: '#0284C7', icon: Plane },
];

export const BalanceResultScreen: React.FC<Props> = ({ navigation, route }) => {
  const { bankName, maskedAccount, balance } = route.params;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <View style={styles.topBadgeWrap}>
          <DemoBadge label="SYNTHETIC DEMO BALANCE" />
        </View>

        <View style={styles.checkCircle}>
          <Check size={52} color="#FFFFFF" strokeWidth={3.5} />
        </View>

        <Text style={styles.title}>{'Available Balance fetched\nsuccessfully'}</Text>

        <View style={styles.bankRow}>
          <BankLogo initials={bankName.slice(0, 2).toUpperCase()} color="#1D4ED8" size={26} />
          <Text style={styles.bankLabel}>
            {bankName} - {maskedAccount.slice(-4)}
          </Text>
        </View>

        <Text style={styles.balLabel}>Demo Balance</Text>
        <Text style={styles.balanceValue}>
          ₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </Text>

        <Text style={styles.sponsoredTitle}>DEMO LINKS</Text>
        <View style={styles.sponsoredRow}>
          {SPONSORED_APPS.map((app) => {
            const Icon = app.icon;
            return (
              <TouchableOpacity
                key={app.id}
                style={styles.appItem}
                onPress={() => navigation.navigate('OffersRewards')}
              >
                <View style={[styles.appIcon, { backgroundColor: app.color }]}>
                  <Icon size={24} color="#FFFFFF" />
                </View>
                <Text style={styles.appName}>{app.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Purple promo card matching IMG_1c6a63e4.jpg */}
        <LinearGradient
          colors={['#7E22CE', '#4C1D95']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.promoBanner}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.promoBig}>{'FASTEST\n₹200 DEMO BONUS!'}</Text>
            <Text style={styles.promoSmall}>
              Explore demo referrals & scratch cards inside Offers.
            </Text>
            <TouchableOpacity
              style={styles.inviteBtn}
              onPress={() => navigation.navigate('OffersRewards')}
            >
              <Text style={styles.inviteBtnText}>Explore Now ›</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.megaphoneBox}>
            <Megaphone size={42} color="#FDE047" strokeWidth={1.8} />
          </View>
        </LinearGradient>
      </View>

      <TouchableOpacity
        style={styles.doneBar}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('MainTabs')}
      >
        <Text style={styles.doneText}>DONE</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: 14,
  },
  topBadgeWrap: {
    marginBottom: 18,
  },
  checkCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#2E8B3D',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  title: {
    fontSize: 21,
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 27,
  },
  bankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 18,
  },
  bankLabel: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#E4E4E7',
  },
  balLabel: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 18,
  },
  balanceValue: {
    fontSize: 34,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 4,
    letterSpacing: -0.5,
  },
  sponsoredTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
    letterSpacing: 1.2,
    marginTop: 28,
    marginBottom: 16,
  },
  sponsoredRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 6,
    marginBottom: 24,
  },
  appItem: {
    alignItems: 'center',
    gap: 6,
  },
  appIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontSize: 11.5,
    color: '#D4D4D8',
  },
  promoBanner: {
    width: '100%',
    borderRadius: Radii.xl,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  promoBig: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FDE047',
    fontStyle: 'italic',
    lineHeight: 24,
  },
  promoSmall: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 6,
    lineHeight: 17,
  },
  inviteBtn: {
    backgroundColor: '#FDE047',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  inviteBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#3B0764',
  },
  megaphoneBox: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBar: {
    height: 56,
    backgroundColor: '#18181B',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneText: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.textPurple,
    letterSpacing: 0.8,
  },
});
