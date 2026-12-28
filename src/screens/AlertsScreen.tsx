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
import {
  ArrowUpRight,
  CheckCheck,
  Gift,
  Lightbulb,
  ShieldAlert,
} from 'lucide-react-native';
import { DemoAlert, RootStackParamList } from '../constants/types';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii, Spacing } from '../theme';
import { DemoBadge } from '../components';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const FILTERS: { key: 'all' | DemoAlert['type']; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'payment', label: 'Payments' },
  { key: 'bill', label: 'Bills' },
  { key: 'offer', label: 'Offers' },
];

export const AlertsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { alerts, markAlertRead, markAllAlertsRead, unreadAlertsCount, colors } = useDemoState();
  const [filter, setFilter] = useState<'all' | DemoAlert['type']>('all');

  const data = useMemo(() => {
    if (filter === 'all') return alerts;
    return alerts.filter((a) => a.type === filter);
  }, [alerts, filter]);

  const renderIcon = (type: DemoAlert['type']) => {
    if (type === 'offer') return <Gift size={20} color="#EC4899" />;
    if (type === 'bill') return <Lightbulb size={20} color="#F59E0B" />;
    if (type === 'security') return <ShieldAlert size={20} color="#3B82F6" />;
    return <ArrowUpRight size={20} color={colors.textPurple} />;
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]} edges={['top']}>
      <View style={styles.header}>
        <View>
          <View style={styles.titleRow}>
            <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>Alerts</Text>
            <DemoBadge label="DEMO" />
          </View>
          <Text style={[styles.sub, { color: colors.textMuted }]}>
            {unreadAlertsCount > 0 ? `${unreadAlertsCount} unread updates` : 'All caught up'}
          </Text>
        </View>
        {unreadAlertsCount > 0 ? (
          <TouchableOpacity
            style={[
              styles.markAllBtn,
              { backgroundColor: colors.primaryTintBg, borderColor: colors.primaryTintBorder },
            ]}
            onPress={markAllAlertsRead}
          >
            <CheckCheck size={16} color={colors.textPurple} />
            <Text style={[styles.markAllText, { color: colors.textPurple }]}>Mark read</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.filterRow}>
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <TouchableOpacity
              key={f.key}
              style={[
                styles.chip,
                {
                  backgroundColor: active ? colors.primary : colors.bgCard,
                  borderColor: active ? colors.primaryBright : colors.border,
                },
              ]}
              onPress={() => setFilter(f.key)}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: active ? '#FFFFFF' : colors.textSecondary },
                ]}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              {
                backgroundColor: !item.isRead ? colors.primaryTintBg : colors.bgCard,
                borderColor: !item.isRead ? colors.primaryTintBorder : colors.border,
              },
            ]}
            activeOpacity={0.8}
            onPress={() => {
              markAlertRead(item.id);
              if (item.type === 'offer') navigation.navigate('OffersRewards');
              else if (item.type === 'bill') navigation.navigate('ElectricityBill');
            }}
          >
            <View style={[styles.iconBox, { backgroundColor: colors.bgInput }]}>
              {renderIcon(item.type)}
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.cardTop}>
                <Text style={[styles.cardTitle, { color: colors.textPrimary }]} numberOfLines={1}>
                  {item.title}
                </Text>
                {!item.isRead ? (
                  <View style={[styles.dot, { backgroundColor: colors.success }]} />
                ) : null}
              </View>
              <Text style={[styles.cardBody, { color: colors.textSecondary }]}>{item.body}</Text>
              <Text style={[styles.cardTime, { color: colors.textMuted }]}>{item.time}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: 12,
    paddingBottom: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  sub: {
    fontSize: 12,
    marginTop: 2,
  },
  markAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  markAllText: {
    fontSize: 12,
    fontWeight: '600',
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 24,
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    padding: 13,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  cardBody: {
    fontSize: 12.5,
    marginTop: 3,
    lineHeight: 17,
  },
  cardTime: {
    fontSize: 11,
    marginTop: 6,
  },
});
