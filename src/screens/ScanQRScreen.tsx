import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Flashlight, Image as ImageIcon, QrCode, ShieldCheck } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { Colors, Radii, Spacing } from '../theme';
import { DemoBadge, ScreenHeader } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'ScanQR'>;

export const ScanQRScreen: React.FC<Props> = ({ navigation }) => {
  const [torchOn, setTorchOn] = useState(false);

  const simulateQrScan = (merchant: string, handle: string, initials: string) => {
    navigation.navigate('PayAmount', {
      recipient: merchant,
      bankingName: merchant.toUpperCase(),
      handle,
      initials,
      avatarColor: '#7C3AED',
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Scan any QR"
        subtitle="PayDemo • Instant Scan • Demo Mode"
        onBack={() => navigation.goBack()}
        onHelpPress={() => navigation.navigate('Settings')}
      />

      <View style={styles.cameraSurface}>
        {/* Simulated QR viewfinder brackets matching Screenshot_20261223-204242.png */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={[styles.frameBox, torchOn && styles.frameBoxLit]}
          onPress={() => simulateQrScan('Metro Enterprises', 'metro.demo@paydemo', 'ME')}
        >
          <View style={[styles.corner, styles.tl]} />
          <View style={[styles.corner, styles.tr]} />
          <View style={[styles.corner, styles.bl]} />
          <View style={[styles.corner, styles.br]} />

          <QrCode size={62} color="rgba(168, 85, 247, 0.35)" strokeWidth={1.3} />
          <Text style={styles.hintText}>Tap frame to simulate a demo QR scan</Text>
          <DemoBadge label="SIMULATED VIEWFINDER" style={styles.hintBadge} />
        </TouchableOpacity>

        {/* Action buttons below frame */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionItem}
            activeOpacity={0.8}
            onPress={() => simulateQrScan('RoastBean Cafe (Demo)', 'roastbean.demo@paydemo', 'RB')}
          >
            <View style={styles.actionCircle}>
              <ImageIcon size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.actionLabel}>Upload QR</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            activeOpacity={0.8}
            onPress={() => setTorchOn((v) => !v)}
          >
            <View style={[styles.actionCircle, torchOn && styles.actionCircleActive]}>
              <Flashlight size={22} color={torchOn ? '#111827' : '#FFFFFF'} />
            </View>
            <Text style={styles.actionLabel}>{torchOn ? 'Torch On' : 'Torch'}</Text>
          </TouchableOpacity>
        </View>

        {/* Quick demo merchant pills for testing */}
        <View style={styles.demoRow}>
          <TouchableOpacity
            style={styles.demoChip}
            onPress={() => simulateQrScan('Metro Enterprises', 'metro.demo@paydemo', 'ME')}
          >
            <Text style={styles.demoChipText}>Scan: Metro Store</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.demoChip}
            onPress={() => simulateQrScan('FreshBasket Mart', 'freshbasket.demo@paydemo', 'FB')}
          >
            <Text style={styles.demoChipText}>Scan: FreshBasket</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <ShieldCheck size={16} color={Colors.textMuted} />
        <Text style={styles.footerText}>DEMO QR SCANNER  |  NO REAL CAMERA REQUIRED</Text>
      </View>
    </SafeAreaView>
  );
};

const CORNER_SIZE = 38;
const CORNER_THICKNESS = 4;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121215',
  },
  cameraSurface: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  frameBox: {
    width: 248,
    height: 248,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.035)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  frameBoxLit: {
    backgroundColor: 'rgba(254, 249, 195, 0.08)',
  },
  corner: {
    position: 'absolute',
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderColor: '#9B30FF',
  },
  tl: {
    top: 8,
    left: 8,
    borderTopWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
    borderTopLeftRadius: 14,
  },
  tr: {
    top: 8,
    right: 8,
    borderTopWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
    borderTopRightRadius: 14,
  },
  bl: {
    bottom: 8,
    left: 8,
    borderBottomWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
    borderBottomLeftRadius: 14,
  },
  br: {
    bottom: 8,
    right: 8,
    borderBottomWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
    borderBottomRightRadius: 14,
  },
  hintText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 14,
    paddingHorizontal: 22,
  },
  hintBadge: {
    marginTop: 10,
    alignSelf: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 44,
    marginTop: 34,
  },
  actionItem: {
    alignItems: 'center',
    gap: 8,
  },
  actionCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCircleActive: {
    backgroundColor: '#FDE047',
  },
  actionLabel: {
    fontSize: 12.5,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  demoRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 34,
  },
  demoChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.primaryTintBg,
    borderWidth: 1,
    borderColor: Colors.primaryTintBorder,
  },
  demoChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D8B4FE',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 0.8,
  },
});
