import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import { pickMedia } from '../services/media-picker.service';

import type {
  MediaFilter,
  MediaItem,
} from '../types/media.types';

import { MAX_MEDIA_SELECTION } from '../types/media.types';

export function useMediaPicker() {
  const [media, setMedia] = useState<MediaItem | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);

  const selectMedia = useCallback(
    async (filter: MediaFilter = 'all') => {
      try {
        setLoading(true);

        const selected = await pickMedia(filter);

        if (!selected?.length) {
          return;
        }

        setSelectedMedia((current) => {
          const existingIds = new Set(current.map((item) => item.id));

          const newItems = selected.filter(
            (item) => !existingIds.has(item.id)
          );

          const remainingSlots = MAX_MEDIA_SELECTION - current.length;

          if (newItems.length > remainingSlots) {
            Alert.alert(
              'Selection limit',
              `You can select up to ${MAX_MEDIA_SELECTION} items.`
            );
          }

          const updated = [
            ...current,
            ...newItems.slice(0, Math.max(0, remainingSlots)),
          ];

          return updated;
        });

        setMedia(selected[selected.length - 1]);
      } catch (error) {
        console.error('Media selection failed:', error);

        Alert.alert(
          'Unable to select media',
          'Something went wrong while opening your media picker.'
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const removeMedia = useCallback((id: string) => {
    setSelectedMedia((current) => {
      const updated = current.filter((item) => item.id !== id);

      setMedia((active) => {
        if (active?.id === id) {
          return updated[updated.length - 1] ?? null;
        }

        return active;
      });

      return updated;
    });
  }, []);

  const setActiveMedia = useCallback((item: MediaItem) => {
    setMedia(item);
  }, []);

  const clearMedia = useCallback(() => {
    setMedia(null);
    setSelectedMedia([]);
  }, []);

  return {
    media,
    selectedMedia,
    loading,
    selectMedia,
    removeMedia,
    setActiveMedia,
    clearMedia,
  };
}
