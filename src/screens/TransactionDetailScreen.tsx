import React, { useMemo, useState } from 'react';
import {
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Clipboard from 'expo-clipboard';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Copy,
  HelpCircle,
  History,
  Landmark,
  ReceiptText,
  Share2,
} from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { DEMO_CONFIG } from '../constants/demoConfig';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii, Spacing } from '../theme';
import { BankLogo, DemoBadge } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'TransactionDetail'>;

export const TransactionDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { transactions, colors } = useDemoState();
  const [expanded, setExpanded] = useState(true);

  const tx = useMemo(
    () => transactions.find((t) => t.id === route.params.transactionId) ?? transactions[0],
    [transactions, route.params.transactionId]
  );

  const isReceived = tx.direction === 'received';

  const copyText = async (label: string, val: string) => {
    await Clipboard.setStringAsync(val);
    Alert.alert('Copied', `${label} copied: ${val}`);
  };

  const shareSummary = async () => {
    await Share.share({
      message: `[DEMO ONLY — NOT A REAL RECEIPT]\nPayDemo Simulation\n${isReceived ? 'Received from' : 'Paid to'}: ${tx.recipient}\nAmount: ₹${tx.amount}\nDemo Ref: ${tx.id}\nDate: ${tx.fullDateLabel}`,
    });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]} edges={['bottom']}>
      {/* Green status header with unmistakable DEMO watermark matching image_4.png */}
      <View style={styles.greenHeader}>
        <SafeAreaView edges={['top']}>
          <View style={styles.watermarkStrip}>
            <Text style={styles.watermarkStripText}>{DEMO_CONFIG.receiptWatermark}</Text>
          </View>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
              <ArrowLeft size={23} color="#FFFFFF" />
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <Text style={styles.headerTitle}>Transaction Successful (DEMO)</Text>
              <Text style={styles.headerSub}>{tx.fullDateLabel}</Text>
            </View>
            <DemoBadge label="DEMO" variant="solid" />
          </View>
        </SafeAreaView>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Receipt Card matching image_4.png */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.bgCardAlt, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.paidToLabel, { color: colors.textPrimary }]}>
            {isReceived ? 'Received from' : 'Paid to'}
          </Text>

          <View style={styles.recipientRow}>
            <View
              style={[
                styles.initialsAvatar,
                { backgroundColor: isReceived ? '#38BDF8' : colors.primary },
              ]}
            >
              <Text style={styles.initialsText}>
                {tx.initials ?? tx.recipient.slice(0, 2).toUpperCase()}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.recipientName, { color: colors.textPrimary }]}>
                {tx.recipient}
              </Text>
              <Text style={[styles.handle, { color: colors.textSecondary }]}>
                {tx.handle}
              </Text>
            </View>
            <Text style={[styles.amount, { color: colors.textPrimary }]}>
              ₹{Number.isInteger(tx.amount) ? tx.amount.toLocaleString('en-IN') : tx.amount.toFixed(2)}
            </Text>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <TouchableOpacity
            style={styles.detailsHeader}
            onPress={() => setExpanded((e) => !e)}
          >
            <View style={styles.detailsLeft}>
              <ReceiptText size={18} color={colors.textPrimary} />
              <Text style={[styles.detailsTitle, { color: colors.textPrimary }]}>
                {isReceived ? 'Transfer Details (Demo)' : 'Payment Details (Demo)'}
              </Text>
            </View>
            {expanded ? (
              <ChevronUp size={20} color={colors.textPrimary} />
            ) : (
              <ChevronDown size={20} color={colors.textPrimary} />
            )}
          </TouchableOpacity>

          {expanded ? (
            <View style={styles.detailsBody}>
              <Text style={[styles.metaLabel, { color: colors.textSecondary }]}>
                PayDemo Transaction ID
              </Text>
              <View style={styles.copyRow}>
                <Text style={[styles.metaVal, { color: colors.textPrimary }]}>{tx.id}</Text>
                <TouchableOpacity onPress={() => copyText('Demo Tx ID', tx.id)}>
                  <Copy size={16} color={colors.textPurple} />
                </TouchableOpacity>
              </View>

              <Text style={[styles.metaLabel, { color: colors.textSecondary, marginTop: 14 }]}>
                {isReceived ? 'Credited to' : 'Debited from'}
              </Text>
              <View style={styles.bankRow}>
                <BankLogo
                  initials={tx.bankShortName.slice(0, 2).toUpperCase()}
                  color={tx.bankColor}
                  size={34}
                />
                <View style={{ flex: 1 }}>
                  <View style={styles.bankTopLine}>
                    <Text style={[styles.metaVal, { color: colors.textPrimary }]}>
                      {tx.maskedAccount}
                    </Text>
                    <Text style={[styles.metaVal, { color: colors.textPrimary }]}>
                      ₹{Number.isInteger(tx.amount) ? tx.amount : tx.amount.toFixed(2)}
                    </Text>
                  </View>
                  <View style={[styles.copyRow, { marginTop: 5 }]}>
                    <Text style={[styles.utrText, { color: colors.textSecondary }]}>
                      UTR: {tx.utr}
                    </Text>
                    <TouchableOpacity onPress={() => copyText('Demo UTR', tx.utr)}>
                      <Copy size={15} color={colors.textPurple} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ) : null}

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          {/* Action buttons matching image_4.png */}
          <View style={styles.actionsRow}>
            {isReceived ? (
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => navigation.navigate('CheckBalance')}
              >
                <View style={[styles.actionCircle, { backgroundColor: colors.primaryTintBgStrong }]}>
                  <Landmark size={20} color={colors.textPurple} />
                </View>
                <Text style={[styles.actionLabel, { color: colors.textPrimary }]}>
                  Check Balance
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() =>
                  navigation.navigate('PayAmount', {
                    recipient: tx.recipient,
                    bankingName: tx.bankingName,
                    handle: tx.handle,
                  })
                }
              >
                <View style={[styles.actionCircle, { backgroundColor: colors.primaryTintBgStrong }]}>
                  <ArrowUpRight size={20} color={colors.textPurple} />
                </View>
                <Text style={[styles.actionLabel, { color: colors.textPrimary }]}>
                  Pay Again
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => navigation.navigate('MainTabs', { screen: 'History' })}
            >
              <View style={[styles.actionCircle, { backgroundColor: colors.primaryTintBgStrong }]}>
                <History size={20} color={colors.textPurple} />
              </View>
              <Text style={[styles.actionLabel, { color: colors.textPrimary }]}>
                View History
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn} onPress={shareSummary}>
              <View style={[styles.actionCircle, { backgroundColor: colors.primaryTintBgStrong }]}>
                <Share2 size={19} color={colors.textPurple} />
              </View>
              <Text style={[styles.actionLabel, { color: colors.textPrimary }]}>
                Share Demo
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.supportCard,
            { backgroundColor: colors.bgCardAlt, borderColor: colors.border },
          ]}
          onPress={() => navigation.navigate('Settings')}
        >
          <HelpCircle size={20} color={colors.textPrimary} />
          <Text style={[styles.supportText, { color: colors.textPrimary }]}>
            Contact PayDemo Support
          </Text>
          <ChevronRight size={20} color={colors.textMuted} style={{ marginLeft: 'auto' }} />
        </TouchableOpacity>

        <Text style={[styles.footerText, { color: colors.textMuted }]}>
          UI PROTOTYPE ONLY • NO REAL FINANCIAL TRANSACTION OCCURRED
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  greenHeader: {
    backgroundColor: '#388E3D',
  },
  watermarkStrip: {
    backgroundColor: 'rgba(0,0,0,0.28)',
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  watermarkStripText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#FEF08A',
    textAlign: 'center',
    letterSpacing: 0.7,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 14,
    gap: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSub: {
    fontSize: 12,
    color: '#DCFCE7',
    marginTop: 2,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
    gap: 12,
  },
  card: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: 16,
  },
  paidToLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 14,
  },
  recipientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  initialsAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  recipientName: {
    fontSize: 16,
    fontWeight: '600',
  },
  handle: {
    fontSize: 12.5,
    marginTop: 2,
  },
  amount: {
    fontSize: 19,
    fontWeight: '800',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 16,
  },
  detailsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailsTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  detailsBody: {
    marginTop: 14,
  },
  metaLabel: {
    fontSize: 12,
  },
  copyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  metaVal: {
    fontSize: 14.5,
    fontWeight: '600',
  },
  bankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  bankTopLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  utrText: {
    fontSize: 13,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  actionCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 11.5,
    fontWeight: '500',
    textAlign: 'center',
  },
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: Radii.md,
    borderWidth: 1,
    paddingHorizontal: 16,
    height: 54,
  },
  supportText: {
    fontSize: 14.5,
    fontWeight: '600',
  },
  footerText: {
    fontSize: 10.5,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 0.5,
  },
});
