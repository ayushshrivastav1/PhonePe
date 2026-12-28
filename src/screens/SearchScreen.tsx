import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChevronRight, HelpCircle, Mic } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { ALL_SEARCHABLE_SERVICES } from '../data/mockData';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii, Spacing } from '../theme';
import { AppIcon, SearchBar, ServiceTile } from '../components';
import {
  CreditScoreGaugeArt,
  CreditVideoArt,
  FastagCarArt,
  GoldRatesArt,
  LoanBagArt,
  MobileRechargeArt,
} from '../components/IllustratedIcons';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const SearchScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { colors } = useDemoState();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_SEARCHABLE_SERVICES.filter(
      (s) => s.label.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>Search</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')} hitSlop={8}>
            <HelpCircle size={23} color={colors.textPrimary} strokeWidth={1.8} />
          </TouchableOpacity>
        </View>

        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search for 'bills'"
          showBack
          onBack={() => (query ? setQuery('') : navigation.navigate('MainTabs', { screen: 'Home' }))}
          rightSlot={<Mic size={20} color={colors.textSecondary} />}
          style={styles.search}
        />

        {query.trim().length > 0 ? (
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.resultsList}
            ListEmptyComponent={
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                No demo services match "{query}"
              </Text>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.resultRow, { borderBottomColor: colors.divider }]}
                onPress={() => navigation.navigate(item.route as never)}
              >
                <View
                  style={[
                    styles.resultIcon,
                    { backgroundColor: colors.bgCard, borderColor: colors.border },
                  ]}
                >
                  <AppIcon name={item.iconName} size={20} color={item.iconColor} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.resultTitle, { color: colors.textPrimary }]}>
                    {item.label}
                  </Text>
                  <Text style={[styles.resultCat, { color: colors.textMuted }]}>
                    {item.category}
                  </Text>
                </View>
                <ChevronRight size={18} color={colors.textMuted} />
              </TouchableOpacity>
            )}
          />
        ) : (
          <View>
            <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>Popular</Text>
            <View style={styles.popularRow}>
              <ServiceTile
                label={'Credit\nScore'}
                customIcon={<CreditScoreGaugeArt />}
                onPress={() => navigation.navigate('OffersRewards')}
              />
              <ServiceTile
                label={'Mobile\nRecharge'}
                customIcon={<MobileRechargeArt />}
                onPress={() => navigation.navigate('MobileRecharge')}
              />
              <ServiceTile
                label={'Loan\nRepayment'}
                customIcon={<LoanBagArt />}
                onPress={() => navigation.navigate('RechargeBills')}
              />
              <ServiceTile
                label={'FASTag\nRecharge'}
                customIcon={<FastagCarArt />}
                onPress={() => navigation.navigate('RechargeBills')}
              />
            </View>

            <Text style={[styles.sectionLabel, { color: colors.textPrimary, marginTop: 26 }]}>
              New for you
            </Text>
            <View style={styles.newCardsRow}>
              <TouchableOpacity
                style={[
                  styles.newCard,
                  { backgroundColor: colors.bgCardAlt, borderColor: colors.border },
                ]}
                activeOpacity={0.82}
                onPress={() => navigation.navigate('OffersRewards')}
              >
                <View style={[styles.newCardArt, { backgroundColor: colors.bgCard }]}>
                  <CreditVideoArt />
                </View>
                <View style={[styles.newCardBody, { backgroundColor: colors.bgCardAlt }]}>
                  <Text style={[styles.newCardTitle, { color: colors.textPrimary }]}>
                    Check credit video
                  </Text>
                  <Text style={[styles.newCardSub, { color: colors.textSecondary }]}>
                    Get custom insights on your score
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.newCard,
                  { backgroundColor: colors.bgCardAlt, borderColor: colors.border },
                ]}
                activeOpacity={0.82}
                onPress={() => navigation.navigate('OffersRewards')}
              >
                <View style={[styles.newCardArt, { backgroundColor: '#080600' }]}>
                  <GoldRatesArt />
                </View>
                <View style={[styles.newCardBody, { backgroundColor: colors.bgCardAlt }]}>
                  <Text style={[styles.newCardTitle, { color: colors.textPrimary }]}>
                    Track gold rates
                  </Text>
                  <Text style={[styles.newCardSub, { color: colors.textSecondary }]}>
                    See real-time price trends
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  search: {
    marginBottom: 22,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 14,
  },
  popularRow: {
    flexDirection: 'row',
    gap: 10,
  },
  newCardsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  newCard: {
    flex: 1,
    borderRadius: Radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  newCardArt: {
    height: 112,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  newCardBody: {
    padding: 12,
    minHeight: 84,
  },
  newCardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
  },
  newCardSub: {
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
  },
  resultsList: {
    paddingBottom: 20,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  resultIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultTitle: {
    fontSize: 14.5,
    fontWeight: '600',
  },
  resultCat: {
    fontSize: 11.5,
    marginTop: 2,
  },
  emptyText: {
    fontSize: 13.5,
    textAlign: 'center',
    marginTop: 32,
  },
});
