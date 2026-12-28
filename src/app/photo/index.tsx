
import { Stack, router } from 'expo-router';
import { ArrowLeft, Image } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../theme/colors';

export default function PhotoStudioScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Photo Studio' }} />

      <Image size={48} color={COLORS.primary} />

      <Text style={styles.title}>Photo Studio</Text>
      <Text style={styles.description}>
        Your professional photo editing workspace.
      </Text>

      <Text style={styles.comingSoon}>
        PHOTO EDITOR ENGINE – M3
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
