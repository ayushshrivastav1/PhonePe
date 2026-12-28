import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DemoStateProvider, useDemoState } from './src/hooks/DemoStateContext';
import { RootNavigator } from './src/navigation/RootNavigator';

const ThemedRoot: React.FC = () => {
  const { themeMode } = useDemoState();
  return (
    <>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
      <RootNavigator />
    </>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <DemoStateProvider>
        <ThemedRoot />
      </DemoStateProvider>
    </SafeAreaProvider>
  );
}
