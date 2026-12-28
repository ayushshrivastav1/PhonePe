import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArrowRight, UserPlus } from 'lucide-react-native';
import { RootStackParamList } from '../constants/types';
import { INITIAL_CONTACTS } from '../data/mockData';
import { Colors, Radii, Spacing, Typography } from '../theme';
import { DemoBadge, ScreenHeader, SearchBar } from '../components';

type Props = NativeStackScreenProps<RootStackParamList, 'ToMobileNumber'>;

export const ToMobileNumberScreen: React.FC<Props> = ({ navigation }) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INITIAL_CONTACTS;
    return INITIAL_CONTACTS.filter(
      (c) => c.name.toLowerCase().includes(q) || c.phone.replace(/\s+/g, '').includes(q)
    );
  }, [query]);

  const digits = query.replace(/\D/g, '');
  const isPhoneEntered = digits.length === 10;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader
        title="To Mobile Number"
        onBack={() => navigation.goBack()}
        rightSlot={<DemoBadge label="DEMO" />}
      />

      <View style={styles.top}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Enter mobile number or name"
          style={styles.search}
        />

        {isPhoneEntered ? (
          <TouchableOpacity
            style={styles.payNewCard}
            onPress={() =>
              navigation.navigate('PayAmount', {
                recipient: `+91 ${digits}`,
                handle: `${digits}.demo@paydemo`,
                initials: 'DM',
              })
            }
          >
            <UserPlus size={20} color="#C4B5FD" />
            <View style={{ flex: 1 }}>
              <Text style={styles.payNewTitle}>Pay +91 {digits}</Text>
              <Text style={styles.payNewSub}>New demo number • Simulate payment</Text>
            </View>
            <ArrowRight size={18} color="#FFFFFF" />
          </TouchableOpacity>
        ) : null}

        <Text style={[Typography.sectionEyebrow, styles.eyebrow]}>Demo Contacts</Text>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() =>
              navigation.navigate('PayAmount', {
                recipient: item.name,
                bankingName: item.name.toUpperCase(),
                handle: item.handle,
                initials: item.initials,
                avatarColor: item.avatarColor,
                contactId: item.id,
              })
            }
          >
            <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
              <Text style={styles.avatarText}>{item.initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.phone}>{item.phone}</Text>
            </View>
            <Text style={styles.payTag}>Pay</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  top: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 4,
  },
  search: {
    marginBottom: 14,
  },
  payNewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.primaryTintBg,
    borderWidth: 1,
    borderColor: Colors.primaryTintBorder,
    borderRadius: Radii.md,
    padding: 14,
    marginBottom: 16,
  },
  payNewTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  payNewSub: {
    fontSize: 12,
    color: '#D8B4FE',
    marginTop: 2,
  },
  eyebrow: {
    marginBottom: 10,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  phone: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  payTag: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPurple,
  },
});
