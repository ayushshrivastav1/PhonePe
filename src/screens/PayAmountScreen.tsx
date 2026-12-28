import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronDown } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii, Spacing } from '../theme';
import { DemoBadge, ScreenHeader } from '../components';
import { BankSelectSheet } from '../components/BankSelectSheet';

type Props = NativeStackScreenProps<RootStackParamList, 'PayAmount'>;

export const PayAmountScreen: React.FC<Props> = ({ navigation, route }) => {
  const {
    recipient,
    bankingName = recipient.toUpperCase(),
    handle,
    initials = recipient.slice(0, 2).toUpperCase(),
    avatarColor = '#2563EB',
    prefillAmount = '',
  } = route.params;

  const { selectedPayCategory, linkedBanks, colors } = useDemoState();
  const [amount, setAmount] = useState(prefillAmount);
  const [note, setNote] = useState('');
  const [showBankSheet, setShowBankSheet] = useState(false);
  const [selectedBankId, setSelectedBankId] = useState(linkedBanks[0]?.id ?? 'hdfc');

  const numericAmount = parseFloat(amount);
  const valid = Number.isFinite(numericAmount) && numericAmount > 0;
  const activeBank =
    linkedBanks.find((b) => b.id === selectedBankId) ?? linkedBanks[0];

  const onConfirmBankAndProceed = () => {
    setShowBankSheet(false);
    navigation.navigate('EnterDemoPin', {
      mode: 'pay',
      recipient,
      bankingName,
      handle,
      amount: numericAmount,
      note: note.trim() || undefined,
      category: selectedPayCategory,
      bankName: activeBank?.bankName ?? 'HDFC Demo Bank',
      maskedAccount: activeBank?.maskedAccount ?? 'XXXX 1426',
      pinLength: activeBank?.id === 'sbi' || activeBank?.id === 'pnb' ? 6 : 4,
    });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Pay"
        onBack={() => navigation.goBack()}
        rightSlot={<DemoBadge label="DEMO" />}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.body}>
          <View style={styles.recipientRow}>
            <View style={[styles.avatar, { backgroundColor: avatarColor }]}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.recipientName, { color: colors.textPrimary }]}>
                {recipient}
              </Text>
              <Text style={[styles.bankingName, { color: colors.textSecondary }]}>
                Demo name: {bankingName}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.amountBox,
              { borderColor: colors.primaryBright, backgroundColor: colors.bgCard },
            ]}
          >
            <Text style={[styles.rupee, { color: colors.textPrimary }]}>₹</Text>
            <TextInput
              value={amount}
              onChangeText={(t) => setAmount(t.replace(/[^0-9.]/g, ''))}
              placeholder="Enter amount"
              placeholderTextColor={colors.textMuted}
              keyboardType="decimal-pad"
              style={[styles.amountInput, { color: colors.textPrimary }]}
              autoFocus
            />
          </View>

          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Add a message (optional)"
            placeholderTextColor={colors.textMuted}
            style={[
              styles.noteInput,
              {
                borderColor: colors.border,
                backgroundColor: colors.bgCard,
                color: colors.textPrimary,
              },
            ]}
          />

          <TouchableOpacity
            style={[
              styles.categoryCard,
              {
                backgroundColor: colors.primaryTintBg,
                borderColor: colors.primaryTintBorder,
              },
            ]}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('MyCategories', { returnTo: 'PayAmount' })}
          >
            <Text style={[styles.categoryText, { color: colors.textPurple }]}>
              {selectedPayCategory ? `Category: ${selectedPayCategory}` : 'Add to category'}
            </Text>
            <ChevronDown size={20} color={colors.textPurple} />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.disclaimer, { color: colors.textMuted }]}>
            Simulated payment screen — choose a demo bank account next.
          </Text>
          <TouchableOpacity
            style={[
              styles.proceedBtn,
              { backgroundColor: valid ? colors.primary : colors.bgCard },
            ]}
            disabled={!valid}
            activeOpacity={0.85}
            onPress={() => setShowBankSheet(true)}
          >
            <Text
              style={[
                styles.proceedText,
                { color: valid ? '#FFFFFF' : colors.textMuted },
              ]}
            >
              Proceed To Pay
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      <BankSelectSheet
        visible={showBankSheet}
        amount={valid ? numericAmount : 0}
        selectedBankId={selectedBankId}
        onSelectBank={(bank) => setSelectedBankId(bank.id)}
        onAddAccount={() => navigation.navigate('AddBankAccount')}
        onConfirm={onConfirmBankAndProceed}
        onClose={() => setShowBankSheet(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  body: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: 10,
  },
  recipientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 22,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  recipientName: {
    fontSize: 16,
    fontWeight: '700',
  },
  bankingName: {
    fontSize: 12.5,
    marginTop: 2,
  },
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.8,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    height: 58,
    marginBottom: 14,
  },
  rupee: {
    fontSize: 22,
    fontWeight: '700',
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 22,
    fontWeight: '700',
  },
  noteInput: {
    borderWidth: 1,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    height: 48,
    fontSize: 14.5,
    marginBottom: 14,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    height: 50,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 12,
    gap: 10,
  },
  disclaimer: {
    fontSize: 11.5,
    textAlign: 'center',
  },
  proceedBtn: {
    height: 50,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  proceedText: {
    fontSize: 15.5,
    fontWeight: '700',
  },
});
