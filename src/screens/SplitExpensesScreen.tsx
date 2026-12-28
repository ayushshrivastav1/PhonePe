import React, { useState } from 'react';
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
import { Plus, Users } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Radii, Spacing } from '../theme';
import { DemoBadge, ScreenHeader } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'SplitExpenses'>;

export const SplitExpensesScreen: React.FC<Props> = ({ navigation }) => {
  const { splits, addSplitExpense } = useDemoState();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const handleAdd = () => {
    const val = parseFloat(amount);
    if (!title.trim() || !val || val <= 0) return;
    addSplitExpense(title.trim(), val, ['You', 'Rohan', 'Priya']);
    setTitle('');
    setAmount('');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Split Expenses"
        onBack={() => navigation.goBack()}
        rightSlot={<DemoBadge label="DEMO" />}
      />

      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Create Demo Split</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, { flex: 1.5 }]}
            placeholder="Title (e.g. Dinner)"
            placeholderTextColor={Colors.textMuted}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="₹ Total"
            placeholderTextColor={Colors.textMuted}
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
          <Plus size={18} color="#FFFFFF" />
          <Text style={styles.addText}>Split Equally (You, Rohan, Priya)</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={splits}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.iconBox}>
                <Users size={20} color="#C084FC" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.date}>{item.date}</Text>
              </View>
              <Text style={styles.total}>₹{item.totalAmount}</Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.meta}>₹{item.perPerson} per person</Text>
              <Text style={styles.settled}>
                {item.settledCount}/{item.participants.length} settled
              </Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  formCard: {
    backgroundColor: Colors.primaryTintBg,
    borderWidth: 1,
    borderColor: Colors.primaryTintBorder,
    borderRadius: Radii.lg,
    marginHorizontal: Spacing.lg,
    padding: 14,
    marginBottom: 14,
    gap: 10,
  },
  formTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    backgroundColor: Colors.bgInput,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    height: 44,
    color: Colors.textPrimary,
    fontSize: 14,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    height: 44,
    borderRadius: Radii.md,
    gap: 6,
  },
  addText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  list: {
    paddingHorizontal: Spacing.lg,
    gap: 10,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.primaryTintBgStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  date: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  total: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.divider,
  },
  meta: {
    fontSize: 12.5,
    color: Colors.textSecondary,
  },
  settled: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.success,
  },
});
