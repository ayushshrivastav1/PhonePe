import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowDownLeft, ArrowUpRight, CheckCircle2, RefreshCw } from 'lucide-react-native';
import { DemoTransaction } from '../constants/types';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii } from '../theme';

interface TransactionRowProps {
  item: DemoTransaction;
  onPress: () => void;
}

export const TransactionRow: React.FC<TransactionRowProps> = React.memo(({ item, onPress }) => {
  const { colors, themeMode } = useDemoState();
  const isHighlighted = Boolean(item.isHighlighted);
  const titlePrefix =
    item.direction === 'received'
      ? 'Received from'
      : item.direction === 'autopay'
        ? 'Payment to'
        : 'Paid to';
  const accountPrefix = item.direction === 'received' ? 'Credited to' : 'Debited from';

  const highlightTextColor = themeMode === 'dark' ? '#D8B4FE' : '#5F259F';
  const highlightSubColor = themeMode === 'dark' ? '#C4B5FD' : '#6D28D9';

  return (
    <TouchableOpacity
      activeOpacity={0.78}
      onPress={onPress}
      style={[
        styles.row,
        isHighlighted
          ? {
              backgroundColor: colors.primaryTintBg,
              borderColor: colors.primaryTintBorder,
              marginHorizontal: 12,
              marginBottom: 10,
              borderRadius: Radii.lg,
              borderWidth: 1,
            }
          : {
              backgroundColor: colors.bg,
              marginHorizontal: 6,
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: colors.divider,
            },
      ]}
    >
      <View
        style={[
          styles.iconWrap,
          isHighlighted
            ? {
                backgroundColor: themeMode === 'dark' ? 'rgba(168, 85, 247, 0.2)' : 'rgba(123, 34, 226, 0.14)',
                borderRadius: 20,
              }
            : {
                backgroundColor: colors.bgCard,
                borderWidth: 1,
                borderColor: colors.border,
              },
        ]}
      >
        {isHighlighted ? (
          <CheckCircle2 size={22} color={themeMode === 'dark' ? '#E9D5FF' : colors.primaryDeep} strokeWidth={1.9} />
        ) : item.direction === 'received' ? (
          <ArrowDownLeft size={20} color={colors.success} strokeWidth={2.2} />
        ) : item.direction === 'autopay' ? (
          <RefreshCw size={18} color={colors.textPurple} strokeWidth={2.2} />
        ) : (
          <ArrowUpRight size={20} color={colors.textPrimary} strokeWidth={2.2} />
        )}
      </View>

      <View style={styles.mid}>
        <View style={styles.topLine}>
          <Text style={[styles.prefix, { color: isHighlighted ? highlightTextColor : colors.textSecondary }]}>
            {titlePrefix}
          </Text>
          {item.direction === 'autopay' ? (
            <View
              style={[
                styles.autopayPill,
                { backgroundColor: colors.primaryTintBgStrong, borderColor: colors.primaryTintBorder },
              ]}
            >
              <Text style={[styles.autopayText, { color: colors.textPurple }]}>AUTOPAY</Text>
            </View>
          ) : null}
        </View>
        <Text style={[styles.recipient, { color: colors.textPrimary }]} numberOfLines={1}>
          {item.recipient}
        </Text>
        <Text style={[styles.time, { color: isHighlighted ? highlightSubColor : colors.textMuted }]}>
          {item.timestampLabel}
          {item.category ? ` • ${item.category}` : ''}
        </Text>
      </View>

      <View style={styles.right}>
        <Text
          style={[
            styles.amount,
            { color: item.direction === 'received' ? colors.success : colors.textPrimary },
          ]}
        >
          {item.direction === 'received' ? '+ ' : ''}₹
          {Number.isInteger(item.amount) ? item.amount.toLocaleString('en-IN') : item.amount.toFixed(2)}
        </Text>
        <View style={styles.bankLine}>
          <Text style={[styles.accountText, { color: isHighlighted ? highlightSubColor : colors.textMuted }]}>
            {accountPrefix}
          </Text>
          <View style={[styles.bankMini, { backgroundColor: item.bankColor }]}>
            <Text style={styles.bankMiniText}>{item.bankShortName.slice(0, 1)}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  mid: {
    flex: 1,
    paddingRight: 8,
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  prefix: {
    fontSize: 12,
  },
  autopayPill: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    borderWidth: 1,
  },
  autopayText: {
    fontSize: 8.5,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  recipient: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  time: {
    fontSize: 11.5,
    marginTop: 5,
  },
  right: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 15.5,
    fontWeight: '700',
  },
  bankLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
  },
  accountText: {
    fontSize: 10.5,
  },
  bankMini: {
    width: 16,
    height: 16,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  bankMiniText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
