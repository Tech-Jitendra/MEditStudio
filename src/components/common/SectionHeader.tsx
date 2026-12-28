
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../theme/colors';

interface Props {
    title: string;
    subtitle?: string;
}

export default function SectionHeader({ title, subtitle }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? (
                <Text style={styles.subtitle}>{subtitle}</Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 5,
    },
    title: {
        color: COLORS.text,
        fontSize: 19,
        fontWeight: '700',
    },
    subtitle: {
        color: COLORS.textSecondary,
        fontSize: 13,
    },
});
