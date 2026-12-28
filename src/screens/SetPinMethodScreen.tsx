import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CheckCircle2, CreditCard, IdCard } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { Colors, Radii, Spacing } from '../theme';
import { BankLogo, DemoBadge } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'SetPinMethod'>;

export const SetPinMethodScreen: React.FC<Props> = ({ navigation, route }) => {
  const [method, setMethod] = useState<'id' | 'card'>('id');
  const bankName = route.params?.bankName ?? 'Indian Demo Bank';
  const maskedAccount = route.params?.maskedAccount ?? 'XXXX 4117';

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.skipRow}>
        <DemoBadge label="DEMO SETUP" />
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Set Demo PIN To Test Flows</Text>
        <Text style={styles.subtitle}>
          Select a simulated verification method. No real ID number or debit card is required.
        </Text>

        <View style={styles.bankLine}>
          <BankLogo initials="IB" color="#D97706" size={28} />
          <Text style={styles.bankName}>
            {bankName} - {maskedAccount.slice(-4)}
          </Text>
        </View>

        <View style={styles.divider} />

        {/* Option 1 */}
        <TouchableOpacity
          style={styles.optionRow}
          activeOpacity={0.8}
          onPress={() => setMethod('id')}
        >
          <View style={styles.optionIcon}>
            <IdCard size={24} color="#E4E4E7" strokeWidth={1.7} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.optionTitle}>Demo ID linked with account</Text>
            <Text style={styles.optionSub}>
              Simulated option mimicking ID-based onboarding flow
            </Text>
          </View>
          {method === 'id' ? (
            <CheckCircle2 size={24} color={Colors.success} fill={Colors.success} stroke="#052E16" />
          ) : (
            <View style={styles.radioEmpty} />
          )}
        </TouchableOpacity>

        <View style={styles.divider} />

        {/* Option 2 */}
        <TouchableOpacity
          style={styles.optionRow}
          activeOpacity={0.8}
          onPress={() => setMethod('card')}
        >
          <View style={styles.optionIcon}>
            <CreditCard size={24} color="#E4E4E7" strokeWidth={1.7} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.optionTitle}>Demo Debit / ATM Card</Text>
            <Text style={styles.optionSub}>
              Simulated card option for previewing the PIN setup screen
            </Text>
          </View>
          {method === 'card' ? (
            <CheckCircle2 size={24} color={Colors.success} fill={Colors.success} stroke="#052E16" />
          ) : (
            <View style={styles.radioEmpty} />
          )}
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.consent}>
          This screen is an offline UI demonstration only. No Aadhaar, debit card, or personal
          banking information is collected, stored, or transmitted.
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.powered}>SIMULATED DEMO FLOW • NOT REAL UPI</Text>
        <TouchableOpacity
          style={styles.continueBtn}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate('EnterDemoPin', {
              mode: 'setup',
              bankName,
              maskedAccount,
              pinLength: method === 'id' ? 6 : 4,
            })
          }
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bgPure,
  },
  skipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: 12,
    paddingBottom: 14,
  },
  skipText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.textPurple,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    marginTop: 6,
    lineHeight: 19,
  },
  bankLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 22,
    marginBottom: 18,
  },
  bankName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    gap: 14,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    backgroundColor: '#121215',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  optionSub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 17,
  },
  radioEmpty: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#52525B',
  },
  consent: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17.5,
    marginTop: 18,
  },
  footer: {
    gap: 12,
  },
  powered: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.textMuted,
    textAlign: 'center',
    letterSpacing: 0.9,
  },
  continueBtn: {
    backgroundColor: Colors.primary,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.xs,
  },
  continueText: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
