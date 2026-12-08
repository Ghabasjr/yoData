import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const SECURITY_OPTIONS = [
  {
    id: 'login-passcode',
    label: 'Change Login Passcode',
    description: 'Update the 6-digit code you use to log in.',
    icon: { ios: 'key.fill', android: 'vpn_key', web: 'vpn_key' },
    onPress: () => router.push('/change-login-passcode'),
  },
  {
    id: 'transaction-pin',
    label: 'Change Transaction PIN',
    description: 'Update the 4-digit PIN used to authorize payments.',
    icon: { ios: 'lock.fill', android: 'lock', web: 'lock' },
    onPress: () => router.push({ pathname: '/set-pin', params: { mode: 'change' } }),
  },
];

export default function SecurityScreen() {
  const theme = useTheme();

  return (
    <View style={[styles.root, { backgroundColor: theme.screenSurface }]}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.contentWrapper}>
          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel="Back to Profile/Settings"
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
              <Image
                source={require('@/assets/images/Group 20.png')}
                style={styles.backIcon}
                contentFit="contain"
              />
            </Pressable>
            <ThemedText type="sectionTitle" themeColor="text">Security</ThemedText>
            <View style={styles.headerSpacer} />
          </View>

          <View
            style={[
              styles.optionsCard,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
            ]}>
            {SECURITY_OPTIONS.map((option, index) => (
              <View key={option.id}>
                <Pressable
                  onPress={option.onPress}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.optionRow, pressed && styles.pressed]}>
                  <View style={[styles.iconBadge, { backgroundColor: theme.primaryTint }]}>
                    <SymbolView name={option.icon as never} size={17} tintColor={theme.primary} />
                  </View>
                  <View style={styles.optionCopy}>
                    <ThemedText type="label" themeColor="text">{option.label}</ThemedText>
                    <ThemedText type="caption" themeColor="textSecondary">
                      {option.description}
                    </ThemedText>
                  </View>
                  <ThemedText type="linkPrimary">›</ThemedText>
                </Pressable>
                {index < SECURITY_OPTIONS.length - 1 ? (
                  <View style={[styles.divider, { backgroundColor: theme.divider }]} />
                ) : null}
              </View>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center' },
  contentWrapper: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { width: 36, height: 36 },
  headerSpacer: { width: 36 },
  optionsCard: {
    marginHorizontal: Spacing.three,
    marginTop: Spacing.two,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: Spacing.three,
  },
  optionRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.two,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionCopy: { flex: 1, gap: Spacing.half },
  divider: { height: 1, marginLeft: 48 },
  pressed: { opacity: 0.8 },
});
