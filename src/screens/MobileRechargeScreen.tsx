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
import { Smartphone } from 'lucide-react-native';
import { RechargePlan, RootStackParamList } from '../constants/types';
import { RECHARGE_PLANS } from '../data/mockData';
import { Colors, Radii, Spacing } from '../theme';
import { DemoBadge, ScreenHeader } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'MobileRecharge'>;

const TABS: RechargePlan['tab'][] = ['Popular', 'Unlimited', 'Data', 'Annual'];

export const MobileRechargeScreen: React.FC<Props> = ({ navigation, route }) => {
  const [phone, setPhone] = useState(route.params?.initialNumber ?? '9876500101');
  const [operator, setOperator] = useState<'DemoTel 5G' | 'Airtel Demo' | 'Vi Demo'>('DemoTel 5G');
  const [tab, setTab] = useState<RechargePlan['tab']>('Popular');

  const plans = useMemo(() => RECHARGE_PLANS.filter((p) => p.tab === tab), [tab]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Mobile Recharge"
        onBack={() => navigation.goBack()}
        rightSlot={<DemoBadge label="DEMO" />}
      />

      <View style={styles.topCard}>
        <View style={styles.numRow}>
          <Smartphone size={20} color={Colors.textPurple} />
          <Text style={styles.cc}>+91</Text>
          <TextInput
            value={phone}
            onChangeText={(t) => setPhone(t.replace(/\D/g, '').slice(0, 10))}
            keyboardType="phone-pad"
            style={styles.numInput}
            placeholder="10-digit mobile number"
            placeholderTextColor={Colors.textMuted}
          />
        </View>
        <View style={styles.opRow}>
          {(['DemoTel 5G', 'Airtel Demo', 'Vi Demo'] as const).map((op) => (
            <TouchableOpacity
              key={op}
              style={[styles.opPill, operator === op && styles.opPillActive]}
              onPress={() => setOperator(op)}
            >
              <Text style={[styles.opText, operator === op && styles.opTextActive]}>{op}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.tabsRow}>
        {TABS.map((t) => {
          const active = tab === t;
          return (
            <TouchableOpacity
              key={t}
              style={[styles.tabItem, active && styles.tabItemActive]}
              onPress={() => setTab(t)}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{t}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={plans}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.planCard}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('PayAmount', {
                recipient: `${operator} • ${phone || '9876500101'}`,
                bankingName: `${operator.toUpperCase()} PREPAID DEMO`,
                handle: 'recharge.demo@paydemo',
                prefillAmount: String(item.price),
                initials: 'RC',
                avatarColor: '#0284C7',
              })
            }
          >
            <View style={styles.planTop}>
              <Text style={styles.price}>₹{item.price}</Text>
              <View style={styles.specCol}>
                <Text style={styles.specLabel}>Validity</Text>
                <Text style={styles.specVal}>{item.validity}</Text>
              </View>
              <View style={styles.specCol}>
                <Text style={styles.specLabel}>Data</Text>
                <Text style={styles.specVal}>{item.data}</Text>
              </View>
              {item.tag ? (
                <View style={styles.tagPill}>
                  <Text style={styles.tagText}>{item.tag}</Text>
                </View>
              ) : null}
            </View>
            <Text style={styles.planMeta}>
              Calls: {item.calls}  •  SMS: {item.sms}
            </Text>
            <Text style={styles.planBenefits}>{item.benefits.join('  •  ')}</Text>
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
  topCard: {
    backgroundColor: Colors.bgCard,
    marginHorizontal: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 14,
  },
  numRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
    paddingBottom: 10,
  },
  cc: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  numInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    paddingVertical: 0,
  },
  opRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  opPill: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.bgInput,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  opPillActive: {
    backgroundColor: Colors.primaryTintBgStrong,
    borderColor: Colors.primaryBright,
  },
  opText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  opTextActive: {
    color: '#EDE9FE',
  },
  tabsRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
    marginBottom: 12,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabItemActive: {
    borderBottomColor: Colors.primaryBright,
  },
  tabText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.textPrimary,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    gap: 10,
    paddingBottom: 24,
  },
  planCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 15,
  },
  planTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  specCol: {
    alignItems: 'flex-start',
  },
  specLabel: {
    fontSize: 10.5,
    color: Colors.textMuted,
  },
  specVal: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 1,
  },
  tagPill: {
    marginLeft: 'auto',
    backgroundColor: Colors.primaryTintBgStrong,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#D8B4FE',
  },
  planMeta: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 10,
  },
  planBenefits: {
    fontSize: 12,
    color: Colors.textPurple,
    marginTop: 4,
  },
});
