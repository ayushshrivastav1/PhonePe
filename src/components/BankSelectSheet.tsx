import React from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, Info, X } from 'lucide-react-native';
import { DemoBankAccount } from '../constants/types';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii, Spacing } from '../theme';
import { BankLogo } from './BankLogo';
import { DemoBadge } from './DemoBadge';

interface BankSelectSheetProps {
  visible: boolean;
  amount: number;
  selectedBankId: string;
  onSelectBank: (bank: DemoBankAccount) => void;
  onAddAccount: () => void;
  onConfirm: () => void;
  onClose: () => void;
}

export const BankSelectSheet: React.FC<BankSelectSheetProps> = React.memo(
  ({
    visible,
    amount,
    selectedBankId,
    onSelectBank,
    onAddAccount,
    onConfirm,
    onClose,
  }) => {
    const { linkedBanks, colors } = useDemoState();
    const formatted = Number.isInteger(amount)
      ? amount.toLocaleString('en-IN')
      : amount.toFixed(2);

    return (
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={onClose}
      >
        <Pressable style={styles.backdrop} onPress={onClose}>
          <Pressable
            style={[styles.sheet, { backgroundColor: colors.bgPure }]}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Header matching image_3.png */}
            <View style={[styles.header, { borderBottomColor: colors.divider }]}>
              <View>
                <View style={styles.headerTitleRow}>
                  <Text style={[styles.totalLabel, { color: colors.textPrimary }]}>
                    Total Payable
                  </Text>
                  <DemoBadge label="DEMO" />
                </View>
                <Text style={[styles.subNote, { color: colors.textMuted }]}>
                  Select a demo account to simulate payment
                </Text>
              </View>
              <View style={styles.headerRight}>
                <Text style={[styles.totalAmount, { color: colors.textPrimary }]}>
                  ₹{formatted}
                </Text>
                <TouchableOpacity onPress={onClose} hitSlop={10}>
                  <X size={22} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Selectable Bank Accounts */}
            <View style={styles.banksList}>
              {linkedBanks.map((bank) => {
                const isSelected = bank.id === selectedBankId;
                return (
                  <TouchableOpacity
                    key={bank.id}
                    activeOpacity={0.78}
                    onPress={() => onSelectBank(bank)}
                    style={[
                      styles.bankRow,
                      {
                        borderBottomColor: colors.divider,
                        backgroundColor: isSelected ? colors.primaryTintBg : 'transparent',
                      },
                    ]}
                  >
                    <BankLogo initials={bank.initials} color={bank.color} size={38} />
                    <View style={styles.bankMid}>
                      <View style={styles.bankNameRow}>
                        <Text style={[styles.bankName, { color: colors.textPrimary }]} numberOfLines={1}>
                          {bank.bankName} - {bank.maskedAccount.slice(-4)}
                        </Text>
                      </View>
                      <Text style={[styles.bankSub, { color: colors.textSecondary }]}>
                        Demo Account • Balance ₹{bank.demoBalance.toLocaleString('en-IN')}
                      </Text>
                    </View>
                    <Text style={[styles.rowAmount, { color: colors.textPrimary }]}>
                      ₹{formatted}
                    </Text>
                    {isSelected ? (
                      <View style={[styles.checkCircle, { backgroundColor: colors.success }]}>
                        <Check size={14} color="#FFFFFF" strokeWidth={3} />
                      </View>
                    ) : (
                      <View style={[styles.radioEmpty, { borderColor: colors.borderLight }]} />
                    )}
                  </TouchableOpacity>
                );
              })}

              {/* Info row inspired by image_3.png */}
              <View style={styles.infoRow}>
                <Info size={14} color={colors.textMuted} />
                <Text style={[styles.infoText, { color: colors.textMuted }]}>
                  Simulated accounts only — no real bank debit occurs.
                </Text>
              </View>
            </View>

            {/* Add Account Link */}
            <TouchableOpacity
              style={styles.addLink}
              onPress={() => {
                onClose();
                onAddAccount();
              }}
            >
              <Text style={[styles.addLinkText, { color: colors.textPurple }]}>
                Add Demo Bank Account
              </Text>
            </TouchableOpacity>

            {/* Primary CTA Button */}
            <TouchableOpacity
              style={[styles.payBtn, { backgroundColor: colors.primary }]}
              activeOpacity={0.85}
              onPress={onConfirm}
            >
              <Text style={styles.payBtnText}>PAY ₹{formatted} (DEMO)</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    );
  }
);

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingBottom: 22,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  subNote: {
    fontSize: 11.5,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  totalAmount: {
    fontSize: 22,
    fontWeight: '800',
  },
  banksList: {
    paddingTop: 4,
  },
  bankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
  bankMid: {
    flex: 1,
  },
  bankNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bankName: {
    fontSize: 14.5,
    fontWeight: '700',
    flexShrink: 1,
  },
  bankSub: {
    fontSize: 11.5,
    marginTop: 2,
  },
  rowAmount: {
    fontSize: 14,
    fontWeight: '700',
    marginRight: 4,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioEmpty: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
  },
  infoText: {
    fontSize: 11.5,
    flex: 1,
  },
  addLink: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  addLinkText: {
    fontSize: 14,
    fontWeight: '700',
  },
  payBtn: {
    marginHorizontal: Spacing.lg,
    height: 50,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});
