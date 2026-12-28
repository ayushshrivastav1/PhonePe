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
import * as Clipboard from 'expo-clipboard';
import { LinearGradient } from 'expo-linear-gradient';
import { Copy, Gift, Sparkles } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { INITIAL_OFFERS } from '../data/mockData';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Radii, Spacing } from '../theme';
import { DemoBadge, ScreenHeader } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'OffersRewards'>;

export const OffersRewardsScreen: React.FC<Props> = ({ navigation }) => {
  const { scratchedOfferIds, revealScratchCard } = useDemoState();

  const totalCashback = INITIAL_OFFERS.filter(
    (o) => o.isScratchCard && scratchedOfferIds.includes(o.id)
  ).reduce((sum, o) => sum + (o.rewardAmount ?? 0), 0);

  const copyCode = async (code: string) => {
    await Clipboard.setStringAsync(code);
    Alert.alert('Demo Code Copied', `${code} copied (UI simulation only).`);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Offers & Rewards"
        onBack={() => navigation.goBack()}
        rightSlot={<DemoBadge label="DEMO" />}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#6D28D9', '#4C1D95']} style={styles.heroCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroEyebrow}>Total Demo Rewards Unlocked</Text>
            <Text style={styles.heroValue}>₹{totalCashback}</Text>
            <Text style={styles.heroSub}>Tap scratch cards below to reveal demo points</Text>
          </View>
          <Sparkles size={40} color="#FDE047" />
        </LinearGradient>

        <Text style={styles.sectionTitle}>Interactive Scratch Cards</Text>
        <View style={styles.scratchGrid}>
          {INITIAL_OFFERS.filter((o) => o.isScratchCard).map((offer) => {
            const revealed = scratchedOfferIds.includes(offer.id);
            return (
              <TouchableOpacity
                key={offer.id}
                style={styles.scratchCard}
                activeOpacity={0.85}
                onPress={() => revealScratchCard(offer.id)}
              >
                {revealed ? (
                  <View style={styles.revealedBody}>
                    <Gift size={26} color="#FACC15" />
                    <Text style={styles.rewardAmt}>₹{offer.rewardAmount}</Text>
                    <Text style={styles.rewardSub}>Demo Reward</Text>
                  </View>
                ) : (
                  <LinearGradient
                    colors={[offer.accent, '#312E81']}
                    style={styles.unscratchedBody}
                  >
                    <Sparkles size={28} color="#FFFFFF" />
                    <Text style={styles.tapReveal}>Tap to Reveal</Text>
                  </LinearGradient>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Demo Coupons & Offers</Text>
        {INITIAL_OFFERS.map((offer) => (
          <View key={offer.id} style={styles.couponCard}>
            <View style={{ flex: 1 }}>
              <View style={styles.tagRow}>
                <View style={[styles.tagPill, { backgroundColor: offer.accent }]}>
                  <Text style={styles.tagText}>{offer.tag}</Text>
                </View>
                <Text style={styles.expiry}>{offer.expiry}</Text>
              </View>
              <Text style={styles.couponTitle}>{offer.title}</Text>
              <Text style={styles.couponSub}>{offer.subtitle}</Text>
            </View>
            <TouchableOpacity style={styles.codeBtn} onPress={() => copyCode(offer.code)}>
              <Text style={styles.codeText}>{offer.code}</Text>
              <Copy size={13} color="#DDD6FE" />
            </TouchableOpacity>
          </View>
        ))}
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
  heroCard: {
    borderRadius: Radii.xl,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroEyebrow: {
    fontSize: 12.5,
    color: '#EDE9FE',
  },
  heroValue: {
    fontSize: 34,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 4,
  },
  heroSub: {
    fontSize: 12,
    color: '#DDD6FE',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 6,
  },
  scratchGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  scratchCard: {
    flex: 1,
    height: 126,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  unscratchedBody: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  tapReveal: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  revealedBody: {
    flex: 1,
    backgroundColor: Colors.primaryTintBg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  rewardAmt: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  rewardSub: {
    fontSize: 10.5,
    color: '#D8B4FE',
  },
  couponCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  tagPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  expiry: {
    fontSize: 10.5,
    color: Colors.textMuted,
  },
  couponTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  couponSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  codeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.primaryBright,
    backgroundColor: Colors.primaryTintBg,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: Radii.sm,
  },
  codeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#EDE9FE',
  },
});
