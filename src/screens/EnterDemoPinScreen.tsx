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
import { Delete, Info, User, X } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { DEMO_CONFIG } from '../constants/demoConfig';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Radii, Spacing } from '../theme';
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
        const primaryBank = linkedBanks[0];
        const newTx = addTransaction({
          recipient,
          bankingName,
          handle,
          amount,
          direction: 'paid',
          status: 'success',
          bankShortName: primaryBank?.shortName ?? 'HDFC Demo',
          bankColor: primaryBank?.color ?? '#1E3A8A',
          maskedAccount: `DEMO-${(primaryBank?.maskedAccount ?? 'XXXX1426').replace(/\s+/g, '')}`,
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

      <View style={styles.header}>
        <DemoBadge label="DEMO PIN PAD" variant="light" />
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <X size={24} color={Colors.pinText} />
        </TouchableOpacity>
      </View>

      <Text style={styles.bankLine}>
        SAVINGS · {bankName} ··· {maskedAccount.slice(-4)}
      </Text>

      {/* Cream summary card matching IMG_f9326dc7.jpg NEW design */}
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
        <View style={styles.summaryIcon}>
          <User size={16} color="#FFFFFF" />
        </View>
      </View>

      <View style={styles.pinArea}>
        <Text style={styles.enterLabel}>Enter any {pinLength} demo digits</Text>
        <View style={styles.dotsRow}>
          {Array.from({ length: pinLength }).map((_, idx) => {
            const filled = idx < pin.length;
            return <View key={idx} style={[styles.dot, filled && styles.dotFilled]} />;
          })}
        </View>
      </View>

      <View style={styles.tipRow}>
        <Info size={14} color="#D97706" />
        <Text style={styles.tipText}>Demo screen — never enter your real UPI or ATM PIN</Text>
      </View>

      {/* Numeric keypad matching IMG_f9326dc7.jpg */}
      <View style={styles.keypad}>
        {KEYS.map((k) => {
          const isSubmit = k === 'submit';
          const isBack = k === 'back';
          const ready = pin.length === pinLength;
          return (
            <TouchableOpacity
              key={k}
              activeOpacity={0.7}
              onPress={() => handleKeyPress(k)}
              style={[
                styles.keyBtn,
                isSubmit && (ready ? styles.keySubmitReady : styles.keySubmitDisabled),
                isBack && styles.keyGhost,
              ]}
            >
              {isBack ? (
                <Delete size={22} color={Colors.pinText} />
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.pinSheetBg,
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
    paddingBottom: 10,
  },
  bankLine: {
    paddingHorizontal: Spacing.lg,
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.pinText,
    marginBottom: 14,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    padding: 16,
    borderRadius: Radii.lg,
    backgroundColor: Colors.pinSheetCard,
    borderWidth: 1,
    borderColor: Colors.pinSheetCardBorder,
  },
  summaryMain: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.pinText,
  },
  summarySub: {
    fontSize: 12,
    color: Colors.pinMuted,
    marginTop: 3,
  },
  summaryIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: Colors.pinActionBlue,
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
    color: Colors.pinText,
    marginBottom: 18,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 14,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#6B7280',
    backgroundColor: 'transparent',
  },
  dotFilled: {
    backgroundColor: Colors.pinText,
    borderColor: Colors.pinText,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 14,
    paddingHorizontal: 16,
  },
  tipText: {
    fontSize: 12,
    color: Colors.pinMuted,
    fontWeight: '500',
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingBottom: 12,
    rowGap: 8,
  },
  keyBtn: {
    width: '31.5%',
    height: 54,
    borderRadius: 27,
    backgroundColor: Colors.pinKeyBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyGhost: {
    backgroundColor: '#E5E7EB',
  },
  keySubmitReady: {
    backgroundColor: Colors.pinActionBlue,
  },
  keySubmitDisabled: {
    backgroundColor: '#93C5FD',
  },
  keyText: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.pinText,
  },
  submitText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
