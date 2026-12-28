import { useVideoPlayer, VideoView } from 'expo-video';
import { StyleSheet, View } from 'react-native';

import { COLORS } from '../../../theme/colors';

interface Props {
    uri: string;
}

export default function VideoPreview({ uri }: Props) {
    const player = useVideoPlayer(uri, (instance) => {
        instance.loop = false;
    });

    return (
        <View style={styles.container}>
            <VideoView
                player={player}
                style={styles.video}
                nativeControls
                contentFit="contain"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        minHeight: 260,
        backgroundColor: COLORS.black,
        borderRadius: 16,
        overflow: 'hidden',
    },
    video: {
        width: '100%',
        height: '100%',
    },
});