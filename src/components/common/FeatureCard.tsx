
import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS } from '../../theme/colors';

interface Props {
    title: string;
    description: string;
    icon: LucideIcon;
    onPress: () => void;
}

export default function FeatureCard({
    title,
    description,
    icon: Icon,
    onPress,
}: Props) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.card,
                pressed && styles.pressed,
            ]}
        >
            <View style={styles.iconContainer}>
                <Icon size={25} color={COLORS.primaryLight} />
            </View>

            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        minHeight: 148,
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.lg,
        padding: 16,
        justifyContent: 'space-between',
    },
    pressed: {
        opacity: 0.75,
        transform: [{ scale: 0.98 }],
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 15,
        backgroundColor: '#2A2040',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
    },
    description: {
        fontSize: 12,
        color: COLORS.textSecondary,
        lineHeight: 18,
    },
});
