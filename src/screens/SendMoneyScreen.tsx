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
import { LinearGradient } from 'expo-linear-gradient';
import {
  ChevronRight,
  HelpCircle,
  MoreVertical,
  Plus,
  Receipt,
  RefreshCw,
} from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { INITIAL_CONTACTS } from '../data/mockData';
import { Colors, Radii, Spacing, Typography } from '../theme';
import { DemoBadge, ScreenHeader, SearchBar } from '../components';
import { SendMoneyWaveBg } from '../components/IllustratedIcons';

type Props = NativeStackScreenProps<RootStackParamList, 'SendMoney'>;

export const SendMoneyScreen: React.FC<Props> = ({ navigation }) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INITIAL_CONTACTS;
    return INITIAL_CONTACTS.filter(
      (c) => c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.handle.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient colors={[Colors.sendHeaderTop, Colors.sendHeaderWave, Colors.bg]} style={styles.headerGrad}>
        <SendMoneyWaveBg />
        <ScreenHeader
          onBack={() => navigation.goBack()}
          showHelp={false}
          rightSlot={
            <View style={styles.headerActions}>
              <TouchableOpacity hitSlop={8}>
                <RefreshCw size={20} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity hitSlop={8} onPress={() => navigation.navigate('Settings')}>
                <HelpCircle size={22} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity hitSlop={8} onPress={() => navigation.navigate('Settings')}>
                <MoreVertical size={22} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          }
        />

        <View style={styles.titleBlock}>
          <View style={styles.titleRow}>
            <Text style={Typography.screenTitle}>Send Money</Text>
            <DemoBadge label="DEMO" />
          </View>
          <Text style={styles.subLine}>to any demo handle • PayDemo • Instant</Text>
        </View>

        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Start a new payment from here"
          style={styles.search}
        />
      </LinearGradient>

      {/* Split Expenses row */}
      <TouchableOpacity
        style={styles.splitRow}
        activeOpacity={0.78}
        onPress={() => navigation.navigate('SplitExpenses')}
      >
        <View style={styles.splitIcon}>
          <Receipt size={21} color="#18181B" />
        </View>
        <Text style={styles.splitTitle}>Split expenses</Text>
        <View style={styles.newPill}>
          <Text style={styles.newPillText}>New</Text>
        </View>
        <ChevronRight size={20} color={Colors.textMuted} style={{ marginLeft: 'auto' }} />
      </TouchableOpacity>

      <View style={styles.divider} />
      <Text style={[Typography.sectionEyebrow, styles.eyebrow]}>Payments & Chat</Text>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.contactRow}
            activeOpacity={0.76}
            onPress={() => navigation.navigate('ContactChat', { contactId: item.id })}
          >
            <View style={styles.avatarWrap}>
              <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
                <Text style={styles.avatarText}>{item.initials}</Text>
              </View>
              <View style={styles.miniBadge}>
                <Text style={styles.miniBadgeText}>DEMO</Text>
              </View>
            </View>
            <View style={styles.contactMid}>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactMsg} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
            <Text style={styles.contactDate}>{item.lastDate}</Text>
          </TouchableOpacity>
        )}
      />

      {/* Floating + New Payment button matching Screenshot_20261223-204419.png */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('ToMobileNumber')}
      >
        <Plus size={18} color="#FFFFFF" strokeWidth={2.6} />
        <Text style={styles.fabText}>New Payment</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  headerGrad: {
    paddingBottom: 14,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  titleBlock: {
    paddingHorizontal: Spacing.lg,
    marginBottom: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  subLine: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  search: {
    marginHorizontal: Spacing.lg,
  },
  splitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 14,
    gap: 12,
  },
  splitIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#E4E4E7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splitTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  newPill: {
    backgroundColor: Colors.infoBlue,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radii.xs,
  },
  newPillText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  divider: {
    height: 6,
    backgroundColor: '#141418',
  },
  eyebrow: {
    paddingHorizontal: Spacing.lg,
    marginTop: 16,
    marginBottom: 10,
  },
  list: {
    paddingBottom: 90,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
    gap: 12,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  miniBadge: {
    position: 'absolute',
    bottom: -3,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 4,
    borderRadius: 4,
  },
  miniBadgeText: {
    fontSize: 7,
    fontWeight: '900',
    color: '#111827',
  },
  contactMid: {
    flex: 1,
  },
  contactName: {
    fontSize: 15.5,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  contactMsg: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  contactDate: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: Radii.md,
    gap: 6,
    elevation: 6,
  },
  fabText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
