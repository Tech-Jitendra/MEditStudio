import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';

import {
  getDeviceMedia,
  requestGalleryPermission,
} from '../services/device-gallery.service';

import type {
  MediaFilter,
  MediaItem,
} from '../types/media.types';

import { MAX_MEDIA_SELECTION } from '../types/media.types';

export function useDeviceGallery() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem[]>([]);
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);

  const [filter, setFilter] = useState<MediaFilter>('all');
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadGallery = useCallback(async (nextFilter: MediaFilter = filter) => {
    try {
      setLoading(true);
      setError(null);

      const granted = await requestGalleryPermission();
      setPermissionGranted(granted);

      if (!granted) {
        setItems([]);
        setError('Media library permission is required.');
        return;
      }

      const page = await getDeviceMedia(nextFilter, 0);

      setItems(page.items);
      setHasMore(page.hasMore);
      setFilter(nextFilter);
      setSelectedMedia([]);
      setActiveMedia(null);
    } catch (err) {
      console.error('Gallery loading failed:', err);
      setError('Unable to load device media.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  const loadMore = useCallback(async () => {
    if (loading || loadingMore || !hasMore || !permissionGranted) {
      return;
    }

    try {
      setLoadingMore(true);

      const page = await getDeviceMedia(filter, items.length);

      setItems(current => {
        const existing = new Set(current.map(item => item.id));
        return [
          ...current,
          ...page.items.filter(item => !existing.has(item.id)),
        ];
      });

      setHasMore(page.hasMore);
    } catch (err) {
      console.error('Gallery pagination failed:', err);
      Alert.alert('Gallery error', 'Unable to load more media.');
    } finally {
      setLoadingMore(false);
    }
  }, [filter, hasMore, items.length, loading, loadingMore, permissionGranted]);

  const toggleSelection = useCallback((item: MediaItem) => {
    setSelectedMedia(current => {
      const exists = current.some(media => media.id === item.id);

      if (exists) {
        return current.filter(media => media.id !== item.id);
      }

      if (current.length >= MAX_MEDIA_SELECTION) {
        Alert.alert(
          'Selection limit',
          `You can select up to ${MAX_MEDIA_SELECTION} items.`,
        );
        return current;
      }

      return [...current, item];
    });

    setActiveMedia(item);
  }, []);

  const removeMedia = useCallback((id: string) => {
    setSelectedMedia(current => {
      const updated = current.filter(item => item.id !== id);

      setActiveMedia(active =>
        active?.id === id ? updated[updated.length - 1] ?? null : active,
      );

      return updated;
    });
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedMedia([]);
    setActiveMedia(null);
  }, []);

  useEffect(() => {
    void loadGallery('all');
  }, []);

  return {
    items,
    selectedMedia,
    activeMedia,
    filter,
    loading,
    loadingMore,
    hasMore,
    permissionGranted,
    error,
    loadGallery,
    loadMore,
    toggleSelection,
    removeMedia,
    clearSelection,
    setActiveMedia,
  };
}
