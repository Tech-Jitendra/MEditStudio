
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  ArrowRight,
  FolderOpen,
  Image,
  Settings,
  Sparkles,
  Video,
} from 'lucide-react-native';

import FeatureCard from '../components/common/FeatureCard';
import SectionHeader from '../components/common/SectionHeader';

import {
  COLORS,
  RADIUS,
  SPACING,
} from '../theme/colors';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.logo}>
              <Sparkles size={22} color={COLORS.white} />
            </View>

            <View>
              <Text style={styles.brandName}>EditStudio</Text>
              <Text style={styles.brandSubtitle}>
                CREATIVE STUDIO
              </Text>
            </View>
          </View>

          <Pressable
            style={styles.settingsButton}
            onPress={() => router.push('/settings')}
          >
            <Settings size={21} color={COLORS.text} />
          </Pressable>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroBadge}>
            <Sparkles size={13} color={COLORS.primaryLight} />
            <Text style={styles.badgeText}>YOUR CREATIVE SPACE</Text>
          </View>

          <Text style={styles.heroTitle}>
            Create without{'\n'}
            <Text style={styles.highlight}>limits.</Text>
          </Text>

          <Text style={styles.heroDescription}>
            Professional photo and video editing,
            all in one place.
          </Text>
        </View>

        {/* Editing tools */}
        <SectionHeader
          title="Start creating"
          subtitle="Choose your editing workspace"
        />

        <View style={styles.featureRow}>
          <FeatureCard
            title="Photo Studio"
            description="Filters, color grading and professional adjustments."
            icon={Image}
            onPress={() => router.push('/photo')}
          />

          <FeatureCard
            title="Video Studio"
            description="Timeline editing, music, effects and transitions."
            icon={Video}
            onPress={() => router.push('/video')}
          />
        </View>

        {/* Projects */}
        <View style={styles.sectionHeader}>
          <SectionHeader
            title="Your projects"
            subtitle="Continue where you left off"
          />

          <Pressable
            onPress={() => router.push('/projects')}
            style={styles.viewAll}
          >
            <Text style={styles.viewAllText}>View all</Text>
            <ArrowRight size={15} color={COLORS.primaryLight} />
          </Pressable>
        </View>

        <Pressable
          onPress={() => router.push('/media-library')}
          style={{
            backgroundColor: COLORS.surface,
            padding: 18,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: COLORS.border,
            marginTop: 16,
          }}
        >
          <Text style={{ color: COLORS.text, fontSize: 16, fontWeight: '700' }}>
            Media Library
          </Text>

          <Text style={{ color: COLORS.textSecondary, marginTop: 5 }}>
            Import photos and videos from your device.
          </Text>
        </Pressable>

        <Pressable
          style={styles.emptyProjects}
          onPress={() => router.push('/projects')}
        >
          <View style={styles.folderIcon}>
            <FolderOpen size={28} color={COLORS.primaryLight} />
          </View>

          <Text style={styles.emptyTitle}>
            No projects yet
          </Text>

          <Text style={styles.emptyDescription}>
            Your saved editing projects will appear here.
          </Text>
        </Pressable>

        {/* Footer */}
        <Text style={styles.footer}>
          EDITSTUDIO • VERSION 1.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: SPACING.lg,
    paddingBottom: 40,
    gap: SPACING.xxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
  },
  brandSubtitle: {
    color: COLORS.textMuted,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 3,
  },
  settingsButton: {
    width: 42,
    height: 42,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  hero: {
    paddingVertical: 12,
    gap: 13,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    alignSelf: 'flex-start',
    backgroundColor: '#241C36',
    borderRadius: RADIUS.full,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  badgeText: {
    color: COLORS.primaryLight,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: 42,
    fontWeight: '900',
    lineHeight: 49,
  },
  highlight: {
    color: COLORS.primary,
  },
  heroDescription: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    maxWidth: 270,
  },
  featureRow: {
    flexDirection: 'row',
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  viewAllText: {
    color: COLORS.primaryLight,
    fontSize: 12,
    fontWeight: '600',
  },
  emptyProjects: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    padding: 27,
    gap: 10,
  },
  folderIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: '#29203D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  emptyDescription: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
  },
  footer: {
    color: COLORS.textMuted,
    fontSize: 9,
    textAlign: 'center',
    letterSpacing: 2,
  },
});
