import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import { pickMedia } from '../services/media-picker.service';
import type {
    MediaFilter,
    MediaItem,
} from '../types/media.types';

export function useMediaPicker() {
    const [media, setMedia] = useState<MediaItem | null>(null);
    const [loading, setLoading] = useState(false);

    const selectMedia = useCallback(
        async (filter: MediaFilter = 'all') => {
            try {
                setLoading(true);

                const selected = await pickMedia(filter);

                if (selected) {
                    setMedia(selected);
                }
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

    const clearMedia = useCallback(() => {
        setMedia(null);
    }, []);

    return {
        media,
        loading,
        selectMedia,
        clearMedia,
    };
}