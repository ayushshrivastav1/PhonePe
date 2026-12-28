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
  GitFork,
  HelpCircle,
  History,
  ReceiptText,
  Share2,
  User,
} from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { DEMO_CONFIG } from '../constants/demoConfig';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Radii, Spacing } from '../theme';
import { BankLogo, DemoBadge } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'TransactionDetail'>;

export const TransactionDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { transactions } = useDemoState();
  const [expanded, setExpanded] = useState(true);

  const tx = useMemo(
    () => transactions.find((t) => t.id === route.params.transactionId) ?? transactions[0],
    [transactions, route.params.transactionId]
  );

  const copyText = async (label: string, val: string) => {
    await Clipboard.setStringAsync(val);
    Alert.alert('Copied', `${label} copied: ${val}`);
  };

  const shareSummary = async () => {
    await Share.share({
      message: `[DEMO ONLY — NOT A REAL RECEIPT]\nPayDemo Simulation\nRecipient: ${tx.recipient}\nAmount: ₹${tx.amount}\nRef ID: ${tx.id}\nDate: ${tx.fullDateLabel}`,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      {/* Green status header with unmistakable DEMO watermark matching 1_BSYAdvfuxLHlOIW7OYsjww.png */}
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
        {/* Main Paid To Card */}
        <View style={styles.card}>
          <Text style={styles.paidToLabel}>
            {tx.direction === 'received' ? 'Received from' : 'Paid to'}
          </Text>

          <View style={styles.recipientRow}>
            <View style={styles.purpleAvatar}>
              <User size={22} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.recipientName}>{tx.recipient}</Text>
              <Text style={styles.handle}>{tx.handle}</Text>
            </View>
            <Text style={styles.amount}>
              ₹{Number.isInteger(tx.amount) ? tx.amount.toLocaleString('en-IN') : tx.amount.toFixed(2)}
            </Text>
          </View>

          <View style={styles.divider} />

          {/* Accordion header */}
          <TouchableOpacity
            style={styles.detailsHeader}
            onPress={() => setExpanded((e) => !e)}
          >
            <View style={styles.detailsLeft}>
              <ReceiptText size={18} color="#C4B5FD" />
              <Text style={styles.detailsTitle}>Payment details (Simulated)</Text>
            </View>
            {expanded ? (
              <ChevronUp size={20} color="#E4E4E7" />
            ) : (
              <ChevronDown size={20} color="#E4E4E7" />
            )}
          </TouchableOpacity>

          {expanded ? (
            <View style={styles.detailsBody}>
              <Text style={styles.metaLabel}>Demo Transaction ID</Text>
              <View style={styles.copyRow}>
                <Text style={styles.metaVal}>{tx.id}</Text>
                <TouchableOpacity onPress={() => copyText('Demo Tx ID', tx.id)}>
                  <Copy size={16} color={Colors.textPurple} />
                </TouchableOpacity>
              </View>

              <Text style={[styles.metaLabel, { marginTop: 14 }]}>
                {tx.direction === 'received' ? 'Credited to' : 'Debited from'}
              </Text>
              <View style={styles.bankRow}>
                <BankLogo
                  initials={tx.bankShortName.slice(0, 2).toUpperCase()}
                  color={tx.bankColor}
                  size={30}
                />
                <View style={{ flex: 1 }}>
                  <View style={styles.bankTopLine}>
                    <Text style={styles.metaVal}>{tx.maskedAccount}</Text>
                    <Text style={styles.metaVal}>
                      ₹{Number.isInteger(tx.amount) ? tx.amount : tx.amount.toFixed(2)}
                    </Text>
                  </View>
                  <View style={[styles.copyRow, { marginTop: 4 }]}>
                    <Text style={styles.utrText}>UTR: {tx.utr}</Text>
                    <TouchableOpacity onPress={() => copyText('Demo UTR', tx.utr)}>
                      <Copy size={15} color={Colors.textPurple} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ) : null}

          <View style={styles.divider} />

          {/* 4 circular action buttons matching reference */}
          <View style={styles.actionsRow}>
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
              <View style={styles.actionCircle}>
                <ArrowUpRight size={20} color="#C084FC" />
              </View>
              <Text style={styles.actionLabel}>Pay Again</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => navigation.navigate('MainTabs', { screen: 'History' })}
            >
              <View style={styles.actionCircle}>
                <History size={20} color="#C084FC" />
              </View>
              <Text style={styles.actionLabel}>View History</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => navigation.navigate('SplitExpenses')}
            >
              <View style={styles.actionCircle}>
                <GitFork size={20} color="#C084FC" />
              </View>
              <Text style={styles.actionLabel}>Split Expense</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn} onPress={shareSummary}>
              <View style={styles.actionCircle}>
                <Share2 size={19} color="#C084FC" />
              </View>
              <Text style={styles.actionLabel}>Share Demo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Add To Category purple strip */}
        <TouchableOpacity
          style={styles.categoryBar}
          onPress={() =>
            navigation.navigate('MyCategories', {
              transactionId: tx.id,
              returnTo: 'TransactionDetail',
            })
          }
        >
          <Text style={styles.categoryText}>
            {tx.category ? `Category: ${tx.category}` : 'Add To Category'}
          </Text>
          <ChevronDown size={20} color="#C4B5FD" />
        </TouchableOpacity>

        {/* Support card */}
        <TouchableOpacity
          style={styles.supportCard}
          onPress={() => navigation.navigate('Settings')}
        >
          <HelpCircle size={20} color="#E4E4E7" />
          <Text style={styles.supportText}>Contact PayDemo Support</Text>
          <ChevronRight size={20} color={Colors.textMuted} style={{ marginLeft: 'auto' }} />
        </TouchableOpacity>

        <Text style={styles.footerText}>
          UI PROTOTYPE ONLY • NO REAL FINANCIAL TRANSACTION OCCURRED
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  greenHeader: {
    backgroundColor: Colors.successHeader,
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
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  paidToLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  recipientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  purpleAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recipientName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  handle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  amount: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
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
    fontSize: 14.5,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  detailsBody: {
    marginTop: 14,
  },
  metaLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  copyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  metaVal: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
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
    fontSize: 12.5,
    color: Colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    gap: 7,
  },
  actionCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryTintBgStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#E4E4E7',
    textAlign: 'center',
  },
  categoryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primaryTintBg,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.primaryTintBorder,
    paddingHorizontal: 16,
    height: 50,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#DDD6FE',
  },
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    height: 52,
  },
  supportText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  footerText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 0.5,
  },
});
