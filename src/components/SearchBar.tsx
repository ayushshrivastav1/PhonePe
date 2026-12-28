import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, ViewStyle } from 'react-native';
import { ArrowLeft, Search, X } from 'lucide-react-native';
import { useDemoState } from '../hooks/DemoStateContext';
import { Radii } from '../theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  showBack?: boolean;
  onBack?: () => void;
  rightSlot?: React.ReactNode;
  autoFocus?: boolean;
  style?: ViewStyle;
}

export const SearchBar: React.FC<SearchBarProps> = React.memo(
  ({ value, onChangeText, placeholder, showBack, onBack, rightSlot, autoFocus, style }) => {
    const { colors } = useDemoState();
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.bgInput, borderColor: colors.border },
          style,
        ]}
      >
        {showBack ? (
          <TouchableOpacity onPress={onBack} hitSlop={8} style={styles.leading}>
            <ArrowLeft size={20} color={colors.textPrimary} />
          </TouchableOpacity>
        ) : (
          <View style={styles.leading}>
            <Search size={20} color={colors.textSecondary} />
          </View>
        )}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { color: colors.textPrimary }]}
          autoFocus={autoFocus}
          returnKeyType="search"
          selectionColor={colors.primaryBright}
        />
        {value.length > 0 ? (
          <TouchableOpacity onPress={() => onChangeText('')} hitSlop={8} style={styles.clearBtn}>
            <X size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        ) : null}
        {rightSlot}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radii.pill,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
  },
  leading: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  clearBtn: {
    marginHorizontal: 6,
  },
});
