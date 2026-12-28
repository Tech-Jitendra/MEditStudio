import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Stack } from 'expo-router';
import {
    FolderOpen,
    Image as ImageIcon,
    Video,
    X,
} from 'lucide-react-native';

import MediaPreview from '../features/media-library/components/MediaPreview';
import { useMediaPicker } from '../features/media-library/hooks/useMediaPicker';

import type { MediaFilter } from '../features/media-library/types/media.types';

import { COLORS } from '../theme/colors';

export default function MediaLibraryScreen() {
    const {
        media,
        loading,
        selectMedia,
        clearMedia,
    } = useMediaPicker();

    const formatDuration = (duration: number | null) => {
        if (duration === null) return 'Unknown duration';

        const totalSeconds = Math.floor(duration / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        return `${minutes}:${String(seconds).padStart(2, '0')}`;
    };

    const formatFileSize = (bytes: number | null) => {
        if (bytes === null) return 'Unknown size';

        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    const handleSelect = (filter: MediaFilter) => {
        void selectMedia(filter);
    };

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{
                    title: 'Media Library',
                    headerStyle: { backgroundColor: COLORS.background },
                    headerTintColor: COLORS.text,
                }}
            />

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>Your Media</Text>
                        <Text style={styles.subtitle}>
                            Select media to start creating.
                        </Text>
                    </View>

                    <FolderOpen size={28} color={COLORS.primary} />
                </View>

                <View style={styles.filters}>
                    <Pressable
                        style={styles.filterButton}
                        disabled={loading}
                        onPress={() => handleSelect('all')}
                    >
                        <FolderOpen size={17} color={COLORS.white} />
                        <Text style={styles.buttonText}>All Media</Text>
                    </Pressable>

                    <Pressable
                        style={styles.filterButton}
                        disabled={loading}
                        onPress={() => handleSelect('images')}
                    >
                        <ImageIcon size={17} color={COLORS.white} />
                        <Text style={styles.buttonText}>Photos</Text>
                    </Pressable>

                    <Pressable
                        style={styles.filterButton}
                        disabled={loading}
                        onPress={() => handleSelect('videos')}
                    >
                        <Video size={17} color={COLORS.white} />
                        <Text style={styles.buttonText}>Videos</Text>
                    </Pressable>
                </View>

                <View style={styles.previewHeader}>
                    <Text style={styles.sectionTitle}>Preview</Text>

                    {media && (
                        <Pressable onPress={clearMedia}>
                            <X size={20} color={COLORS.textSecondary} />
                        </Pressable>
                    )}
                </View>

                <View style={styles.preview}>
                    {loading ? (
                        <View style={styles.loading}>
                            <ActivityIndicator
                                size="large"
                                color={COLORS.primary}
                            />
                            <Text style={styles.subtitle}>
                                Opening media picker...
                            </Text>
                        </View>
                    ) : (
                        <MediaPreview media={media} />
                    )}
                </View>

                {media && (
                    <View style={styles.metadata}>
                        <Text style={styles.sectionTitle}>
                            Media Information
                        </Text>

                        <InfoRow
                            label="Type"
                            value={media.type.toUpperCase()}
                        />

                        <InfoRow
                            label="File name"
                            value={media.fileName ?? 'Unknown'}
                        />

                        <InfoRow
                            label="Resolution"
                            value={`${media.width} × ${media.height}`}
                        />

                        <InfoRow
                            label="File size"
                            value={formatFileSize(media.fileSize)}
                        />

                        {media.type === 'video' && (
                            <InfoRow
                                label="Duration"
                                value={formatDuration(media.duration)}
                            />
                        )}
                    </View>
                )}

                <Text style={styles.footer}>
                    EditStudio · Media Library
                </Text>
            </ScrollView>
        </View>
    );
}

function InfoRow({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{label}</Text>
            <Text style={styles.infoValue} numberOfLines={1}>
                {value}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 25,
        fontWeight: '800',
        color: COLORS.text,
    },
    subtitle: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginTop: 5,
    },
    filters: {
        flexDirection: 'row',
        gap: 9,
        marginBottom: 26,
    },
    filterButton: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: COLORS.primaryDark,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        borderRadius: 12,
        gap: 6,
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: '700',
    },
    previewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        color: COLORS.text,
        fontSize: 17,
        fontWeight: '700',
    },
    preview: {
        height: 340,
    },
    loading: {
        flex: 1,
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
    },
    metadata: {
        backgroundColor: COLORS.surface,
        padding: 16,
        marginTop: 22,
        borderRadius: 16,
        gap: 16,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 15,
    },
    infoLabel: {
        color: COLORS.textSecondary,
        fontSize: 13,
    },
    infoValue: {
        color: COLORS.text,
        fontSize: 13,
        fontWeight: '600',
        flexShrink: 1,
    },
    footer: {
        color: COLORS.textMuted,
        textAlign: 'center',
        marginTop: 30,
        fontSize: 11,
    },
});