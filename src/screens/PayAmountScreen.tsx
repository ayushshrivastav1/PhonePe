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
import { Colors, Radii, Spacing } from '../theme';
import { DemoBadge, ScreenHeader } from '../components';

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

  const { selectedPayCategory, linkedBanks } = useDemoState();
  const [amount, setAmount] = useState(prefillAmount);
  const [note, setNote] = useState('');

  const numericAmount = parseFloat(amount);
  const valid = Number.isFinite(numericAmount) && numericAmount > 0;
  const primaryBank = linkedBanks[0];

  const onProceed = () => {
    if (!valid) return;
    navigation.navigate('EnterDemoPin', {
      mode: 'pay',
      recipient,
      bankingName,
      handle,
      amount: numericAmount,
      note: note.trim() || undefined,
      category: selectedPayCategory,
      bankName: primaryBank?.bankName ?? 'HDFC Demo Bank',
      maskedAccount: primaryBank?.maskedAccount ?? 'XXXX 1426',
      pinLength: 4,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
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
          {/* Recipient header matching 1_UHX4m_3NaFJpp048i3CBCA.png */}
          <View style={styles.recipientRow}>
            <View style={[styles.avatar, { backgroundColor: avatarColor }]}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.recipientName}>{recipient}</Text>
              <Text style={styles.bankingName}>Demo name: {bankingName}</Text>
            </View>
          </View>

          {/* Amount input with vivid purple border */}
          <View style={styles.amountBox}>
            <Text style={styles.rupee}>₹</Text>
            <TextInput
              value={amount}
              onChangeText={(t) => setAmount(t.replace(/[^0-9.]/g, ''))}
              placeholder="Enter amount"
              placeholderTextColor={Colors.textMuted}
              keyboardType="decimal-pad"
              style={styles.amountInput}
              autoFocus
            />
          </View>

          {/* Optional note */}
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Add a message (optional)"
            placeholderTextColor={Colors.textMuted}
            style={styles.noteInput}
          />

          {/* Add to category selector matching 1_UHX4m_3NaFJpp048i3CBCA.png */}
          <TouchableOpacity
            style={styles.categoryCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('MyCategories', { returnTo: 'PayAmount' })}
          >
            <Text style={styles.categoryText}>
              {selectedPayCategory ? `Category: ${selectedPayCategory}` : 'Add to category'}
            </Text>
            <ChevronDown size={20} color="#C4B5FD" />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.disclaimer}>
            Simulated payment screen — no money will be debited.
          </Text>
          <TouchableOpacity
            style={[styles.proceedBtn, valid && styles.proceedBtnActive]}
            disabled={!valid}
            activeOpacity={0.85}
            onPress={onProceed}
          >
            <Text style={[styles.proceedText, valid && styles.proceedTextActive]}>
              Proceed To Pay
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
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
    color: Colors.textPrimary,
  },
  bankingName: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.8,
    borderColor: Colors.primaryBright,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    height: 58,
    backgroundColor: '#12101A',
    marginBottom: 14,
  },
  rupee: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    height: 48,
    fontSize: 14.5,
    color: Colors.textPrimary,
    backgroundColor: Colors.bgCard,
    marginBottom: 14,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primaryTintBg,
    borderWidth: 1,
    borderColor: Colors.primaryTintBorder,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    height: 50,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#DDD6FE',
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 12,
    gap: 10,
  },
  disclaimer: {
    fontSize: 11.5,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  proceedBtn: {
    backgroundColor: '#27272A',
    height: 50,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  proceedBtnActive: {
    backgroundColor: Colors.primary,
  },
  proceedText: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#71717A',
  },
  proceedTextActive: {
    color: '#FFFFFF',
  },
});
