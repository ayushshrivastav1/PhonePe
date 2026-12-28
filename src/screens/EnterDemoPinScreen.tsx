import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArrowRight, Delete, Info, User, X } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { DEMO_CONFIG } from '../constants/demoConfig';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii, Spacing } from '../theme';
import { DemoBadge } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'EnterDemoPin'>;

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'back', '0', 'submit'];

export const EnterDemoPinScreen: React.FC<Props> = ({ navigation, route }) => {
  const {
    mode,
    bankName = 'State Bank of India (Demo)',
    maskedAccount = 'XXXX 2302',
    amount = 0,
    recipient = 'Demo Merchant',
    handle = 'merchant.demo@paydemo',
    bankingName = 'DEMO MERCHANT',
    note,
    category,
    pinLength = 6,
  } = route.params;

  const { addTransaction, linkedBanks } = useDemoState();
  const [pin, setPin] = useState('');

  const handleKeyPress = (k: string) => {
    if (k === 'back') {
      setPin((prev) => prev.slice(0, -1));
      return;
    }
    if (k === 'submit') {
      if (pin.length < pinLength) return;
      if (mode === 'balance') {
        const matched = linkedBanks.find((b) => b.bankName === bankName) ?? linkedBanks[0];
        navigation.replace('BalanceResult', {
          bankName,
          maskedAccount,
          balance: matched?.demoBalance ?? 24850.5,
        });
      } else if (mode === 'setup') {
        Alert.alert('Demo PIN Set', 'Simulated Demo PIN configured locally for testing UI flows.', [
          { text: 'Done', onPress: () => navigation.navigate('MainTabs') },
        ]);
      } else {
        const chosenBank = linkedBanks.find((b) => b.bankName === bankName) ?? linkedBanks[0];
        const newTx = addTransaction({
          recipient,
          bankingName,
          handle,
          amount,
          direction: 'paid',
          status: 'success',
          bankShortName: chosenBank?.shortName ?? 'HDFC Demo',
          bankColor: chosenBank?.color ?? '#1E3A8A',
          maskedAccount: `DEMO-${(chosenBank?.maskedAccount ?? maskedAccount).replace(/\s+/g, '')}`,
          category,
          note,
          initials: recipient.slice(0, 2).toUpperCase(),
        });
        navigation.replace('TransactionDetail', { transactionId: newTx.id });
      }
      return;
    }
    if (pin.length < pinLength) {
      setPin((prev) => prev + k);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Unmistakable top demo banner */}
      <View style={styles.warningStrip}>
        <Text style={styles.warningStripText}>{DEMO_CONFIG.pinWarning}</Text>
      </View>

      {/* Header closely styled after image.png */}
      <View style={styles.header}>
        <DemoBadge label="DEMO PIN PAD" variant="light" />
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <X size={24} color="#1F2937" />
        </TouchableOpacity>
      </View>

      <Text style={styles.bankLine}>
        {bankName} ··· {maskedAccount.slice(-4)}
      </Text>

      {/* Summary card matching image.png (soft blue-gray surface with ₹ → avatar chip) */}
      <View style={styles.summaryCard}>
        <View style={{ flex: 1 }}>
          <Text style={styles.summaryMain}>
            {mode === 'pay'
              ? `Pay ₹${amount.toFixed(2)}`
              : mode === 'setup'
                ? 'Set Demo PIN'
                : 'Check Demo Balance'}
          </Text>
          <Text style={styles.summarySub}>
            {mode === 'pay' ? `To ${recipient.toUpperCase()}` : 'UI simulation only • No bank call'}
          </Text>
        </View>
        <View style={styles.summaryBadgeGroup}>
          <Text style={styles.summaryRupee}>₹</Text>
          <ArrowRight size={13} color="#111827" strokeWidth={2.5} />
          <View style={styles.summaryIcon}>
            <User size={15} color="#FFFFFF" />
          </View>
        </View>
      </View>

      <View style={styles.pinArea}>
        <Text style={styles.enterLabel}>Enter your demo PIN ({pinLength} digits)</Text>
        <View style={styles.dotsRow}>
          {Array.from({ length: pinLength }).map((_, idx) => {
            const filled = idx < pin.length;
            return <View key={idx} style={[styles.dot, filled && styles.dotFilled]} />;
          })}
        </View>
      </View>

      <View style={styles.tipRow}>
        <Info size={14} color="#B45309" />
        <Text style={styles.tipText}>Demo screen — never enter a real banking or UPI PIN</Text>
      </View>

      {/* Pill numeric keypad matching image.png */}
      <View style={styles.keypadWrap}>
        <View style={styles.keypad}>
          {KEYS.map((k) => {
            const isSubmit = k === 'submit';
            const isBack = k === 'back';
            const ready = pin.length === pinLength;
            return (
              <TouchableOpacity
                key={k}
                activeOpacity={0.72}
                onPress={() => handleKeyPress(k)}
                style={[
                  styles.keyBtn,
                  isBack && styles.keyBack,
                  isSubmit && (ready ? styles.keySubmitReady : styles.keySubmitDisabled),
                ]}
              >
                {isBack ? (
                  <Delete size={22} color="#111827" />
                ) : isSubmit ? (
                  <Text style={styles.submitText}>
                    {mode === 'pay' ? 'Pay' : mode === 'setup' ? 'Save' : 'Check'}
                  </Text>
                ) : (
                  <Text style={styles.keyText}>{k}</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F2F5FA',
  },
  warningStrip: {
    backgroundColor: '#FEF3C7',
    borderBottomWidth: 1,
    borderBottomColor: '#F59E0B',
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  warningStripText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400E',
    textAlign: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: 14,
    paddingBottom: 6,
  },
  bankLine: {
    paddingHorizontal: Spacing.lg,
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderRadius: Radii.lg,
    backgroundColor: '#E8EDF5',
    borderWidth: 1,
    borderColor: '#D6DFEC',
  },
  summaryMain: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  summarySub: {
    fontSize: 12,
    color: '#475569',
    marginTop: 3,
  },
  summaryBadgeGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  summaryRupee: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  summaryIcon: {
    width: 28,
    height: 28,
    borderRadius: 7,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  enterLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 20,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 15,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#64748B',
    backgroundColor: 'transparent',
  },
  dotFilled: {
    backgroundColor: '#0F172A',
    borderColor: '#0F172A',
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  tipText: {
    fontSize: 11.5,
    color: '#64748B',
    fontWeight: '500',
  },
  keypadWrap: {
    backgroundColor: '#E5ECF6',
    paddingTop: 10,
    paddingBottom: 10,
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    rowGap: 8,
  },
  keyBtn: {
    width: '31.6%',
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyBack: {
    backgroundColor: '#CBD8EE',
  },
  keySubmitReady: {
    backgroundColor: '#103B8C',
  },
  keySubmitDisabled: {
    backgroundColor: '#8CA8DC',
  },
  keyText: {
    fontSize: 22,
    fontWeight: '500',
    color: '#0F172A',
  },
  submitText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
