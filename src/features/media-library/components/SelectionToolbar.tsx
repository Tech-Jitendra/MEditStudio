import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '../../../theme/colors';

interface Props {
  selectedCount: number;
  loading?: boolean;
  onClear: () => void;
  onImport: () => void;
}

export default function SelectionToolbar({
  selectedCount,
  loading = false,
  onClear,
  onImport,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.count}>
          {selectedCount} selected
        </Text>
        <Text style={styles.subtitle}>
          Select up to 20 photos or videos
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onClear}
          disabled={selectedCount === 0 || loading}
          style={styles.clearButton}
        >
          <Text style={styles.clearText}>Clear</Text>
        </Pressable>

        <Pressable
          onPress={onImport}
          disabled={selectedCount === 0 || loading}
          style={[
            styles.importButton,
            selectedCount === 0 && styles.disabled,
          ]}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.importText}>
              Import ({selectedCount})
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  info: {
    flex: 1,
  },
  count: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  clearText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  importButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    minWidth: 110,
    alignItems: 'center',
  },
  importText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.4,
  },
});
