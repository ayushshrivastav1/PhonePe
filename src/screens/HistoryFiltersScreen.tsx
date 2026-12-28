import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Check, Square } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { useDemoState } from '../hooks/DemoStateContext';
import { Colors, Radii, Spacing } from '../theme';
import { ScreenHeader } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'HistoryFilters'>;

const LEFT_TABS = ['My Categories', 'Payment types', 'Months'] as const;
const MONTHS = ['December 2026', 'November 2026', 'October 2026'];
const DIRECTIONS: { key: 'all' | 'paid' | 'received' | 'autopay'; label: string }[] = [
  { key: 'all', label: 'All Transactions' },
  { key: 'paid', label: 'Paid Money' },
  { key: 'received', label: 'Received Money' },
  { key: 'autopay', label: 'Autopay Mandates' },
];

export const HistoryFiltersScreen: React.FC<Props> = ({ navigation }) => {
  const { categories, historyFilters, setHistoryFilters, resetHistoryFilters } = useDemoState();
  const [activeTab, setActiveTab] = useState<(typeof LEFT_TABS)[number]>('My Categories');
  const [draftCats, setDraftCats] = useState<string[]>(historyFilters.categories);
  const [draftMonths, setDraftMonths] = useState<string[]>(historyFilters.months);
  const [draftDir, setDraftDir] = useState(historyFilters.direction);

  const toggleItem = (list: string[], setter: (v: string[]) => void, item: string) => {
    setter(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const apply = () => {
    setHistoryFilters({
      categories: draftCats,
      months: draftMonths,
      direction: draftDir,
    });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Filters"
        onBack={() => navigation.goBack()}
        showHelp={false}
        rightSlot={
          <TouchableOpacity
            onPress={() => {
              setDraftCats([]);
              setDraftMonths([]);
              setDraftDir('all');
              resetHistoryFilters();
            }}
          >
            <Text style={styles.clearAll}>Clear all</Text>
          </TouchableOpacity>
        }
      />

      {/* Split-pane filter layout matching 1_UHX4m_3NaFJpp048i3CBCA.png */}
      <View style={styles.splitBody}>
        <View style={styles.sidebar}>
          {LEFT_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.sideTab, active && styles.sideTabActive]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.sideTabText, active && styles.sideTabTextActive]}>{tab}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <ScrollView style={styles.rightPane} contentContainerStyle={{ paddingBottom: 20 }}>
          {activeTab === 'My Categories' &&
            categories.map((cat) => {
              const checked = draftCats.includes(cat);
              return (
                <TouchableOpacity
                  key={cat}
                  style={styles.optionRow}
                  onPress={() => toggleItem(draftCats, setDraftCats, cat)}
                >
                  <Text style={styles.optionText}>{cat}</Text>
                  {checked ? (
                    <View style={styles.checkedBox}>
                      <Check size={14} color="#FFFFFF" strokeWidth={3} />
                    </View>
                  ) : (
                    <Square size={20} color="#52525B" />
                  )}
                </TouchableOpacity>
              );
            })}

          {activeTab === 'Payment types' &&
            DIRECTIONS.map((d) => {
              const active = draftDir === d.key;
              return (
                <TouchableOpacity
                  key={d.key}
                  style={styles.optionRow}
                  onPress={() => setDraftDir(d.key)}
                >
                  <Text style={styles.optionText}>{d.label}</Text>
                  <View style={[styles.radio, active && styles.radioActive]} />
                </TouchableOpacity>
              );
            })}

          {activeTab === 'Months' &&
            MONTHS.map((m) => {
              const checked = draftMonths.includes(m);
              return (
                <TouchableOpacity
                  key={m}
                  style={styles.optionRow}
                  onPress={() => toggleItem(draftMonths, setDraftMonths, m)}
                >
                  <Text style={styles.optionText}>{m}</Text>
                  {checked ? (
                    <View style={styles.checkedBox}>
                      <Check size={14} color="#FFFFFF" strokeWidth={3} />
                    </View>
                  ) : (
                    <Square size={20} color="#52525B" />
                  )}
                </TouchableOpacity>
              );
            })}
        </ScrollView>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.addCatBtn}
          onPress={() => navigation.navigate('MyCategories')}
        >
          <Text style={styles.addCatText}>Manage Categories</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyBtn} onPress={apply}>
          <Text style={styles.applyText}>Apply</Text>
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
  clearAll: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.textPurple,
  },
  splitBody: {
    flex: 1,
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.divider,
  },
  sidebar: {
    width: 132,
    backgroundColor: '#131317',
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: Colors.divider,
  },
  sideTab: {
    paddingVertical: 16,
    paddingHorizontal: 14,
  },
  sideTabActive: {
    backgroundColor: Colors.primaryTintBg,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primaryBright,
  },
  sideTabText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  sideTabTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  rightPane: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
  },
  optionText: {
    fontSize: 14.5,
    color: Colors.textPrimary,
  },
  checkedBox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#52525B',
  },
  radioActive: {
    borderColor: Colors.primaryBright,
    backgroundColor: Colors.primary,
  },
  footer: {
    padding: Spacing.lg,
    gap: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.divider,
  },
  addCatBtn: {
    backgroundColor: Colors.primaryTintBgStrong,
    height: 44,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.primaryTintBorder,
  },
  addCatText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#DDD6FE',
  },
  applyBtn: {
    backgroundColor: Colors.primary,
    height: 48,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
