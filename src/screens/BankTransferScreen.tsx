import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Plus } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Radii, Spacing } from '../theme';
import { BankLogo, DemoBadge, ScreenHeader } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'BankTransfer'>;

const TABS = ['Bank A/c', 'Self A/c', 'Demo ID'] as const;

export const BankTransferScreen: React.FC<Props> = ({ navigation }) => {
  const { linkedBanks } = useDemoState();
  const [tab, setTab] = useState<(typeof TABS)[number]>('Bank A/c');
  const [holder, setHolder] = useState('');
  const [accNo, setAccNo] = useState('');
  const [ifsc, setIfsc] = useState('DEMO0001001');
  const [demoId, setDemoId] = useState('');

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader
        title="To Bank & Self A/c"
        onBack={() => navigation.goBack()}
        rightSlot={<DemoBadge label="DEMO" />}
      />

      {/* Tabs */}
      <View style={styles.tabsRow}>
        {TABS.map((t) => {
          const active = tab === t;
          return (
            <TouchableOpacity
              key={t}
              style={[styles.tab, active && styles.tabActive]}
              onPress={() => setTab(t)}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{t}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {tab === 'Bank A/c' ? (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Send to Demo Bank Account</Text>
            <TextInput
              style={styles.input}
              placeholder="Account Holder Name"
              placeholderTextColor={Colors.textMuted}
              value={holder}
              onChangeText={setHolder}
            />
            <TextInput
              style={styles.input}
              placeholder="Demo Account Number (synthetic)"
              placeholderTextColor={Colors.textMuted}
              keyboardType="numeric"
              value={accNo}
              onChangeText={setAccNo}
            />
            <TextInput
              style={styles.input}
              placeholder="Demo IFSC Code"
              placeholderTextColor={Colors.textMuted}
              autoCapitalize="characters"
              value={ifsc}
              onChangeText={setIfsc}
            />
            <TouchableOpacity
              style={[styles.ctaBtn, holder && accNo && styles.ctaBtnReady]}
              onPress={() => {
                if (!holder.trim() || !accNo.trim()) return;
                navigation.navigate('PayAmount', {
                  recipient: holder.trim(),
                  bankingName: holder.trim().toUpperCase(),
                  handle: `acct.${accNo.slice(-4)}@paydemo`,
                });
              }}
            >
              <Text style={styles.ctaText}>Continue to Demo Pay</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {tab === 'Self A/c' ? (
          <View>
            <Text style={styles.sectionLabel}>Your Linked Demo Accounts</Text>
            {linkedBanks.map((bank) => (
              <TouchableOpacity
                key={bank.id}
                style={styles.bankCard}
                onPress={() =>
                  navigation.navigate('PayAmount', {
                    recipient: `Self • ${bank.shortName}`,
                    bankingName: bank.bankName.toUpperCase(),
                    handle: `${bank.id}.self@paydemo`,
                    initials: bank.initials,
                    avatarColor: bank.color,
                  })
                }
              >
                <BankLogo initials={bank.initials} color={bank.color} size={42} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.bankTitle}>{bank.bankName}</Text>
                  <Text style={styles.bankSub}>{bank.maskedAccount} • IFSC {bank.ifsc}</Text>
                </View>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.addBankBtn}
              onPress={() => navigation.navigate('AddBankAccount')}
            >
              <Plus size={18} color={Colors.textPurple} />
              <Text style={styles.addBankText}>Add another demo bank account</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {tab === 'Demo ID' ? (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Send via Demo ID / Handle</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., friend.demo@paydemo"
              placeholderTextColor={Colors.textMuted}
              autoCapitalize="none"
              value={demoId}
              onChangeText={setDemoId}
            />
            <TouchableOpacity
              style={[styles.ctaBtn, demoId.includes('@') && styles.ctaBtnReady]}
              onPress={() => {
                if (!demoId.trim()) return;
                navigation.navigate('PayAmount', {
                  recipient: demoId.split('@')[0],
                  handle: demoId.trim(),
                });
              }}
            >
              <Text style={styles.ctaText}>Verify & Proceed (Demo)</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
    marginHorizontal: Spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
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
  content: {
    padding: Spacing.lg,
  },
  formCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    gap: 12,
  },
  formTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  input: {
    backgroundColor: Colors.bgInput,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    height: 48,
    fontSize: 14.5,
    color: Colors.textPrimary,
  },
  ctaBtn: {
    backgroundColor: '#3F3F46',
    height: 48,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  ctaBtnReady: {
    backgroundColor: Colors.primary,
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  bankCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 10,
  },
  bankTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  bankSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  addBankBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.primaryTintBorder,
    paddingVertical: 14,
    marginTop: 6,
  },
  addBankText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.textPurple,
  },
});
