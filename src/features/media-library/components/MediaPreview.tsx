import { View, Image, Text, StyleSheet } from 'react-native';

import type { MediaItem } from '../types/media.types';
import { COLORS } from '../../../theme/colors';
import VideoPreview from './VideoPreview';

interface Props {
  media: MediaItem | null;
}

export default function MediaPreview({ media }: Props) {
  if (!media) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No media selected</Text>
        <Text style={styles.emptyDescription}>
          Select a photo or video to preview it here.
        </Text>
      </View>
    );
  }

  if (media.type === 'video') {
    return <VideoPreview uri={media.uri} />;
  }

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: media.uri }}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  empty: {
    flex: 1,
    minHeight: 260,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },
  emptyDescription: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
  },
});
