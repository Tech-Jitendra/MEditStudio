
import { Stack, router } from 'expo-router';
import { FolderOpen } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme/colors';

export default function ProjectsScreen() {
    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: 'My Projects' }} />

            <FolderOpen size={48} color={COLORS.primary} />

            <Text style={styles.title}>Your projects</Text>
            <Text style={styles.description}>
                Your saved photo and video projects will appear here.
            </Text>

            <Text onPress={() => router.back()} style={styles.back}>
                Go back
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        gap: 14,
    },
    title: {
        color: COLORS.text,
        fontSize: 23,
        fontWeight: '800',
    },
    description: {
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
    },
    back: {
        color: COLORS.primaryLight,
        marginTop: 15,
        fontWeight: '700',
    },
});
