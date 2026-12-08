import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  unread: boolean;
};

const NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    title: 'Wallet Funded',
    message:
      'You have successfully funded your YoData wallet! Buy airtime, data or pay for bills seamlessly',
    timestamp: 'Yesterday 9:29 PM',
    unread: true,
  },
  {
    id: '2',
    title: 'Wallet Funded',
    message:
      'You have successfully funded your YoData wallet! Buy airtime, data or pay for bills seamlessly',
    timestamp: 'Yesterday 9:29 PM',
    unread: false,
  },
  {
    id: '3',
    title: 'Wallet Funded',
    message:
      'You have successfully funded your YoData wallet! Buy airtime, data or pay for bills seamlessly',
    timestamp: 'Yesterday 9:29 PM',
    unread: false,
  },
  {
    id: '4',
    title: 'Wallet Funded',
    message:
      'You have successfully funded your YoData wallet! Buy airtime, data or pay for bills seamlessly',
    timestamp: 'Yesterday 9:29 PM',
    unread: false,
  },
  {
    id: '5',
    title: 'Wallet Funded',
    message:
      'You have successfully funded your YoData wallet! Buy airtime, data or pay for bills seamlessly',
    timestamp: 'Yesterday 9:29 PM',
    unread: false,
  },
];

export default function NotificationsScreen() {
  const theme = useTheme();

  return (
    <View style={[styles.root, { backgroundColor: theme.screenSurface }]}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.contentWrapper}>
          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
              <Image
                source={require('@/assets/images/Group 20.png')}
                style={styles.backIcon}
                contentFit="contain"
              />
            </Pressable>
            <ThemedText type="sectionTitle" themeColor="text">
              Notification
            </ThemedText>
            <View style={styles.headerSpacer} />
          </View>

          <FlatList
            data={NOTIFICATIONS}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.card,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.cardBorder,
                  },
                ]}>
                <View style={styles.cardTop}>
                  {item.unread ? (
                    <View
                      style={[
                        styles.unreadOuter,
                        { backgroundColor: theme.primaryTint },
                      ]}>
                      <View
                        style={[styles.unreadInner, { backgroundColor: theme.primary }]}
                      />
                    </View>
                  ) : (
                    <Image
                      source={require('@/assets/images/Group 34.png')}
                      style={styles.readIcon}
                      contentFit="contain"
                    />
                  )}
                  <View style={styles.textColumn}>
                    <ThemedText type="sectionTitle" themeColor="text">
                      {item.title}
                    </ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {item.message}
                    </ThemedText>
                  </View>
                </View>

                <View style={[styles.divider, { backgroundColor: theme.divider }]} />

                <View style={styles.cardFooter}>
                  <ThemedText type="caption" themeColor="textSecondary">
                    {item.timestamp}
                  </ThemedText>
                  <Pressable onPress={() => router.back()} hitSlop={6}>
                    <ThemedText type="caption" themeColor="textSecondary">
                      See balance
                    </ThemedText>
                  </Pressable>
                </View>
              </View>
            )}
          />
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
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 2,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 36,
    height: 36,
  },
  headerSpacer: {
    width: 40,
  },
  listContent: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.four,
    gap: Spacing.three,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: Spacing.three,
    gap: Spacing.two + 2,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two + 2,
  },
  unreadOuter: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  unreadInner: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  readIcon: {
    width: 28,
    height: 28,
    marginTop: 2,
  },
  textColumn: {
    flex: 1,
    gap: Spacing.one,
  },
  divider: {
    height: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
});

