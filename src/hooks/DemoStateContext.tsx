import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  ChatPaymentMessage,
  DemoAlert,
  DemoBankAccount,
  DemoTransaction,
  ExpenseCategory,
  SplitExpenseItem,
} from '../constants/types';
import {
  INITIAL_ALERTS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_EXPENSE_CATEGORIES,
  INITIAL_SPLITS,
  INITIAL_TRANSACTIONS,
  POPULAR_BANKS,
} from '../data/mockData';
import { DarkColors, LightColors, ThemeMode, ThemePalette } from '../theme';

interface HistoryFilterState {
  months: string[];
  categories: string[];
  direction: 'all' | 'paid' | 'received' | 'autopay';
}

interface AppSettingsState {
  notifications: boolean;
  biometricLock: boolean;
  haptics: boolean;
  reduceMotion: boolean;
  language: string;
}

interface DemoContextValue {
  themeMode: ThemeMode;
  colors: ThemePalette;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  transactions: DemoTransaction[];
  linkedBanks: DemoBankAccount[];
  alerts: DemoAlert[];
  chatMessages: ChatPaymentMessage[];
  categories: ExpenseCategory[];
  scratchedOfferIds: string[];
  splits: SplitExpenseItem[];
  unreadAlertsCount: number;
  selectedPayCategory: ExpenseCategory | undefined;
  historyFilters: HistoryFilterState;
  settings: AppSettingsState;
  addTransaction: (tx: Omit<DemoTransaction, 'id' | 'utr' | 'timestampLabel' | 'fullDateLabel'>) => DemoTransaction;
  updateTransactionCategory: (txId: string, category: ExpenseCategory | undefined) => void;
  addLinkedBank: (bank: DemoBankAccount) => void;
  markAlertRead: (alertId: string) => void;
  markAllAlertsRead: () => void;
  addChatMessage: (msg: Omit<ChatPaymentMessage, 'id'>) => void;
  setSelectedPayCategory: (cat: ExpenseCategory | undefined) => void;
  addCustomCategory: (cat: ExpenseCategory) => void;
  setHistoryFilters: (filters: HistoryFilterState) => void;
  resetHistoryFilters: () => void;
  revealScratchCard: (offerId: string) => void;
  addSplitExpense: (title: string, totalAmount: number, participants: string[]) => void;
  updateSetting: <K extends keyof AppSettingsState>(key: K, value: AppSettingsState[K]) => void;
}

const DEFAULT_FILTERS: HistoryFilterState = {
  months: [],
  categories: [],
  direction: 'all',
};

const DemoStateContext = createContext<DemoContextValue | undefined>(undefined);

export const DemoStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [transactions, setTransactions] = useState<DemoTransaction[]>(INITIAL_TRANSACTIONS);
  const [linkedBanks, setLinkedBanks] = useState<DemoBankAccount[]>([
    POPULAR_BANKS[8], // HDFC Demo (XXXX 1426)
    POPULAR_BANKS[0], // SBI Demo (XXXX 2302)
  ]);
  const [alerts, setAlerts] = useState<DemoAlert[]>(INITIAL_ALERTS);
  const [chatMessages, setChatMessages] = useState<ChatPaymentMessage[]>(INITIAL_CHAT_MESSAGES);
  const [categories, setCategories] = useState<ExpenseCategory[]>(INITIAL_EXPENSE_CATEGORIES);
  const [scratchedOfferIds, setScratchedOfferIds] = useState<string[]>([]);
  const [splits, setSplits] = useState<SplitExpenseItem[]>(INITIAL_SPLITS);
  const [selectedPayCategory, setSelectedPayCategory] = useState<ExpenseCategory | undefined>(undefined);
  const [historyFilters, setHistoryFilters] = useState<HistoryFilterState>(DEFAULT_FILTERS);
  const [settings, setSettings] = useState<AppSettingsState>({
    notifications: true,
    biometricLock: false,
    haptics: true,
    reduceMotion: false,
    language: 'English',
  });

  const colors = themeMode === 'light' ? LightColors : DarkColors;

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const addTransaction = useCallback(
    (input: Omit<DemoTransaction, 'id' | 'utr' | 'timestampLabel' | 'fullDateLabel'>): DemoTransaction => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      const dateStr = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const rand = Math.floor(10000 + Math.random() * 89999);
      const newTx: DemoTransaction = {
        ...input,
        id: `DEMO-${Date.now()}`,
        utr: `DEMO-${rand}`,
        timestampLabel: 'Just now',
        fullDateLabel: `${timeStr} on ${dateStr}`,
        isHighlighted: true,
      };
      // Always prepend into History and push an unread Alert
      setTransactions((prev) => [newTx, ...prev]);
      setAlerts((prev) => [
        {
          id: `alert-${Date.now()}`,
          title: `Demo payment of ₹${input.amount} simulated`,
          body: `Paid to ${input.recipient} (${input.handle}). UI simulation only.`,
          time: 'Just now',
          type: 'payment',
          isRead: false,
          amount: `₹${input.amount}`,
        },
        ...prev,
      ]);
      // Reset selected pay category so next transaction starts fresh
      setSelectedPayCategory(undefined);
      return newTx;
    },
    []
  );

  const updateTransactionCategory = useCallback((txId: string, category: ExpenseCategory | undefined) => {
    setTransactions((prev) => prev.map((tx) => (tx.id === txId ? { ...tx, category } : tx)));
  }, []);

  const addLinkedBank = useCallback((bank: DemoBankAccount) => {
    setLinkedBanks((prev) => (prev.some((b) => b.id === bank.id) ? prev : [...prev, bank]));
  }, []);

  const markAlertRead = useCallback((alertId: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === alertId ? { ...a, isRead: true } : a)));
  }, []);

  const markAllAlertsRead = useCallback(() => {
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })));
  }, []);

  const addChatMessage = useCallback((msg: Omit<ChatPaymentMessage, 'id'>) => {
    setChatMessages((prev) => [...prev, { ...msg, id: `m-${Date.now()}` }]);
  }, []);

  const addCustomCategory = useCallback((cat: ExpenseCategory) => {
    setCategories((prev) => (prev.includes(cat) ? prev : [...prev, cat]));
  }, []);

  const resetHistoryFilters = useCallback(() => setHistoryFilters(DEFAULT_FILTERS), []);

  const revealScratchCard = useCallback((offerId: string) => {
    setScratchedOfferIds((prev) => (prev.includes(offerId) ? prev : [...prev, offerId]));
  }, []);

  const addSplitExpense = useCallback((title: string, totalAmount: number, participants: string[]) => {
    const perPerson = Math.round((totalAmount / Math.max(participants.length, 1)) * 100) / 100;
    setSplits((prev) => [
      {
        id: `sp-${Date.now()}`,
        title,
        totalAmount,
        perPerson,
        participants,
        date: 'Today (Demo)',
        settledCount: 1,
      },
      ...prev,
    ]);
  }, []);

  const updateSetting = useCallback(<K extends keyof AppSettingsState>(key: K, value: AppSettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const unreadAlertsCount = useMemo(() => alerts.filter((a) => !a.isRead).length, [alerts]);

  const value = useMemo<DemoContextValue>(
    () => ({
      themeMode,
      colors,
      toggleTheme,
      setThemeMode,
      transactions,
      linkedBanks,
      alerts,
      chatMessages,
      categories,
      scratchedOfferIds,
      splits,
      unreadAlertsCount,
      selectedPayCategory,
      historyFilters,
      settings,
      addTransaction,
      updateTransactionCategory,
      addLinkedBank,
      markAlertRead,
      markAllAlertsRead,
      addChatMessage,
      setSelectedPayCategory,
      addCustomCategory,
      setHistoryFilters,
      resetHistoryFilters,
      revealScratchCard,
      addSplitExpense,
      updateSetting,
    }),
    [
      themeMode,
      colors,
      toggleTheme,
      transactions,
      linkedBanks,
      alerts,
      chatMessages,
      categories,
      scratchedOfferIds,
      splits,
      unreadAlertsCount,
      selectedPayCategory,
      historyFilters,
      settings,
      addTransaction,
      updateTransactionCategory,
      addLinkedBank,
      markAlertRead,
      markAllAlertsRead,
      addChatMessage,
      addCustomCategory,
      resetHistoryFilters,
      revealScratchCard,
      addSplitExpense,
      updateSetting,
    ]
  );

  return <DemoStateContext.Provider value={value}>{children}</DemoStateContext.Provider>;
};

export function useDemoState(): DemoContextValue {
  const ctx = useContext(DemoStateContext);
  if (!ctx) throw new Error('useDemoState must be used inside DemoStateProvider');
  return ctx;
}
