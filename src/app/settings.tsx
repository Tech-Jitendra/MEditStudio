
import { Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme/colors';

export default function SettingsScreen() {
    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: 'Settings' }} />

            <Text style={styles.title}>Settings</Text>

            <View style={styles.item}>
                <Text style={styles.label}>Appearance</Text>
                <Text style={styles.value}>Dark mode</Text>
            </View>

            <View style={styles.item}>
                <Text style={styles.label}>Application</Text>
                <Text style={styles.value}>EditStudio 1.0.0</Text>
            </View>

            <View style={styles.item}>
                <Text style={styles.label}>Editing mode</Text>
                <Text style={styles.value}>Offline-first</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: 22,
        gap: 20,
    },
    title: {
        color: COLORS.text,
        fontSize: 26,
        fontWeight: '800',
    },
    item: {
        backgroundColor: COLORS.surface,
        borderColor: COLORS.border,
        borderWidth: 1,
        borderRadius: 14,
        padding: 17,
        gap: 7,
    },
    label: {
        color: COLORS.text,
        fontSize: 15,
        fontWeight: '700',
    },
    value: {
        color: COLORS.textSecondary,
        fontSize: 13,
    },
});
