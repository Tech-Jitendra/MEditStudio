import { FlatList, StyleSheet, Text, View } from 'react-native';

import type { MediaFilter, MediaItem } from '../types/media.types';
import MediaGridItem from './MediaGridItem';
import { COLORS } from '../../../theme/colors';

interface Props {
  items: MediaItem[];
  selectedMedia: MediaItem[];
  filter: MediaFilter;
  onSelect: (item: MediaItem) => void;
  onRemove: (id: string) => void;
}

export default function MediaGrid({
  items,
  selectedMedia,
  filter,
  onSelect,
  onRemove,
}: Props) {
  const filteredItems = items.filter((item) => {
    if (filter === 'images') return item.type === 'image';
    if (filter === 'videos') return item.type === 'video';
    return true;
  });

  if (!filteredItems.length) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No media found</Text>
        <Text style={styles.emptyText}>
          Select photos or videos to get started.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={filteredItems}
      numColumns={3}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <MediaGridItem
          item={item}
          index={index}
          selected={selectedMedia.some(
            (selected) => selected.id === item.id
          )}
          onPress={onSelect}
          onRemove={onRemove}
        />
      )}
      contentContainerStyle={styles.grid}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  grid: {
    padding: 5,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
});
