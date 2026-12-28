import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { DemoBankAccount, RootStackParamList } from '../constants/types';
import { ALL_BANKS_LIST, POPULAR_BANKS } from '../data/mockData';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Spacing, Typography } from '../theme';
import { BankLogo, ScreenHeader, SearchBar } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'AddBankAccount'>;

export const AddBankAccountScreen: React.FC<Props> = ({ navigation }) => {
  const { addLinkedBank } = useDemoState();
  const [query, setQuery] = useState('');

  const filteredPopular = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return POPULAR_BANKS;
    return POPULAR_BANKS.filter((b) => b.bankName.toLowerCase().includes(q));
  }, [query]);

  const filteredAll = useMemo(() => {
    const q = query.trim().toLowerCase();
    const combined = q ? [...POPULAR_BANKS, ...ALL_BANKS_LIST] : ALL_BANKS_LIST;
    if (!q) return combined;
    return combined.filter((b) => b.bankName.toLowerCase().includes(q));
  }, [query]);

  const onSelectBank = (bank: DemoBankAccount) => {
    addLinkedBank(bank);
    navigation.navigate('SetPinMethod', {
      bankName: bank.bankName,
      maskedAccount: bank.maskedAccount,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader onBack={() => navigation.goBack()} onHelpPress={() => navigation.navigate('Settings')} />

      <FlatList
        data={filteredAll}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <Text style={[Typography.screenTitle, styles.title]}>Add new bank account</Text>
            <SearchBar
              value={query}
              onChangeText={setQuery}
              placeholder="Search by bank name"
              style={styles.search}
            />

            {!query.trim() && (
              <View style={styles.popularSection}>
                <Text style={[Typography.sectionEyebrow, styles.eyebrow]}>Popular Banks</Text>
                <View style={styles.grid}>
                  {filteredPopular.map((bank) => (
                    <TouchableOpacity
                      key={bank.id}
                      style={styles.gridItem}
                      activeOpacity={0.78}
                      onPress={() => onSelectBank(bank)}
                    >
                      <BankLogo initials={bank.initials} color={bank.color} size={58} withOuterRing />
                      <Text style={styles.bankGridLabel} numberOfLines={2}>
                        {bank.bankName}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.allHeaderDivider} />
            <Text style={[Typography.sectionEyebrow, styles.allEyebrow]}>All Banks (Demo)</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.bankRow}
            activeOpacity={0.75}
            onPress={() => onSelectBank(item)}
          >
            <BankLogo initials={item.initials} color={item.color} size={36} />
            <Text style={styles.bankRowName} numberOfLines={2}>
              {item.bankName}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  listContent: {
    paddingBottom: 24,
  },
  title: {
    paddingHorizontal: Spacing.lg,
    marginBottom: 14,
  },
  search: {
    marginHorizontal: Spacing.lg,
    marginBottom: 20,
  },
  popularSection: {
    paddingHorizontal: Spacing.lg,
  },
  eyebrow: {
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 18,
    paddingBottom: 18,
  },
  gridItem: {
    width: '31%',
    alignItems: 'center',
  },
  bankGridLabel: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#E4E4E7',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 15,
  },
  allHeaderDivider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginBottom: 16,
  },
  allEyebrow: {
    paddingHorizontal: Spacing.lg,
    marginBottom: 8,
  },
  bankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 13,
    gap: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
  },
  bankRowName: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
});
