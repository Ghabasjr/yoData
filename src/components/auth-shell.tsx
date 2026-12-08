import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type AuthShellProps = {
  children: ReactNode;
  compactHeader?: boolean;
};

export function AuthShell({ children, compactHeader = false }: AuthShellProps) {
  const theme = useTheme();

  return (
    <View style={[styles.root, { backgroundColor: theme.screenSurface }]}>
      <StatusBar style="light" />
      <View
        style={[
          styles.headerBackdrop,
          compactHeader ? styles.headerBackdropCompact : styles.headerBackdropTall,
          { backgroundColor: theme.primary },
        ]}
      />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <View style={styles.contentWrapper}>
              <View style={[styles.brandBlock, compactHeader && styles.brandBlockCompact]}>
                <Image
                  source={require('@/assets/images/Group 54.png')}
                  style={styles.logo}
                  contentFit="contain"
                  accessibilityLabel="YoData"
                />
                <ThemedText type="small" themeColor="onPrimary" style={styles.tagline}>
                  Buy.Earn.Save
                </ThemedText>
              </View>

              <View
                style={[
                  styles.card,
                  {
                    backgroundColor: theme.card,
                    shadowColor: theme.shadow,
                  },
                ]}>
                {children}
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

export function DashedDivider() {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.dashedDivider,
        { borderColor: theme.divider },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  headerBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  headerBackdropCompact: {
    height: '38%',
  },
  headerBackdropTall: {
    height: '44%',
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.four,
  },
  contentWrapper: {
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  brandBlock: {
    alignItems: 'center',
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
    gap: Spacing.one,
  },
  brandBlockCompact: {
    paddingTop: Spacing.four,
    paddingBottom: Spacing.four,
  },
  logo: {
    width: 155,
    height: 62,
  },
  tagline: {
    letterSpacing: 0.4,
  },
  card: {
    borderRadius: 24,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.four,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 4,
  },
  dashedDivider: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    marginVertical: Spacing.three,
  },
});

