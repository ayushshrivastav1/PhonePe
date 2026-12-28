export type TransactionDirection = 'paid' | 'received' | 'autopay';
export type TransactionStatus = 'success' | 'pending' | 'failed';

export type ExpenseCategory =
  | 'Food'
  | 'Shopping'
  | 'Grocery'
  | 'Party'
  | 'Hobbies'
  | 'Bills'
  | 'Recharge'
  | 'Transfer';

export interface DemoBankAccount {
  id: string;
  bankName: string;
  shortName: string;
  maskedAccount: string;
  color: string;
  accentColor: string;
  initials: string;
  demoBalance: number;
  ifsc: string;
  isPrimary?: boolean;
}

export interface DemoContact {
  id: string;
  name: string;
  initials: string;
  phone: string;
  handle: string;
  avatarColor: string;
  lastMessage: string;
  lastDate: string;
  isDemoActive: boolean;
  lastAmount?: number;
}

export interface ChatPaymentMessage {
  id: string;
  contactId: string;
  dateLabel: string;
  time: string;
  amount: number;
  direction: 'sent' | 'received';
  note?: string;
  status: 'PAID' | 'RECEIVED';
}

export interface DemoTransaction {
  id: string;
  recipient: string;
  bankingName: string;
  handle: string;
  amount: number;
  direction: TransactionDirection;
  status: TransactionStatus;
  timestampLabel: string;
  fullDateLabel: string;
  bankShortName: string;
  bankColor: string;
  maskedAccount: string;
  utr: string;
  category?: ExpenseCategory;
  note?: string;
  isHighlighted?: boolean;
  iconBg?: string;
  initials?: string;
}

export interface DemoAlert {
  id: string;
  title: string;
  body: string;
  time: string;
  type: 'payment' | 'offer' | 'bill' | 'security';
  isRead: boolean;
  amount?: string;
}

export interface RechargePlan {
  id: string;
  price: number;
  validity: string;
  data: string;
  calls: string;
  sms: string;
  benefits: string[];
  tab: 'Popular' | 'Unlimited' | 'Data' | 'Annual';
  tag?: string;
}

export interface BillProvider {
  id: string;
  name: string;
  state: string;
  shortCode: string;
  color: string;
}

export interface DemoOffer {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  expiry: string;
  tag: string;
  accent: string;
  isScratchCard?: boolean;
  rewardAmount?: number;
}

export interface SplitExpenseItem {
  id: string;
  title: string;
  totalAmount: number;
  perPerson: number;
  participants: string[];
  date: string;
  settledCount: number;
}

export interface ServiceTileItem {
  id: string;
  label: string;
  iconName: string;
  iconColor: string;
  bgColor?: string;
  badgeText?: string;
  badgeColor?: string;
  hasDot?: boolean;
  route: string;
  routeParams?: Record<string, unknown>;
}

export type RootStackParamList = {
  Splash: undefined;
  MainTabs: { screen?: 'Home' | 'Search' | 'Alerts' | 'History' } | undefined;
  ScanQR: undefined;
  CheckBalance: undefined;
  AddBankAccount: undefined;
  SetPinMethod: { bankName?: string; maskedAccount?: string } | undefined;
  EnterDemoPin: {
    mode: 'balance' | 'pay' | 'setup';
    bankName?: string;
    maskedAccount?: string;
    amount?: number;
    recipient?: string;
    handle?: string;
    bankingName?: string;
    note?: string;
    category?: ExpenseCategory;
    pinLength?: 4 | 6;
  };
  BalanceResult: { bankName: string; maskedAccount: string; balance: number };
  SendMoney: undefined;
  ToMobileNumber: undefined;
  BankTransfer: undefined;
  ContactChat: { contactId: string };
  PayAmount: {
    recipient: string;
    bankingName?: string;
    handle: string;
    initials?: string;
    avatarColor?: string;
    prefillAmount?: string;
    contactId?: string;
    category?: ExpenseCategory;
  };
  TransactionDetail: { transactionId: string };
  HistoryFilters: undefined;
  MyCategories: { transactionId?: string; returnTo?: 'PayAmount' | 'TransactionDetail' } | undefined;
  RechargeBills: undefined;
  MobileRecharge: { initialNumber?: string } | undefined;
  ElectricityBill: undefined;
  Profile: undefined;
  Settings: undefined;
  OffersRewards: undefined;
  SplitExpenses: undefined;
};
