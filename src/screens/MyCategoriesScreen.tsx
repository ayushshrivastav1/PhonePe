import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Check, Square } from 'lucide-react-native';
import { ExpenseCategory, RootStackParamList } from '../constants/types';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Radii, Spacing } from '../theme';
import { ScreenHeader } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'MyCategories'>;

export const MyCategoriesScreen: React.FC<Props> = ({ navigation, route }) => {
  const {
    categories,
    selectedPayCategory,
    setSelectedPayCategory,
    updateTransactionCategory,
    transactions,
  } = useDemoState();

  const txId = route.params?.transactionId;
  const existingTx = txId ? transactions.find((t) => t.id === txId) : undefined;
  const [selected, setSelected] = useState<ExpenseCategory | undefined>(
    existingTx?.category ?? selectedPayCategory
  );

  const onSave = () => {
    if (txId) {
      updateTransactionCategory(txId, selected);
    } else {
      setSelectedPayCategory(selected);
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader
        title="My Categories"
        onBack={() => navigation.goBack()}
        showHelp={false}
        rightSlot={
          <TouchableOpacity onPress={() => setSelected(undefined)}>
            <Text style={styles.clearText}>Clear all</Text>
          </TouchableOpacity>
        }
      />

      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const active = selected === item;
          return (
            <TouchableOpacity
              style={[styles.row, active && styles.rowActive]}
              onPress={() => setSelected(active ? undefined : item)}
            >
              <Text style={styles.rowText}>{item}</Text>
              {active ? (
                <View style={styles.checkBox}>
                  <Check size={14} color="#FFFFFF" strokeWidth={3} />
                </View>
              ) : (
                <Square size={21} color="#52525B" />
              )}
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
        <Text style={styles.saveText}>Save to Category</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  clearText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.textPurple,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 17,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
    borderRadius: Radii.sm,
  },
  rowActive: {
    backgroundColor: Colors.primaryTintBg,
    borderBottomColor: 'transparent',
  },
  rowText: {
    fontSize: 15.5,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  checkBox: {
    width: 21,
    height: 21,
    borderRadius: 5,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    margin: Spacing.lg,
    height: 50,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
