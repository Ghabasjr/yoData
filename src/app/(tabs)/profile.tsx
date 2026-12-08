import { Image } from 'expo-image';
import { type Href, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from 'toastify-react-native';

import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type SettingsItem = {
  id: string;
  label: string;
  badgeColor: ThemeColor;
  icon: { ios: string; android: string; web: string };
  route?: string;
};

const SETTINGS_GROUPS: SettingsItem[][] = [
  [
    {
      id: 'account',
      label: 'Account',
      badgeColor: 'primary',
      icon: { ios: 'person.fill', android: 'person', web: 'person' },
    },
    {
      id: 'security',
      label: 'Security',
      badgeColor: 'success',
      icon: { ios: 'lock.shield.fill', android: 'security', web: 'security' },
      route: '/security',
    },
  ],
  [
    {
      id: 'notification',
      label: 'Notification',
      badgeColor: 'primary',
      icon: { ios: 'bell.fill', android: 'notifications', web: 'notifications' },
      route: '/notification-settings',
    },
    {
      id: 'sound',
      label: 'Sound & Haptic',
      badgeColor: 'success',
      icon: { ios: 'speaker.wave.2.fill', android: 'volume_up', web: 'volume_up' },
    },
  ],
  [
    {
      id: 'about',
      label: 'About Us',
      badgeColor: 'primary',
      icon: { ios: 'info.circle.fill', android: 'info', web: 'info' },
    },
    {
      id: 'help',
      label: 'Help',
      badgeColor: 'success',
      icon: { ios: 'questionmark.circle.fill', android: 'help', web: 'help' },
      route: '/reward-guide',
    },
  ],
  [
    {
      id: 'whatsapp',
      label: 'Whatsapp',
      badgeColor: 'primary',
      icon: { ios: 'message.fill', android: 'chat', web: 'chat' },
    },
    {
      id: 'telegram',
      label: 'Telegram',
      badgeColor: 'success',
      icon: { ios: 'paperplane.fill', android: 'send', web: 'send' },
    },
    {
      id: 'email',
      label: 'Email Support',
      badgeColor: 'primary',
      icon: { ios: 'envelope.fill', android: 'mail', web: 'mail' },
    },
  ],
];

export default function ProfileTabScreen() {
  const theme = useTheme();

  const handleItemPress = (item: SettingsItem) => {
    if (item.route) {
      router.push(item.route as Href);
      return;
    }
    Toast.info(`${item.label} settings coming soon`, 'top');
  };

  const handleSignOut = () => {
    Toast.success('Signed out successfully', 'top');
    router.replace('/login');
  };

  const handleDeleteAccount = () => {
    Toast.error('Account deletion requires verification via support', 'top');
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.screenSurface }]}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.contentWrapper}>
          <View style={styles.header}>
            <Pressable
              onPress={() => router.replace('/(tabs)')}
              accessibilityRole="button"
              accessibilityLabel="Back to Home"
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
              <Image
                source={require('@/assets/images/Group 20.png')}
                style={styles.backIcon}
                contentFit="contain"
              />
            </Pressable>
            <ThemedText type="sectionTitle" themeColor="text">
              Profile/Settings
            </ThemedText>
            <View style={styles.headerSpacer} />
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {/* User Header Banner */}
            <View style={[styles.profileBanner, { backgroundColor: theme.primary }]}>
              <View style={[styles.avatarCircle, { backgroundColor: theme.avatarGold }]}>
                <ThemedText type="sectionTitle" themeColor="text">
                  AS
                </ThemedText>
              </View>
              <View style={styles.profileCopy}>
                <ThemedText type="sectionTitle" themeColor="onPrimary">
                  Aliyu Shuaibu
                </ThemedText>
                <ThemedText type="caption" themeColor="onPrimaryMuted">
                  Joined November, 2026
                </ThemedText>
              </View>
            </View>

            {/* Grouped Settings Cards */}
            {SETTINGS_GROUPS.map((group, groupIndex) => (
              <View
                key={groupIndex}
                style={[
                  styles.groupCard,
                  { backgroundColor: theme.card, borderColor: theme.cardBorder },
                ]}>
                {group.map((item, itemIndex) => (
                  <View key={item.id}>
                    <Pressable
                      onPress={() => handleItemPress(item)}
                      style={({ pressed }) => [styles.menuRow, pressed && styles.pressed]}>
                      <View
                        style={[
                          styles.menuBadge,
                          { backgroundColor: theme[item.badgeColor] },
                        ]}>
                        <SymbolView
                          name={item.icon as never}
                          size={14}
                          tintColor={theme.onPrimary}
                        />
                      </View>
                      <ThemedText type="label" themeColor="text" style={styles.menuLabel}>
                        {item.label}
                      </ThemedText>
                      <SymbolView
                        name={{
                          ios: 'chevron.right',
                          android: 'chevron_right',
                          web: 'chevron_right',
                        }}
                        size={14}
                        tintColor={theme.primary}
                      />
                    </Pressable>
                    {itemIndex < group.length - 1 ? (
                      <View style={[styles.divider, { backgroundColor: theme.divider }]} />
                    ) : null}
                  </View>
                ))}
              </View>
            ))}

            {/* Sign Out & Delete Account */}
            <Pressable
              onPress={handleSignOut}
              style={({ pressed }) => [
                styles.signOutButton,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
                pressed && styles.pressed,
              ]}>
              <ThemedText type="button" themeColor="danger">
                Sign Out
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={handleDeleteAccount}
              style={({ pressed }) => [
                styles.deleteButton,
                {
                  backgroundColor: theme.dangerSurface,
                  borderColor: theme.danger,
                },
                pressed && styles.pressed,
              ]}>
              <ThemedText type="button" themeColor="danger">
                Delete Account
              </ThemedText>
            </Pressable>

            <ThemedText type="caption" themeColor="textSecondary" style={styles.footerNote}>
              {"Permanently deletes your YoData account and personal data. This can't be undone"}
            </ThemedText>
          </ScrollView>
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
  scrollContent: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.one,
    paddingBottom: Spacing.five,
    gap: Spacing.three,
  },
  profileBanner: {
    borderRadius: 18,
    padding: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCopy: {
    flex: 1,
    gap: 2,
  },
  groupCard: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: Spacing.three,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  menuBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
  },
  divider: {
    height: 1,
    marginLeft: 38,
  },
  signOutButton: {
    height: 52,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    height: 52,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerNote: {
    textAlign: 'center',
    paddingHorizontal: Spacing.four,
  },
  pressed: { opacity: 0.8 },
});
