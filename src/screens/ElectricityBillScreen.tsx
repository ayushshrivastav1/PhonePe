import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CheckCircle2, Lightbulb } from 'lucide-react-native';
import { BillProvider, RootStackParamList } from '../constants/types';
import { BILL_PROVIDERS } from '../data/mockData';
import { Colors, Radii, Spacing } from '../theme';
import { DemoBadge, ScreenHeader, SearchBar } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'ElectricityBill'>;

export const ElectricityBillScreen: React.FC<Props> = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<BillProvider | null>(null);
  const [consumerNo, setConsumerNo] = useState('1004523890');
  const [fetched, setFetched] = useState(false);

  const providers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BILL_PROVIDERS;
    return BILL_PROVIDERS.filter(
      (b) => b.name.toLowerCase().includes(q) || b.state.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Electricity Bill"
        onBack={() => {
          if (selected) {
            setSelected(null);
            setFetched(false);
          } else {
            navigation.goBack();
          }
        }}
        rightSlot={<DemoBadge label="DEMO" />}
      />

      {!selected ? (
        <View style={{ flex: 1 }}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search electricity board or state"
            style={styles.search}
          />
          <FlatList
            data={providers}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.providerRow}
                onPress={() => {
                  setSelected(item);
                  setFetched(false);
                }}
              >
                <View style={[styles.badgeCircle, { backgroundColor: item.color }]}>
                  <Lightbulb size={20} color="#FFFFFF" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.providerName}>{item.name}</Text>
                  <Text style={styles.providerState}>{item.state}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      ) : (
        <View style={styles.detailWrap}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{selected.name}</Text>
            <Text style={styles.cardSub}>{selected.state} • Simulated Biller</Text>
            <Text style={styles.label}>Consumer / CA Number</Text>
            <TextInput
              style={styles.input}
              value={consumerNo}
              onChangeText={setConsumerNo}
              keyboardType="numeric"
              placeholder="Enter demo consumer number"
              placeholderTextColor={Colors.textMuted}
            />
            {!fetched ? (
              <TouchableOpacity
                style={styles.fetchBtn}
                onPress={() => setFetched(true)}
              >
                <Text style={styles.fetchText}>Fetch Demo Bill</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          {fetched ? (
            <View style={styles.billCard}>
              <View style={styles.billHeader}>
                <CheckCircle2 size={20} color={Colors.success} />
                <Text style={styles.billFetched}>Simulated Bill Fetched</Text>
                <DemoBadge label="DEMO" />
              </View>
              <View style={styles.kvRow}>
                <Text style={styles.kText}>Consumer Name</Text>
                <Text style={styles.vText}>Aarav Mehta (Demo)</Text>
              </View>
              <View style={styles.kvRow}>
                <Text style={styles.kText}>Bill Date</Text>
                <Text style={styles.vText}>15 Dec 2026</Text>
              </View>
              <View style={styles.kvRow}>
                <Text style={styles.kText}>Due Date</Text>
                <Text style={[styles.vText, { color: Colors.warning }]}>28 Dec 2026</Text>
              </View>
              <View style={[styles.kvRow, { marginTop: 10 }]}>
                <Text style={styles.totalLabel}>Amount Payable</Text>
                <Text style={styles.totalVal}>₹1,480.00</Text>
              </View>

              <TouchableOpacity
                style={styles.payNowBtn}
                onPress={() =>
                  navigation.navigate('PayAmount', {
                    recipient: selected.name,
                    bankingName: selected.name.toUpperCase(),
                    handle: `${selected.shortCode.toLowerCase()}.bill@paydemo`,
                    prefillAmount: '1480',
                    initials: selected.shortCode.slice(0, 2),
                    avatarColor: selected.color,
                  })
                }
              >
                <Text style={styles.fetchText}>Proceed To Pay ₹1,480</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  search: {
    marginHorizontal: Spacing.lg,
    marginBottom: 14,
  },
  list: {
    paddingHorizontal: Spacing.lg,
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
  },
  badgeCircle: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  providerState: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  detailWrap: {
    padding: Spacing.lg,
    gap: 14,
  },
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  cardSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  label: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.bgInput,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    height: 48,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  fetchBtn: {
    backgroundColor: Colors.primary,
    height: 48,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  fetchText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  billCard: {
    backgroundColor: Colors.primaryTintBg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.primaryTintBorder,
    padding: 16,
    gap: 8,
  },
  billHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  billFetched: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  kText: {
    fontSize: 13,
    color: '#C4B5FD',
  },
  vText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  totalLabel: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  totalVal: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  payNowBtn: {
    backgroundColor: Colors.primary,
    height: 48,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
});
