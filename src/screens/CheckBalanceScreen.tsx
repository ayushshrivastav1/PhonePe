import React, { useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowRight,
  ChevronRight,
  CreditCard,
  Landmark,
  PlusCircle,
  Wallet,
} from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { BALANCE_PROMO_SLIDES } from '../data/mockData';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Radii, Spacing, Typography } from '../theme';
import { BankLogo, DemoBadge, ScreenHeader } from '../components';
import { CheckBalanceCardsArt } from '../components/IllustratedIcons';

type Props = NativeStackScreenProps<RootStackParamList, 'CheckBalance'>;

const CARD_WIDTH = Dimensions.get('window').width - 32;

export const CheckBalanceScreen: React.FC<Props> = ({ navigation }) => {
  const { linkedBanks } = useDemoState();
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader onBack={() => navigation.goBack()} onHelpPress={() => navigation.navigate('Settings')} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleRow}>
          <Text style={Typography.screenTitle}>Check Balance</Text>
          <DemoBadge label="DEMO DATA" />
        </View>

        {/* Promo Card */}
        <TouchableOpacity
          style={styles.promoCard}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('OffersRewards')}
        >
          <View style={{ flex: 1 }}>
            <View style={styles.promoTitleRow}>
              <Text style={styles.promoTitle}>Lifetime Free Credit Card</Text>
              <View style={styles.arrowCircle}>
                <ArrowRight size={13} color="#111111" strokeWidth={2.8} />
              </View>
            </View>
            <Text style={styles.promoSub}>Save 1%* on Scan & Pay (Demo Preview)</Text>
          </View>
          <CheckBalanceCardsArt />
        </TouchableOpacity>

        {/* Linked demo bank accounts */}
        {linkedBanks.map((bank) => (
          <TouchableOpacity
            key={bank.id}
            style={styles.methodRow}
            activeOpacity={0.78}
            onPress={() =>
              navigation.navigate('EnterDemoPin', {
                mode: 'balance',
                bankName: bank.bankName,
                maskedAccount: bank.maskedAccount,
                pinLength: 4,
              })
            }
          >
            <BankLogo initials={bank.initials} color={bank.color} size={36} />
            <View style={styles.methodMid}>
              <Text style={styles.methodTitle}>{bank.bankName}</Text>
              <Text style={styles.methodSub}>{bank.maskedAccount} • Demo Account</Text>
            </View>
            <Text style={styles.purpleAction}>Check</Text>
          </TouchableOpacity>
        ))}

        {/* Bank Account Add Row */}
        <TouchableOpacity
          style={styles.methodRow}
          activeOpacity={0.78}
          onPress={() => navigation.navigate('AddBankAccount')}
        >
          <View style={styles.methodIcon}>
            <Landmark size={22} color="#60A5FA" />
          </View>
          <View style={styles.methodMid}>
            <Text style={styles.methodTitle}>Bank Account</Text>
          </View>
          <Text style={styles.purpleAction}>Add Now</Text>
        </TouchableOpacity>

        {/* Demo Wallet */}
        <TouchableOpacity
          style={styles.methodRow}
          activeOpacity={0.78}
          onPress={() => navigation.navigate('OffersRewards')}
        >
          <View style={styles.methodIcon}>
            <Wallet size={22} color="#F97316" />
          </View>
          <View style={styles.methodMid}>
            <Text style={styles.methodTitle}>Demo Wallet</Text>
            <Text style={styles.methodSub}>Pay on any demo QR up to ₹2 lakh</Text>
          </View>
          <Text style={styles.purpleAction}>Activate</Text>
        </TouchableOpacity>

        {/* Demo Credit Card */}
        <TouchableOpacity
          style={styles.methodRow}
          activeOpacity={0.78}
          onPress={() => navigation.navigate('AddBankAccount')}
        >
          <View style={styles.methodIcon}>
            <CreditCard size={22} color="#38BDF8" />
          </View>
          <View style={styles.methodMid}>
            <Text style={styles.methodTitle}>RuPay Demo Credit Card</Text>
          </View>
          <Text style={styles.purpleAction}>Link Now</Text>
        </TouchableOpacity>

        {/* Add new payment method */}
        <TouchableOpacity
          style={[styles.methodRow, { borderBottomWidth: 0 }]}
          activeOpacity={0.78}
          onPress={() => navigation.navigate('AddBankAccount')}
        >
          <View style={styles.methodIcon}>
            <PlusCircle size={22} color="#E4E4E7" />
          </View>
          <View style={styles.methodMid}>
            <Text style={styles.methodTitle}>Add new payment method</Text>
            <Text style={styles.methodSub}>Demo Lite & Credit Line</Text>
          </View>
          <ChevronRight size={20} color={Colors.textMuted} />
        </TouchableOpacity>

        {/* Bottom Promo Carousel matching Screenshot_20261223-204301.png */}
        <View style={styles.carouselSection}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / CARD_WIDTH);
              setActiveSlide(Math.max(0, Math.min(idx, BALANCE_PROMO_SLIDES.length - 1)));
            }}
          >
            {BALANCE_PROMO_SLIDES.map((slide) => (
              <TouchableOpacity
                key={slide.id}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('OffersRewards')}
              >
                <LinearGradient
                  colors={[slide.colors[0], slide.colors[1]]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.carouselCard}
                >
                  <DemoBadge label="DEMO OFFER" variant="solid" />
                  <Text style={styles.carouselTitle}>{slide.title}</Text>
                  <Text style={styles.carouselSub}>{slide.subtitle}</Text>
                  <View style={styles.carouselCta}>
                    <Text style={styles.carouselCtaText}>{slide.cta}</Text>
                    <ArrowRight size={14} color="#111827" strokeWidth={2.6} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.dotsRow}>
            {BALANCE_PROMO_SLIDES.map((s, idx) => (
              <View key={s.id} style={[styles.dot, idx === activeSlide && styles.dotActive]} />
            ))}
          </View>
        </View>

        <Text style={styles.footerPowered}>DEMO UI ONLY • NO REAL BANK LINK</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 26,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  promoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 18,
  },
  promoTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  promoTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  arrowCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  cardArtWrap: {
    width: 62,
    height: 44,
    position: 'relative',
    marginLeft: 8,
  },
  miniCard: {
    position: 'absolute',
    width: 34,
    height: 42,
    borderRadius: 5,
    borderWidth: 1,
    top: 0,
    left: 2,
    transform: [{ rotate: '-10deg' }],
  },
  miniCardFront: {
    left: 24,
    top: 2,
    transform: [{ rotate: '8deg' }],
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
    gap: 12,
  },
  methodIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodMid: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  methodSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  purpleAction: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textPurple,
  },
  carouselSection: {
    marginTop: 22,
  },
  carouselCard: {
    width: CARD_WIDTH,
    height: 196,
    borderRadius: Radii.xl,
    padding: 20,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  carouselTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 6,
  },
  carouselSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.88)',
    lineHeight: 18,
  },
  carouselCta: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    gap: 6,
    marginTop: 6,
  },
  carouselCtaText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#111827',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3F3F46',
  },
  dotActive: {
    width: 18,
    backgroundColor: '#FFFFFF',
  },
  footerPowered: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 20,
    letterSpacing: 0.8,
  },
});
