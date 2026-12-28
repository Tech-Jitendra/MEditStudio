
import { Stack, router } from 'expo-router';
import { ArrowLeft, Video } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../theme/colors';

export default function VideoStudioScreen() {
    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: 'Video Studio' }} />

            <Video size={48} color={COLORS.primary} />

            <Text style={styles.title}>Video Studio</Text>
            <Text style={styles.description}>
                Your professional video editing workspace.
            </Text>

            <Text style={styles.comingSoon}>
                VIDEO EDITOR ENGINE – M5
            </Text>

            <Pressable onPress={() => router.back()} style={styles.back}>
                <ArrowLeft size={17} color={COLORS.white} />
                <Text style={styles.backText}>Back to home</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        gap: 15,
    },
    title: {
        color: COLORS.text,
        fontSize: 25,
        fontWeight: '800',
    },
    description: {
        color: COLORS.textSecondary,
        textAlign: 'center',
    },
    comingSoon: {
        color: COLORS.primaryLight,
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1,
        marginTop: 15,
    },
    back: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primaryDark,
        padding: 13,
        borderRadius: 12,
        gap: 8,
        marginTop: 10,
    },
    backText: {
        color: COLORS.white,
        fontWeight: '700',
    },
});
