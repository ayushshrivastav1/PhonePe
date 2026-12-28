import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import {
  AlarmClock,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  ImagePlus,
} from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { INITIAL_CONTACTS } from '../data/mockData';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Radii, Spacing } from '../theme';
import { BankLogo } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'ContactChat'>;

export const ContactChatScreen: React.FC<Props> = ({ navigation, route }) => {
  const { contactId } = route.params;
  const { chatMessages, addChatMessage, addTransaction, linkedBanks } = useDemoState();
  const [amountText, setAmountText] = useState('');

  const contact = useMemo(
    () => INITIAL_CONTACTS.find((c) => c.id === contactId) ?? INITIAL_CONTACTS[0],
    [contactId]
  );

  const messages = useMemo(
    () => chatMessages.filter((m) => m.contactId === contact.id),
    [chatMessages, contact.id]
  );

  const goPay = (amt: number) => {
    navigation.navigate('PayAmount', {
      recipient: contact.name,
      bankingName: contact.name.toUpperCase(),
      handle: contact.handle,
      initials: contact.initials,
      avatarColor: contact.avatarColor,
      prefillAmount: amt > 0 ? String(amt) : undefined,
      contactId: contact.id,
    });
  };

  const quickPay = () => {
    const val = parseFloat(amountText);
    if (!val || val <= 0) return;
    const primary = linkedBanks[0];
    addChatMessage({
      contactId: contact.id,
      dateLabel: 'Today (Demo)',
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      amount: val,
      direction: 'sent',
      status: 'PAID',
    });
    const newTx = addTransaction({
      recipient: contact.name,
      bankingName: contact.name.toUpperCase(),
      handle: contact.handle,
      amount: val,
      direction: 'paid',
      status: 'success',
      bankShortName: primary?.shortName ?? 'HDFC Demo',
      bankColor: primary?.color ?? '#1E3A8A',
      maskedAccount: `DEMO-${(primary?.maskedAccount ?? 'XXXX1426').replace(/\s+/g, '')}`,
      initials: contact.initials,
    });
    setAmountText('');
    navigation.navigate('TransactionDetail', { transactionId: newTx.id });
  };

  const primaryBank = linkedBanks[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <ArrowLeft size={23} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={[styles.avatar, { backgroundColor: contact.avatarColor }]}>
          <Text style={styles.avatarText}>{contact.initials}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.contactName} numberOfLines={1}>
            {contact.name}
          </Text>
          <Text style={styles.contactSub}>{contact.phone}</Text>
        </View>
        <TouchableOpacity hitSlop={8}>
          <AlarmClock size={21} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity hitSlop={8} onPress={() => navigation.navigate('Settings')}>
          <HelpCircle size={21} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Invite Banner matching IMG_74e65a50.png */}
      {!contact.isDemoActive ? (
        <View style={styles.inviteBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.inviteTitle}>This contact is in Demo Mode</Text>
            <Text style={styles.inviteSub}>
              Simulated payment chat — no real money leaves your device.
            </Text>
          </View>
          <TouchableOpacity style={styles.inviteBtn}>
            <Text style={styles.inviteBtnText}>Invite</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.chatList}
        renderItem={({ item }) => (
          <View style={styles.msgWrap}>
            <Text style={styles.dateLabel}>{item.dateLabel}</Text>
            <View
              style={[
                styles.bubbleAlign,
                item.direction === 'sent' ? styles.alignRight : styles.alignLeft,
              ]}
            >
              <TouchableOpacity activeOpacity={0.85} onPress={() => goPay(item.amount)}>
                <LinearGradient
                  colors={
                    item.direction === 'sent' ? ['#8B2DFF', '#6D28D9'] : ['#27272A', '#1F1F24']
                  }
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.payBubble}
                >
                  <View style={styles.bubbleRow}>
                    <Text style={styles.bubbleAmount}>₹{item.amount}</Text>
                    <View style={styles.bubbleArrow}>
                      <ArrowRight size={14} color="#FFFFFF" />
                    </View>
                  </View>
                  {item.note ? <Text style={styles.bubbleNote}>{item.note}</Text> : null}
                  <View style={styles.bubbleFooter}>
                    <View style={styles.paidRow}>
                      <CheckCircle2 size={13} color="#4ADE80" />
                      <Text style={styles.paidText}>{item.status} • DEMO</Text>
                    </View>
                    <Text style={styles.timeText}>{item.time}</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {contact.lastAmount ? (
        <TouchableOpacity
          style={styles.repeatChip}
          onPress={() => goPay(contact.lastAmount ?? 20)}
        >
          <Text style={styles.repeatText}>Send ₹{contact.lastAmount} again</Text>
        </TouchableOpacity>
      ) : null}

      {/* Bottom Composer */}
      <View style={styles.composer}>
        <Text style={styles.rupeePrefix}>₹</Text>
        <TextInput
          value={amountText}
          onChangeText={(t) => setAmountText(t.replace(/[^0-9.]/g, ''))}
          placeholder="Enter amount"
          placeholderTextColor={Colors.textMuted}
          keyboardType="numeric"
          style={styles.input}
        />
        <TouchableOpacity hitSlop={8} onPress={() => navigation.navigate('ScanQR')}>
          <ImagePlus size={20} color={Colors.textSecondary} />
        </TouchableOpacity>
        {primaryBank ? (
          <BankLogo initials={primaryBank.initials} color={primaryBank.color} size={24} />
        ) : null}
        <TouchableOpacity
          style={[styles.payBtn, parseFloat(amountText) > 0 && styles.payBtnReady]}
          onPress={quickPay}
        >
          <Text style={styles.payBtnText}>PAY</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 10,
    gap: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  contactName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  contactSub: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
  inviteBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5B21B6',
    margin: Spacing.md,
    padding: 12,
    borderRadius: Radii.md,
    gap: 10,
  },
  inviteTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  inviteSub: {
    fontSize: 11.5,
    color: '#EDE9FE',
    marginTop: 2,
  },
  inviteBtn: {
    backgroundColor: '#18181B',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.xs,
  },
  inviteBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  chatList: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 12,
    paddingBottom: 24,
  },
  msgWrap: {
    marginBottom: 18,
  },
  dateLabel: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 10,
  },
  bubbleAlign: {
    flexDirection: 'row',
  },
  alignRight: {
    justifyContent: 'flex-end',
  },
  alignLeft: {
    justifyContent: 'flex-start',
  },
  payBubble: {
    width: 224,
    borderRadius: 16,
    padding: 14,
  },
  bubbleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bubbleAmount: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  bubbleArrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleNote: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
  },
  bubbleFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  paidRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  paidText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  timeText: {
    fontSize: 10.5,
    color: 'rgba(255,255,255,0.75)',
  },
  repeatChip: {
    alignSelf: 'flex-end',
    marginRight: Spacing.lg,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.textSecondary,
  },
  repeatText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141418',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 10,
  },
  rupeePrefix: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.success,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
    paddingVertical: 4,
  },
  payBtn: {
    backgroundColor: '#3F3F46',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: Radii.pill,
  },
  payBtnReady: {
    backgroundColor: Colors.primary,
  },
  payBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
