import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NotificationSettingsScreen() {
  const theme = useTheme();
  const [pushEnabled, setPushEnabled] = useState(true);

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
            <ThemedText type="sectionTitle" themeColor="text">Notification Settings</ThemedText>
            <View style={styles.headerSpacer} />
          </View>

          <View
            style={[
              styles.settingCard,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
            ]}>
            <View style={styles.settingCopy}>
              <ThemedText type="label" themeColor="text">Push Notifications</ThemedText>
              <ThemedText type="caption" themeColor="textSecondary">
                Get updates about your account and transactions.
              </ThemedText>
            </View>
            <Switch
              value={pushEnabled}
              onValueChange={setPushEnabled}
              accessibilityLabel="Push notifications"
              trackColor={{ false: theme.divider, true: theme.primaryMuted }}
              thumbColor={pushEnabled ? theme.primary : theme.card}
            />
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
  settingCard: {
    marginHorizontal: Spacing.three,
    marginTop: Spacing.two,
    borderRadius: 16,
    borderWidth: 1,
    padding: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  settingCopy: { flex: 1, gap: Spacing.half },
  pressed: { opacity: 0.8 },
});
