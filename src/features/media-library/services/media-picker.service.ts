import * as ImagePicker from 'expo-image-picker';
import type { MediaFilter, MediaItem } from '../types/media.types';

export async function pickMedia(
    filter: MediaFilter = 'all'
): Promise<MediaItem | null> {
    const mediaTypes: ImagePicker.MediaType[] =
        filter === 'images'
            ? ['images']
            : filter === 'videos'
                ? ['videos']
                : ['images', 'videos'];

    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes,
        allowsMultipleSelection: false,
        allowsEditing: false,
        quality: 1,
    });

    if (result.canceled || !result.assets?.length) {
        return null;
    }

    const asset = result.assets[0];

    return {
        id: asset.assetId ?? asset.uri,
        uri: asset.uri,
        type: asset.type === 'video' ? 'video' : 'image',
        fileName: asset.fileName ?? null,
        mimeType: asset.mimeType ?? null,
        width: asset.width,
        height: asset.height,
        duration: asset.duration ?? null,
        fileSize: asset.fileSize ?? null,
    };
}