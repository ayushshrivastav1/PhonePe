import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../constants/types';
import { ALL_RECHARGE_BILL_CATEGORIES } from '../data/mockData';
import { Colors, Radii, Spacing, Typography } from '../theme';
import { DemoBadge, ScreenHeader, ServiceTile } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'RechargeBills'>;

export const RechargeBillsScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Recharge & Bill Payments"
        onBack={() => navigation.goBack()}
        rightSlot={<DemoBadge label="DEMO" />}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {ALL_RECHARGE_BILL_CATEGORIES.map((group) => (
          <View key={group.title} style={styles.card}>
            <Text style={[Typography.sectionTitle, styles.groupTitle]}>{group.title}</Text>
            <View style={styles.gridRow}>
              {group.items.map((item) => (
                <ServiceTile
                  key={item.id}
                  label={item.label}
                  iconName={item.iconName}
                  iconColor={item.iconColor}
                  onPress={() => navigation.navigate(item.route as never)}
                />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    padding: Spacing.lg,
    gap: 14,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#141418',
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
  },
  groupTitle: {
    marginBottom: 14,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 10,
  },
});
