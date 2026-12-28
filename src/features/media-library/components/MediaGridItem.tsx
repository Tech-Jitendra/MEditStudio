import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Check, Play } from 'lucide-react-native';

import type { MediaItem } from '../types/media.types';
import { COLORS } from '../../../theme/colors';

interface Props {
  item: MediaItem;
  selected: boolean;
  index: number;
  onPress: (item: MediaItem) => void;
  onRemove: (id: string) => void;
}

export default function MediaGridItem({
  item,
  selected,
  index,
  onPress,
  onRemove,
}: Props) {
  return (
    <Pressable
      onPress={() => onPress(item)}
      style={[styles.container, selected && styles.selected]}
    >
      <Image source={{ uri: item.uri }} style={styles.image} />

      {item.type === 'video' && (
        <View style={styles.videoBadge}>
          <Play size={12} color={COLORS.white} fill={COLORS.white} />
        </View>
      )}

      <View style={[styles.number, selected && styles.activeNumber]}>
        {selected ? (
          <Check size={13} color={COLORS.white} />
        ) : (
          <Text style={styles.numberText}>{index + 1}</Text>
        )}
      </View>

      {selected && (
        <Pressable
          onPress={() => onRemove(item.id)}
          style={styles.remove}
          hitSlop={8}
        >
          <Text style={styles.removeText}>×</Text>
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    aspectRatio: 1,
    margin: 3,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: {
    borderColor: COLORS.primary,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  videoBadge: {
    position: 'absolute',
    bottom: 7,
    left: 7,
    backgroundColor: '#00000099',
    padding: 5,
    borderRadius: 8,
  },
  number: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#00000099',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeNumber: {
    backgroundColor: COLORS.primary,
  },
  numberText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  remove: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#000000CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: {
    color: COLORS.white,
    fontSize: 19,
    lineHeight: 22,
  },
});
