import React from 'react';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { useDemoState } from '../hooks/DemoStateContext';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RootStackParamList } from '../constants/types';
import { Colors } from '../theme';
import { CustomTabBar } from '../components';

import { SplashScreen } from '../screens/SplashScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { AlertsScreen } from '../screens/AlertsScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { ScanQRScreen } from '../screens/ScanQRScreen';
import { CheckBalanceScreen } from '../screens/CheckBalanceScreen';
import { AddBankAccountScreen } from '../screens/AddBankAccountScreen';
import { SetPinMethodScreen } from '../screens/SetPinMethodScreen';
import { EnterDemoPinScreen } from '../screens/EnterDemoPinScreen';
import { BalanceResultScreen } from '../screens/BalanceResultScreen';
import { SendMoneyScreen } from '../screens/SendMoneyScreen';
import { ToMobileNumberScreen } from '../screens/ToMobileNumberScreen';
import { BankTransferScreen } from '../screens/BankTransferScreen';
import { ContactChatScreen } from '../screens/ContactChatScreen';
import { PayAmountScreen } from '../screens/PayAmountScreen';
import { TransactionDetailScreen } from '../screens/TransactionDetailScreen';
import { HistoryFiltersScreen } from '../screens/HistoryFiltersScreen';
import { MyCategoriesScreen } from '../screens/MyCategoriesScreen';
import { RechargeBillsScreen } from '../screens/RechargeBillsScreen';
import { MobileRechargeScreen } from '../screens/MobileRechargeScreen';
import { ElectricityBillScreen } from '../screens/ElectricityBillScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { OffersRewardsScreen } from '../screens/OffersRewardsScreen';
import { SplitExpensesScreen } from '../screens/SplitExpensesScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const MainTabs: React.FC = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      lazy: true,
    }}
    tabBar={(props) => <CustomTabBar {...props} />}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Search" component={SearchScreen} />
    <Tab.Screen name="Alerts" component={AlertsScreen} />
    <Tab.Screen name="History" component={HistoryScreen} />
  </Tab.Navigator>
);

export const RootNavigator: React.FC = () => {
  const { colors, themeMode } = useDemoState();
  const baseTheme = themeMode === 'dark' ? DarkTheme : DefaultTheme;
  const NavTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      background: colors.bg,
      card: colors.bgTabBar,
      text: colors.textPrimary,
      border: colors.border,
      primary: colors.primary,
    },
  };

  return (
    <NavigationContainer theme={NavTheme}>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="ScanQR" component={ScanQRScreen} />
        <Stack.Screen name="CheckBalance" component={CheckBalanceScreen} />
        <Stack.Screen name="AddBankAccount" component={AddBankAccountScreen} />
        <Stack.Screen name="SetPinMethod" component={SetPinMethodScreen} />
        <Stack.Screen
          name="EnterDemoPin"
          component={EnterDemoPinScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
        <Stack.Screen name="BalanceResult" component={BalanceResultScreen} />
        <Stack.Screen name="SendMoney" component={SendMoneyScreen} />
        <Stack.Screen name="ToMobileNumber" component={ToMobileNumberScreen} />
        <Stack.Screen name="BankTransfer" component={BankTransferScreen} />
        <Stack.Screen name="ContactChat" component={ContactChatScreen} />
        <Stack.Screen name="PayAmount" component={PayAmountScreen} />
        <Stack.Screen name="TransactionDetail" component={TransactionDetailScreen} />
        <Stack.Screen name="HistoryFilters" component={HistoryFiltersScreen} />
        <Stack.Screen name="MyCategories" component={MyCategoriesScreen} />
        <Stack.Screen name="RechargeBills" component={RechargeBillsScreen} />
        <Stack.Screen name="MobileRecharge" component={MobileRechargeScreen} />
        <Stack.Screen name="ElectricityBill" component={ElectricityBillScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="OffersRewards" component={OffersRewardsScreen} />
        <Stack.Screen name="SplitExpenses" component={SplitExpensesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
