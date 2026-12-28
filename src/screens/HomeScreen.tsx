import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowRight,
  Banknote,
  Coins,
  HelpCircle,
  IndianRupee,
  Moon,
  QrCode,
  Sun,
} from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { INSURANCE_TILES, TRAVEL_TILES } from '../data/mockData';
import { DEMO_CONFIG } from '../constants/demoConfig';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii, Spacing } from '../theme';
import { DemoBadge, HomeHeroGraphic, ServiceTile } from '../components';
import {
  CheckBalanceCircleIcon,
  CreditScoreGaugeArt,
  ElectricityBulbArt,
  GoldLoanArt,
  LoanBagArt,
  MobileRechargeArt,
  MutualFundsLoanArt,
  PersonalLoanArt,
  RentHouseArt,
  SimCardArt,
  ToBankCircleIcon,
  ToMobileCircleIcon,
  WalletCircleIcon,
} from '../components/IllustratedIcons';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { colors, themeMode, toggleTheme } = useDemoState();

  const navigateByName = (route: string) => {
    navigation.navigate(route as never);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgHeader }]} edges={['top']}>
      <ScrollView
        style={[styles.scroll, { backgroundColor: colors.bg }]}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Banner — #1F1F1F in Dark Mode, Royal Purple #4B158F in Light Mode (matching image_5.png) */}
        <LinearGradient
          colors={[colors.bgHeader, colors.bgHeaderMid, colors.bgHeaderEnd]}
          style={styles.heroBanner}
        >
          <View style={styles.topRow}>
            <TouchableOpacity
              style={styles.avatarWrap}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Profile')}
              accessibilityLabel="Open Profile"
            >
              <View style={[styles.avatarCircle, { backgroundColor: colors.avatarYellow }]}>
                <Text style={styles.avatarText}>{DEMO_CONFIG.user.initials}</Text>
              </View>
              <View style={styles.avatarQrBadge}>
                <QrCode size={10} color="#FFFFFF" strokeWidth={2.4} />
              </View>
            </TouchableOpacity>

            <View style={styles.topRight}>
              <DemoBadge label="DEMO" variant="subtle" />
              <TouchableOpacity
                hitSlop={8}
                style={styles.themeToggleBtn}
                onPress={toggleTheme}
                accessibilityLabel="Toggle Dark or Light theme"
              >
                {themeMode === 'dark' ? (
                  <Sun size={18} color="#FDE047" />
                ) : (
                  <Moon size={18} color="#FFFFFF" />
                )}
              </TouchableOpacity>
              <TouchableOpacity
                hitSlop={10}
                onPress={() => navigation.navigate('Settings')}
                accessibilityLabel="Help and Settings"
              >
                <HelpCircle size={22} color="#FFFFFF" strokeWidth={1.8} />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={[styles.heroEyebrow, { color: colors.heroEyebrow }]}>
            All you need is your Debit or Demo ID
          </Text>
          <Text style={[styles.heroHeadline, { color: colors.heroText }]}>
            Set your Demo PIN instantly
          </Text>

          <TouchableOpacity
            style={styles.proceedRow}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('SetPinMethod')}
          >
            <Text style={styles.proceedText}>Proceed</Text>
            <View style={styles.proceedCircle}>
              <ArrowRight size={15} color="#111111" strokeWidth={2.6} />
            </View>
          </TouchableOpacity>

          <View style={styles.heroGraphicWrap}>
            <HomeHeroGraphic />
          </View>
        </LinearGradient>

        {/* Money Transfers */}
        <View style={[styles.section, { backgroundColor: colors.bg }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              Money Transfers
            </Text>
            <TouchableOpacity
              style={[styles.referPill, { backgroundColor: colors.offerBadgeBg }]}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('OffersRewards')}
            >
              <View style={[styles.referIcon, { backgroundColor: colors.offerOrange }]}>
                <IndianRupee size={10} color="#FFFFFF" strokeWidth={3} />
              </View>
              <Text
                style={[
                  styles.referText,
                  { color: themeMode === 'dark' ? '#FED7AA' : '#9A3412' },
                ]}
              >
                Refer → ₹200
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.transferRow}>
            <TouchableOpacity
              style={styles.transferItem}
              activeOpacity={0.78}
              onPress={() => navigation.navigate('ToMobileNumber')}
            >
              <LinearGradient
                colors={[colors.primaryCircleTop, colors.primaryDeep]}
                style={styles.purpleCircle}
              >
                <ToMobileCircleIcon />
                <View style={[styles.greenDot, { borderColor: colors.bg }]} />
              </LinearGradient>
              <Text style={[styles.transferLabel, { color: colors.textPrimary }]}>
                {'To Mobile\nNumber'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.transferItem}
              activeOpacity={0.78}
              onPress={() => navigation.navigate('BankTransfer')}
            >
              <LinearGradient
                colors={[colors.primaryCircleTop, colors.primaryDeep]}
                style={styles.purpleCircle}
              >
                <ToBankCircleIcon />
              </LinearGradient>
              <Text style={[styles.transferLabel, { color: colors.textPrimary }]}>
                {'To Bank &\nSelf A/c'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.transferItem}
              activeOpacity={0.78}
              onPress={() => navigation.navigate('OffersRewards')}
            >
              <LinearGradient
                colors={[colors.primaryCircleTop, colors.primaryDeep]}
                style={styles.purpleCircle}
              >
                <WalletCircleIcon />
                <View style={[styles.offerPill, { backgroundColor: colors.offerOrange }]}>
                  <Text style={styles.offerPillText}>Offer</Text>
                </View>
              </LinearGradient>
              <Text style={[styles.transferLabel, { color: colors.textPrimary }]}>
                {'Demo\nWallet'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.transferItem}
              activeOpacity={0.78}
              onPress={() => navigation.navigate('CheckBalance')}
            >
              <LinearGradient
                colors={[colors.primaryCircleTop, colors.primaryDeep]}
                style={styles.purpleCircle}
              >
                <CheckBalanceCircleIcon />
              </LinearGradient>
              <Text style={[styles.transferLabel, { color: colors.textPrimary }]}>
                {'Check\nBalance'}
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.promoChipsRow}
          >
            <TouchableOpacity
              style={[
                styles.promoChip,
                { backgroundColor: colors.bgCard, borderColor: colors.border },
              ]}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('OffersRewards')}
            >
              <View style={[styles.promoIcon, { backgroundColor: '#113026' }]}>
                <Banknote size={16} color="#34D399" />
              </View>
              <Text style={[styles.promoChipText, { color: colors.textPrimary }]}>
                Daily Mutual Fund SIP @ ₹10
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.promoChip,
                { backgroundColor: colors.bgCard, borderColor: colors.border },
              ]}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('OffersRewards')}
            >
              <View style={[styles.promoIcon, { backgroundColor: '#3B250A' }]}>
                <Coins size={16} color="#FACC15" />
              </View>
              <Text style={[styles.promoChipText, { color: colors.textPrimary }]}>
                Restart Daily Gold Saving
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <View style={[styles.sectionDivider, { backgroundColor: colors.divider }]} />

        {/* Recharge & Bills */}
        <View style={[styles.section, { backgroundColor: colors.bg }]}>
          <Text style={[styles.sectionTitle, styles.sectionTitleSpacing, { color: colors.textPrimary }]}>
            Recharge & Bills
          </Text>
          <View style={styles.gridRow}>
            <ServiceTile
              label={'Mobile\nRecharge'}
              customIcon={<MobileRechargeArt />}
              onPress={() => navigation.navigate('MobileRecharge')}
            />
            <ServiceTile
              label={'Rent via Credit\nCard'}
              customIcon={<RentHouseArt />}
              onPress={() => navigation.navigate('RechargeBills')}
            />
            <ServiceTile
              label={'Electricity\nBill'}
              customIcon={<ElectricityBulbArt />}
              onPress={() => navigation.navigate('ElectricityBill')}
            />
            <ServiceTile
              label={'Loan\nRepayment'}
              customIcon={<LoanBagArt />}
              onPress={() => navigation.navigate('RechargeBills')}
            />
          </View>

          <View style={styles.simRow}>
            <TouchableOpacity
              style={[
                styles.simBanner,
                { backgroundColor: colors.bgCard, borderColor: colors.border },
              ]}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('MobileRecharge')}
            >
              <Text style={[styles.simBannerText, { color: colors.textPrimary }]} numberOfLines={1}>
                Buy Prepaid SIM: Home Delivered
              </Text>
              <SimCardArt />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.moreBtn,
                { backgroundColor: colors.bgCard, borderColor: colors.border },
              ]}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('RechargeBills')}
            >
              <Text style={[styles.moreBtnText, { color: colors.textPurple }]}>More</Text>
              <ArrowRight size={14} color={colors.textPurple} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.sectionDivider, { backgroundColor: colors.divider }]} />

        {/* Loans */}
        <View style={[styles.section, { backgroundColor: colors.bg }]}>
          <Text style={[styles.sectionTitle, styles.sectionTitleSpacing, { color: colors.textPrimary }]}>
            Loans
          </Text>
          <View style={styles.gridRow}>
            <ServiceTile
              label={'Personal\nLoan'}
              customIcon={<PersonalLoanArt />}
              onPress={() => navigation.navigate('OffersRewards')}
            />
            <ServiceTile
              label={'Mutual Funds\nLoan'}
              customIcon={<MutualFundsLoanArt />}
              onPress={() => navigation.navigate('OffersRewards')}
            />
            <ServiceTile
              label={'Gold\nLoan'}
              customIcon={<GoldLoanArt />}
              onPress={() => navigation.navigate('OffersRewards')}
            />
            <ServiceTile
              label={'Credit\nScore'}
              customIcon={<CreditScoreGaugeArt />}
              onPress={() => navigation.navigate('OffersRewards')}
            />
          </View>
        </View>

        <View style={[styles.sectionDivider, { backgroundColor: colors.divider }]} />

        {/* Insurance */}
        <View style={[styles.section, { backgroundColor: colors.bg }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Insurance</Text>
            <TouchableOpacity onPress={() => navigation.navigate('RechargeBills')}>
              <Text style={[styles.viewAllText, { color: colors.textPurple }]}>View All →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.gridRow}>
            {INSURANCE_TILES.map((tile) => (
              <ServiceTile
                key={tile.id}
                label={tile.label}
                iconName={tile.iconName}
                iconColor={tile.iconColor}
                onPress={() => navigateByName(tile.route)}
              />
            ))}
          </View>
        </View>

        <View style={[styles.sectionDivider, { backgroundColor: colors.divider }]} />

        {/* Travel & Transit */}
        <View style={[styles.section, { backgroundColor: colors.bg }]}>
          <Text style={[styles.sectionTitle, styles.sectionTitleSpacing, { color: colors.textPrimary }]}>
            Travel & Transit
          </Text>
          <View style={styles.gridRow}>
            {TRAVEL_TILES.map((tile) => (
              <ServiceTile
                key={tile.id}
                label={tile.label}
                iconName={tile.iconName}
                iconColor={tile.iconColor}
                onPress={() => navigateByName(tile.route)}
              />
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.quickActionCard,
            { backgroundColor: colors.primaryTintBg, borderColor: colors.primaryTintBorder },
          ]}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('SendMoney')}
        >
          <View style={{ flex: 1 }}>
            <Text style={[styles.quickActionTitle, { color: colors.textPrimary }]}>
              Send Money & Chat Threads
            </Text>
            <Text style={[styles.quickActionSub, { color: colors.textPurple }]}>
              Every simulated payment adds directly into History
            </Text>
          </View>
          <View style={[styles.quickActionArrow, { backgroundColor: colors.primary }]}>
            <ArrowRight size={18} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        <Text style={[styles.footerDisclaimer, { color: colors.textMuted }]}>
          {DEMO_CONFIG.disclaimerShort}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: 24,
  },
  heroBanner: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 6,
    alignItems: 'center',
  },
  topRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatarCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  avatarQrBadge: {
    position: 'absolute',
    bottom: -2,
    right: -3,
    width: 17,
    height: 17,
    borderRadius: 8.5,
    backgroundColor: '#111111',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  themeToggleBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEyebrow: {
    fontSize: 12.5,
    marginTop: 2,
  },
  heroHeadline: {
    fontSize: 23,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginTop: 4,
    textAlign: 'center',
  },
  proceedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  proceedText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  proceedCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroGraphicWrap: {
    marginTop: 4,
    alignItems: 'center',
    overflow: 'hidden',
    height: 82,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 16,
    paddingBottom: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.1,
  },
  sectionTitleSpacing: {
    marginBottom: 14,
  },
  referPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    gap: 5,
  },
  referIcon: {
    width: 17,
    height: 17,
    borderRadius: 8.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  referText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  transferRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  transferItem: {
    flex: 1,
    alignItems: 'center',
  },
  purpleCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  greenDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#22C55E',
    borderWidth: 2,
  },
  offerPill: {
    position: 'absolute',
    top: -4,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 5,
  },
  offerPillText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  transferLabel: {
    fontSize: 11.5,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 14.5,
  },
  promoChipsRow: {
    marginTop: 16,
    gap: 10,
    paddingRight: 8,
  },
  promoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radii.md,
    borderWidth: 1,
    paddingVertical: 9,
    paddingHorizontal: 11,
    gap: 9,
  },
  promoIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoChipText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  sectionDivider: {
    height: 1,
    marginHorizontal: Spacing.lg,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 10,
  },
  simRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
  },
  simBanner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: Radii.md,
    borderWidth: 1,
    paddingLeft: 12,
    paddingRight: 8,
    height: 46,
  },
  simBannerText: {
    fontSize: 12.5,
    fontWeight: '500',
    flex: 1,
    marginRight: 8,
  },
  moreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: Radii.md,
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 46,
  },
  moreBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  viewAllText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  quickActionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    marginTop: 6,
    padding: 14,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: 12,
  },
  quickActionTitle: {
    fontSize: 14.5,
    fontWeight: '700',
  },
  quickActionSub: {
    fontSize: 12,
    marginTop: 2,
  },
  quickActionArrow: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerDisclaimer: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 18,
  },
});
