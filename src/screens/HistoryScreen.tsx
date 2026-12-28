import React, { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ArrowDownCircle,
  HelpCircle,
  Plus,
  SlidersHorizontal,
} from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii, Spacing } from '../theme';
import { DemoBadge, SearchBar, TransactionRow } from '../components';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const HistoryScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { transactions, historyFilters, resetHistoryFilters, colors } = useDemoState();
  const [query, setQuery] = useState('');

  const filteredTransactions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return transactions.filter((tx) => {
      if (q) {
        const hit =
          tx.recipient.toLowerCase().includes(q) ||
          tx.handle.toLowerCase().includes(q) ||
          (tx.category ?? '').toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (historyFilters.direction !== 'all' && tx.direction !== historyFilters.direction) {
        return false;
      }
      if (
        historyFilters.categories.length > 0 &&
        (!tx.category || !historyFilters.categories.includes(tx.category))
      ) {
        return false;
      }
      return true;
    });
  }, [transactions, query, historyFilters]);

  const activeFilterCount =
    historyFilters.categories.length +
    historyFilters.months.length +
    (historyFilters.direction !== 'all' ? 1 : 0);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]} edges={['top']}>
      <View style={styles.headerTop}>
        <DemoBadge label="DEMO HISTORY" />
        <TouchableOpacity onPress={() => navigation.navigate('Settings')} hitSlop={8}>
          <HelpCircle size={22} color={colors.textPrimary} strokeWidth={1.8} />
        </TouchableOpacity>
      </View>

      <View style={styles.titleRow}>
        <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>History</Text>
        <TouchableOpacity
          style={[
            styles.statementsPill,
            { backgroundColor: colors.bgCard, borderColor: colors.borderLight },
          ]}
          activeOpacity={0.8}
          onPress={() =>
            Alert.alert(
              'Demo Statements',
              'This is a UI simulation. Real PDF bank statements are not generated.'
            )
          }
        >
          <ArrowDownCircle size={15} color={colors.textPrimary} />
          <Text style={[styles.statementsText, { color: colors.textPrimary }]}>My Statements</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchRow}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search transactions"
          style={styles.searchFlex}
          rightSlot={
            <View style={styles.searchRight}>
              <TouchableOpacity
                style={[styles.plusBtn, { backgroundColor: colors.primary }]}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('MyCategories')}
                accessibilityLabel="Manage categories"
              >
                <Plus size={18} color="#FFFFFF" strokeWidth={2.5} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.filterBtn}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('HistoryFilters')}
                accessibilityLabel="Filter transactions"
              >
                <SlidersHorizontal size={19} color={colors.textPrimary} />
                {activeFilterCount > 0 ? (
                  <View style={[styles.filterDot, { backgroundColor: colors.primaryBright }]}>
                    <Text style={styles.filterDotText}>{activeFilterCount}</Text>
                  </View>
                ) : null}
              </TouchableOpacity>
            </View>
          }
        />
      </View>

      {activeFilterCount > 0 ? (
        <View style={styles.activeFilterRow}>
          <Text style={[styles.activeFilterText, { color: colors.textSecondary }]}>
            {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''} active
          </Text>
          <TouchableOpacity onPress={resetHistoryFilters}>
            <Text style={[styles.clearFilterText, { color: colors.textPurple }]}>Clear all</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={[styles.emptyTitle, { color: colors.textSecondary }]}>
              No matching demo transactions
            </Text>
            <TouchableOpacity onPress={resetHistoryFilters}>
              <Text style={[styles.clearFilterText, { color: colors.textPurple }]}>Reset filters</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          <TransactionRow
            item={item}
            onPress={() => navigation.navigate('TransactionDetail', { transactionId: item.id })}
          />
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    marginTop: 8,
    marginBottom: 14,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  statementsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  statementsText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  searchRow: {
    paddingHorizontal: Spacing.lg,
    marginBottom: 14,
  },
  searchFlex: {
    paddingRight: 8,
  },
  searchRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  plusBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBtn: {
    padding: 4,
    position: 'relative',
  },
  filterDot: {
    position: 'absolute',
    top: -2,
    right: -3,
    minWidth: 14,
    height: 14,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterDotText: {
    fontSize: 8.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  activeFilterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    marginBottom: 10,
  },
  activeFilterText: {
    fontSize: 12,
  },
  clearFilterText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyWrap: {
    alignItems: 'center',
    marginTop: 60,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 14,
  },
});
