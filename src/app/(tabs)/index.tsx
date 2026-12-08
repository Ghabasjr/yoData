import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AddMoneyModal } from '@/components/add-money-modal';
import { ServiceIcon } from '@/components/bills/service-icon';
import { ThemedText } from '@/components/themed-text';
import { QUICK_SERVICES } from '@/constants/services';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { maskBalance, useBalanceVisibility } from '@/contexts/balance-visibility-context';
import { useTheme } from '@/hooks/use-theme';

const RECENT_ACTIVITIES = [
  { id: '1', title: 'Data Purchase', subtitle: '1GB \u2022 Today, 9:20 AM', amount: '\u20A61,000' },
  { id: '2', title: 'Data Purchase', subtitle: '1GB \u2022 Today, 9:20 AM', amount: '\u20A61,000' },
];

export default function DashboardScreen() {
  const theme = useTheme();
  const { isBalanceVisible, toggleBalanceVisibility } = useBalanceVisibility();
  const [addMoneyVisible, setAddMoneyVisible] = useState(false);

  const handleInvite = async () => {
    try {
      await Share.share({
        message: 'Join me on YoData to buy airtime, data, pay bills and earn \u20A62 referral rewards!',
      });
    } catch {
      // Ignore share cancellation.
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.screenSurface }]}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.contentWrapper}>
            {/* Greeting Header */}
            <View style={styles.headerRow}>
              <View style={styles.greetingBlock}>
                <ThemedText type="cardTitle" themeColor="text">
                  Good Morning, Khalid
                </ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  Buy, save and earn more with YoData
                </ThemedText>
              </View>

              <Pressable
                onPress={() => router.push('/notifications')}
                accessibilityRole="button"
                accessibilityLabel="Notifications"
                style={({ pressed }) => [styles.bellButton, pressed && styles.pressed]}>
                <Image
                  source={require('@/assets/images/notification-02.png')}
                  style={styles.bellIcon}
                  contentFit="contain"
                />
              </Pressable>
            </View>

            {/* Wallet Balance Card */}
            <View style={[styles.walletCard, { backgroundColor: theme.primary }]}>
              <Image
                source={require('@/assets/images/Group 12.png')}
                style={styles.walletIcon}
                contentFit="contain"
              />
              <View style={styles.walletBalanceBlock}>
                <ThemedText type="small" themeColor="onPrimaryMuted">
                  Wallet Balance
                </ThemedText>
                <View style={styles.balanceValueRow}>
                  <ThemedText type="amountHero" themeColor="onPrimary">
                    {maskBalance('\u20A63,000', isBalanceVisible)}
                  </ThemedText>
                  <Pressable
                    onPress={toggleBalanceVisibility}
                    accessibilityRole="button"
                    accessibilityLabel={isBalanceVisible ? 'Hide balances' : 'Show balances'}
                    hitSlop={8}
                    style={({ pressed }) => [styles.balanceVisibilityButton, pressed && styles.pressed]}>
                    <SymbolView
                      name={{
                        ios: isBalanceVisible ? 'eye' : 'eye.slash',
                        android: isBalanceVisible ? 'visibility' : 'visibility_off',
                        web: isBalanceVisible ? 'visibility' : 'visibility_off',
                      }}
                      size={20}
                      tintColor={theme.onPrimary}
                    />
                  </Pressable>
                </View>
              </View>
              <Pressable
                onPress={() => setAddMoneyVisible(true)}
                accessibilityRole="button"
                accessibilityLabel="Add Money"
                style={({ pressed }) => [
                  styles.addMoneyButton,
                  { backgroundColor: theme.onPrimary },
                  pressed && styles.pressed,
                ]}>
                <ThemedText type="smallBold" themeColor="primary">
                  + Add Money
                </ThemedText>
              </Pressable>
            </View>

            {/* Quick Services */}
            <View style={styles.servicesSection}>
              <View style={styles.servicesHeader}>
                <ThemedText type="sectionTitle" themeColor="text">
                  Services
                </ThemedText>
                <Pressable
                  onPress={() => router.push('/(tabs)/services')}
                  accessibilityRole="button"
                  style={styles.seeAllRow}
                  hitSlop={6}>
                  <ThemedText type="linkPrimary">See All</ThemedText>
                  <SymbolView
                    name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
                    size={13}
                    tintColor={theme.primary}
                  />
                </Pressable>
              </View>
              <View
                style={[
                  styles.servicesCard,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.cardBorder,
                  },
                ]}>
                {QUICK_SERVICES.slice(0, 4).map((service) => (
                  <Pressable
                    key={service.id}
                    onPress={() => router.push(service.route)}
                    style={({ pressed }) => [styles.serviceItem, pressed && styles.pressed]}>
                    <View style={[styles.serviceIconBox, { backgroundColor: theme.primaryTint }]}>
                      <ServiceIcon kind={service.kind} size={24} />
                    </View>
                    <ThemedText type="small" themeColor="text" numberOfLines={1}>
                      {service.shortLabel}
                    </ThemedText>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Your Reward Banner */}
            <View
              style={[
                styles.rewardCard,
                {
                  backgroundColor: theme.primarySoftCard,
                  borderColor: theme.cardBorder,
                },
              ]}>
              <View style={[styles.rewardIconBox, { backgroundColor: theme.primaryTint }]}>
                <Image
                  source={require('@/assets/images/gift2.png')}
                  style={styles.rewardGiftIcon}
                  contentFit="contain"
                />
              </View>
              <View style={styles.rewardBalanceBlock}>
                <ThemedText type="small" themeColor="text">
                  Your Reward
                </ThemedText>
                <ThemedText type="amountMedium" themeColor="text">
                  {maskBalance('\u20A64,500', isBalanceVisible)}
                </ThemedText>
              </View>
              <Pressable
                onPress={() => router.push('/(tabs)/reward')}
                style={({ pressed }) => [
                  styles.outlinePillButton,
                  { borderColor: theme.primary },
                  pressed && styles.pressed,
                ]}>
                <ThemedText type="smallBold" themeColor="primary">
                  View Rewards
                </ThemedText>
                <SymbolView
                  name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
                  size={13}
                  tintColor={theme.primary}
                />
              </Pressable>
            </View>

            {/* Invite Friends Banner */}
            <View
              style={[
                styles.inviteCard,
                {
                  backgroundColor: theme.primarySoftCard,
                  borderColor: theme.cardBorder,
                },
              ]}>
              <View style={styles.inviteCopy}>
                <ThemedText type="sectionTitle" themeColor="text">
                  {'Invite Friends,\nEarn \u20A62 per purchase!'}
                </ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  Share your link and start earning.
                </ThemedText>
                <Pressable
                  onPress={handleInvite}
                  style={({ pressed }) => [
                    styles.inviteButton,
                    { backgroundColor: theme.primary },
                    pressed && styles.pressed,
                  ]}>
                  <ThemedText type="smallBold" themeColor="onPrimary">
                    Invite Now
                  </ThemedText>
                </Pressable>
              </View>
              <View style={[styles.inviteArtBubble, { backgroundColor: theme.primaryTint }]}>
                <Image
                  source={require('@/assets/images/invitee.png')}
                  style={styles.inviteArtImage}
                  contentFit="fill"
                  contentPosition="center"
                />
              </View>
            </View>

            {/* Recent Activity */}
            <View style={styles.activitySection}>
              <View style={styles.activityHeader}>
                <ThemedText type="sectionTitle" themeColor="text">
                  Recent Activity
                </ThemedText>
                <Pressable
                  onPress={() => router.push('/(tabs)/history')}
                  style={styles.seeAllRow}
                  hitSlop={6}>
                  <ThemedText type="linkPrimary">See All</ThemedText>
                  <SymbolView
                    name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
                    size={13}
                    tintColor={theme.primary}
                  />
                </Pressable>
              </View>

              <View style={styles.activityList}>
                {RECENT_ACTIVITIES.map((item) => (
                  <View
                    key={item.id}
                    style={[
                      styles.activityCard,
                      {
                        backgroundColor: theme.card,
                        borderColor: theme.cardBorder,
                      },
                    ]}>
                    <View style={[styles.activityIconBox, { backgroundColor: theme.primaryTint }]}>
                      <Image
                        source={require('@/assets/images/Group 13.png')}
                        style={styles.activityIcon}
                        contentFit="contain"
                      />
                    </View>
                    <View style={styles.activityTextBlock}>
                      <ThemedText type="smallBold" themeColor="text">
                        {item.title}
                      </ThemedText>
                      <ThemedText type="caption" themeColor="textSecondary">
                        {item.subtitle}
                      </ThemedText>
                    </View>
                    <View style={styles.activityAmountRow}>
                      <ThemedText type="smallBold" themeColor="danger">
                        {'- '}
                      </ThemedText>
                      <ThemedText type="smallBold" themeColor="text">
                        {item.amount}
                      </ThemedText>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>

      <AddMoneyModal visible={addMoneyVisible} onClose={() => setAddMoneyVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.five,
  },
  contentWrapper: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.three,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  greetingBlock: {
    flex: 1,
    gap: Spacing.half,
  },
  bellButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellIcon: {
    width: 38,
    height: 38,
  },
  walletCard: {
    borderRadius: 20,
    paddingHorizontal: Spacing.three + 2,
    paddingVertical: Spacing.three + 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  walletIcon: {
    width: 42,
    height: 42,
  },
  walletBalanceBlock: {
    flex: 1,
    gap: Spacing.half,
  },
  balanceValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  balanceVisibilityButton: {
    minWidth: 20,
    minHeight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addMoneyButton: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 2,
    borderRadius: 999,
  },
  servicesCard: {
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: Spacing.two + 2,
    paddingHorizontal: Spacing.two + 2,
    flexDirection: 'row',
  },
  servicesSection: {
    gap: Spacing.two,
  },
  servicesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  serviceItem: {
    width: '25%',
    alignItems: 'center',
    gap: Spacing.one + 2,
  },
  serviceIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  servicePng: {
    width: 28,
    height: 28,
  },
  rewardCard: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three + 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  rewardIconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rewardGiftIcon: {
    width: 78,
    height: 76,
  },
  rewardBalanceBlock: {
    flex: 1,
    gap: Spacing.half,
  },
  outlinePillButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  inviteCard: {
    borderRadius: 20,
    borderWidth: 1,
    paddingLeft: Spacing.three + 2,
    paddingTop: Spacing.three + 2,
    flexDirection: 'row',
    alignItems: 'flex-end',
    overflow: 'hidden',
  },
  inviteCopy: {
    flex: 1,
    gap: Spacing.two,
    paddingBottom: Spacing.three + 2,
  },
  inviteButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two + 2,
    borderRadius: 999,
    marginTop: Spacing.one,
  },
  inviteArtBubble: {
    width: 120,
    height: 136,
    borderTopLeftRadius: 60,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  inviteArtImage: {
    width: 120,
    height: 136,
  },
  activitySection: {
    gap: Spacing.two + 2,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  seeAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  activityList: {
    gap: Spacing.two + 2,
  },
  activityCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  activityIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityIcon: {
    width: 22,
    height: 22,
  },
  activityTextBlock: {
    flex: 1,
    gap: Spacing.half,
  },
  activityAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
});

