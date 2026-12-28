import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Bell,
  ChevronRight,
  Fingerprint,
  Globe,
  Info,
  Moon,
  Sun,
  Vibrate,
  Zap,
} from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { DEMO_CONFIG } from '../constants/demoConfig';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii, Spacing } from '../theme';
import { DemoBadge, ScreenHeader } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const { settings, updateSetting, themeMode, colors, toggleTheme } = useDemoState();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Settings"
        onBack={() => navigation.goBack()}
        showHelp={false}
        rightSlot={<DemoBadge label="DEMO" />}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Appearance</Text>
        <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
          <View style={[styles.row, { borderBottomWidth: 0 }]}>
            {themeMode === 'dark' ? (
              <Moon size={20} color={colors.primarySoft} />
            ) : (
              <Sun size={20} color="#EA580C" />
            )}
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: colors.textPrimary }]}>
                {themeMode === 'dark' ? 'Dark Theme' : 'Light Theme'}
              </Text>
              <Text style={[styles.sub, { color: colors.textSecondary }]}>
                Switch instantly between Dark and Light mode
              </Text>
            </View>
            <Switch
              value={themeMode === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: '#D4C2F2', true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Preferences</Text>
        <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
          <View style={[styles.row, { borderBottomColor: colors.divider }]}>
            <Bell size={20} color="#3B82F6" />
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: colors.textPrimary }]}>Demo Notifications</Text>
              <Text style={[styles.sub, { color: colors.textSecondary }]}>
                Show in-app alerts for simulated actions
              </Text>
            </View>
            <Switch
              value={settings.notifications}
              onValueChange={(v) => updateSetting('notifications', v)}
              trackColor={{ false: '#D4C2F2', true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.row, { borderBottomColor: colors.divider }]}>
            <Fingerprint size={20} color={colors.textPurple} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: colors.textPrimary }]}>App Lock Preview</Text>
              <Text style={[styles.sub, { color: colors.textSecondary }]}>
                Toggle UI preference (demo only)
              </Text>
            </View>
            <Switch
              value={settings.biometricLock}
              onValueChange={(v) => updateSetting('biometricLock', v)}
              trackColor={{ false: '#D4C2F2', true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.row, { borderBottomColor: colors.divider }]}>
            <Vibrate size={20} color={colors.success} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: colors.textPrimary }]}>Touch Haptics</Text>
              <Text style={[styles.sub, { color: colors.textSecondary }]}>
                Subtle keypad feedback preference
              </Text>
            </View>
            <Switch
              value={settings.haptics}
              onValueChange={(v) => updateSetting('haptics', v)}
              trackColor={{ false: '#D4C2F2', true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.row, { borderBottomWidth: 0 }]}>
            <Zap size={20} color="#F59E0B" />
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: colors.textPrimary }]}>Low-RAM Mode (Redmi A2)</Text>
              <Text style={[styles.sub, { color: colors.textSecondary }]}>
                Disables spring animations for Android Go
              </Text>
            </View>
            <Switch
              value={settings.reduceMotion}
              onValueChange={(v) => updateSetting('reduceMotion', v)}
              trackColor={{ false: '#D4C2F2', true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>General</Text>
        <View style={[styles.card, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
          <TouchableOpacity
            style={[styles.row, { borderBottomColor: colors.divider }]}
            onPress={() =>
              updateSetting('language', settings.language === 'English' ? 'हिन्दी (Demo)' : 'English')
            }
          >
            <Globe size={20} color="#0284C7" />
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: colors.textPrimary }]}>Language</Text>
              <Text style={[styles.sub, { color: colors.textSecondary }]}>{settings.language}</Text>
            </View>
            <ChevronRight size={19} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.row, { borderBottomWidth: 0 }]}
            onPress={() =>
              Alert.alert(
                `About ${DEMO_CONFIG.appName}`,
                `${DEMO_CONFIG.appName} v1.0.0\n\nA standalone UI-only mobile prototype with Dark & Light themes.\n\nNo real bank, UPI, or payment integrations exist in this app.`
              )
            }
          >
            <Info size={20} color={colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: colors.textPrimary }]}>About {DEMO_CONFIG.appName}</Text>
              <Text style={[styles.sub, { color: colors.textSecondary }]}>
                Version 1.0.0 • Standalone Demo Build
              </Text>
            </View>
            <ChevronRight size={19} color={colors.textMuted} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 8,
  },
  card: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  label: {
    fontSize: 14.5,
    fontWeight: '600',
  },
  sub: {
    fontSize: 12,
    marginTop: 2,
  },
});
