import {
  AssetField,
  MediaType as LibraryMediaType,
  Query,
  requestPermissionsAsync,
} from 'expo-media-library';

import type {
  MediaFilter,
  MediaItem,
} from '../types/media.types';

const PAGE_SIZE = 60;

export interface MediaPage {
  items: MediaItem[];
  hasMore: boolean;
}

export async function requestGalleryPermission() {
  const permission = await requestPermissionsAsync(false, [
    'photo',
    'video',
  ]);

  return permission.granted;
}

export async function getDeviceMedia(
  filter: MediaFilter = 'all',
  offset = 0,
): Promise<MediaPage> {
  const permissionGranted = await requestGalleryPermission();

  if (!permissionGranted) {
    throw new Error('Media library permission was not granted.');
  }

  let query = new Query()
    .limit(PAGE_SIZE + 1)
    .offset(offset)
    .orderBy({
      key: AssetField.CREATION_TIME,
      ascending: false,
    });

  if (filter === 'images') {
    query = query.eq(
      AssetField.MEDIA_TYPE,
      LibraryMediaType.IMAGE,
    );
  }

  if (filter === 'videos') {
    query = query.eq(
      AssetField.MEDIA_TYPE,
      LibraryMediaType.VIDEO,
    );
  }

  const assets = await query.exe();

  const hasMore = assets.length > PAGE_SIZE;
  const pageAssets = assets.slice(0, PAGE_SIZE);

  const items = await Promise.all(
    pageAssets.map(async (asset): Promise<MediaItem> => {
      const info = await asset.getInfo();
      const mediaType = await asset.getMediaType();

      return {
        id: asset.id,
        uri: await asset.getUri(),
        type: mediaType === LibraryMediaType.VIDEO
          ? 'video'
          : 'image',
        fileName: info.filename ?? null,
        mimeType: null,
        width: info.width,
        height: info.height,
        duration: info.duration != null
          ? info.duration * 1000
          : null,
        fileSize: null,
      };
    }),
  );

  return {
    items,
    hasMore,
  };
}
