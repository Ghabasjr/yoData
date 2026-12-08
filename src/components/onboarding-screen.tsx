import { Image, type ImageSource } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type OnboardingScreenProps = {
  title: string;
  subtitle: string;
  image: ImageSource;
  imagePosition?: 'bottom left' | 'bottom center' | 'bottom right';
  imageFullBleed?: boolean;
  currentStep: number;
  totalSteps?: number;
  primaryButtonLabel?: string;
  skipLabel?: string;
  showBackdrop?: boolean;
  showBurst?: boolean;
  onNext?: () => void;
  onSkip?: () => void;
};

export function OnboardingScreen({
  title,
  subtitle,
  image,
  imagePosition = 'bottom left',
  imageFullBleed = false,
  currentStep,
  totalSteps = 3,
  primaryButtonLabel = 'Next',
  skipLabel,
  showBackdrop = false,
  showBurst = false,
  onNext,
  onSkip,
}: OnboardingScreenProps) {
  const theme = useTheme();

  return (
    <View style={[styles.root, { backgroundColor: theme.primary }]}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.contentWrapper}>
          {/* Top Header: Brand Logo & Step Indicator */}
          <View style={styles.header}>
            <Image
              source={require('@/assets/images/Group 54.png')}
              style={styles.logo}
              contentFit="contain"
              accessibilityLabel="YoData"
            />
            <View style={styles.pagination} accessibilityRole="progressbar">
              {Array.from({ length: totalSteps }).map((_, index) => {
                const isActive = index === currentStep;
                return (
                  <View
                    key={index}
                    style={[
                      styles.dot,
                      {
                        backgroundColor: isActive ? theme.dotActive : theme.dotInactive,
                      },
                    ]}
                  />
                );
              })}
            </View>
          </View>

          {/* Hero Artwork */}
          <View style={styles.heroContainer}>
            {showBackdrop ? (
              <View
                style={[
                  styles.backdropOval,
                  { backgroundColor: theme.primarySurface },
                ]}
              />
            ) : null}

            {showBurst ? (
              <View style={styles.burstContainer} pointerEvents="none">
                <View
                  style={[
                    styles.burstLine,
                    styles.burstLineTop,
                    { backgroundColor: theme.onPrimary },
                  ]}
                />
                <View
                  style={[
                    styles.burstLine,
                    styles.burstLineMiddle,
                    { backgroundColor: theme.onPrimary },
                  ]}
                />
                <View
                  style={[
                    styles.burstLine,
                    styles.burstLineBottom,
                    { backgroundColor: theme.onPrimary },
                  ]}
                />
              </View>
            ) : null}

            <Image
              source={image}
              style={imageFullBleed ? styles.heroImageFullBleed : styles.heroImage}
              contentFit="contain"
              contentPosition={imagePosition}
            />

            <LinearGradient
              colors={['transparent', theme.primary]}
              locations={[0.45, 1]}
              style={styles.heroFade}
              pointerEvents="none"
            />
          </View>

          {/* Bottom Copy & Actions */}
          <View style={styles.footer}>
            <View style={styles.copyContainer}>
              <ThemedText type="hero" themeColor="onPrimary" style={styles.title}>
                {title}
              </ThemedText>
              <ThemedText type="body" themeColor="onPrimaryMuted" style={styles.subtitle}>
                {subtitle}
              </ThemedText>
            </View>

            <View style={styles.actionsContainer}>
              <Pressable
                onPress={onNext}
                accessibilityRole="button"
                accessibilityLabel={primaryButtonLabel}
                style={({ pressed }) => [
                  styles.primaryButton,
                  { backgroundColor: theme.onPrimary },
                  pressed && styles.primaryButtonPressed,
                ]}>
                <ThemedText type="button" themeColor="primary">
                  {primaryButtonLabel}
                </ThemedText>
              </Pressable>

              {skipLabel ? (
                <Pressable
                  onPress={onSkip}
                  accessibilityRole="button"
                  accessibilityLabel={skipLabel}
                  style={({ pressed }) => [
                    styles.skipButton,
                    pressed && styles.skipButtonPressed,
                  ]}>
                  <ThemedText type="link" themeColor="onPrimary">
                    {skipLabel}
                  </ThemedText>
                </Pressable>
              ) : null}
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
  },
  contentWrapper: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    zIndex: 2,
  },
  logo: {
    width: 130,
    height: 52,
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  heroContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
    overflow: 'hidden',
  },
  backdropOval: {
    position: 'absolute',
    width: '108%',
    aspectRatio: 1.08,
    borderRadius: 999,
    bottom: -48,
    transform: [{ rotate: '-18deg' }],
  },
  burstContainer: {
    position: 'absolute',
    right: '10%',
    top: '26%',
    width: 56,
    height: 64,
    zIndex: 3,
  },
  burstLine: {
    position: 'absolute',
    height: 7,
    borderRadius: 4,
  },
  burstLineTop: {
    width: 26,
    top: 4,
    left: 2,
    transform: [{ rotate: '-52deg' }],
  },
  burstLineMiddle: {
    width: 36,
    top: 22,
    left: 12,
    transform: [{ rotate: '-22deg' }],
  },
  burstLineBottom: {
    width: 28,
    top: 44,
    left: 14,
    transform: [{ rotate: '6deg' }],
  },
  heroImage: {
    width: '100%',
    height: '96%',
    zIndex: 2,
  },
  heroImageFullBleed: {
    width: '100%',
    aspectRatio: 412 / 529,
    zIndex: 2,
    transform: [{ translateY: 60 }],
  },
  heroFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 110,
    zIndex: 3,
  },
  footer: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
    gap: Spacing.four,
    zIndex: 4,
  },
  copyContainer: {
    gap: Spacing.two,
  },
  title: {
    textAlign: 'left',
  },
  subtitle: {
    textAlign: 'left',
  },
  actionsContainer: {
    gap: Spacing.three,
    alignItems: 'center',
  },
  primaryButton: {
    width: '100%',
    height: 56,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  skipButton: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.four,
  },
  skipButtonPressed: {
    opacity: 0.7,
  },
});
