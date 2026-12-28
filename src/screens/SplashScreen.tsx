import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ShieldCheck, Zap } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { DEMO_CONFIG } from '../constants/demoConfig';
import { Colors } from '../theme';
import { DemoBadge } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, 950);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.center}>
        <View style={styles.emblem}>
          <Zap size={40} color={Colors.primaryDeep} fill={Colors.primaryDeep} />
        </View>
        <Text style={styles.wordmark}>{DEMO_CONFIG.appName}</Text>
        <Text style={styles.tagline}>{DEMO_CONFIG.tagline}</Text>
        <DemoBadge label="UI CLONE • DEMO MODE" style={styles.badge} />
      </View>

      <View style={styles.footer}>
        <ShieldCheck size={16} color={Colors.success} />
        <Text style={styles.footerText}>No real payments • Synthetic demo data only</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgPure,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 56,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emblem: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  wordmark: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  badge: {
    marginTop: 14,
    alignSelf: 'center',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 11.5,
    color: Colors.textMuted,
  },
});
