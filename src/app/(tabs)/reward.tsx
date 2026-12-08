import { Image } from 'expo-image';
import { type Href, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { WithdrawCashModal } from '@/components/withdraw-cash-modal';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { maskBalance, useBalanceVisibility } from '@/contexts/balance-visibility-context';
import { useTheme } from '@/hooks/use-theme';

const REWARD_ACTIVITIES = [
  {
    id: '1',
    title: 'Referral Reward',
    subtitle: 'Yesterday, 9:20 AM',
    amount: '+\u20A62.00',
    tag: 'Referral',
    kind: 'referral' as const,
  },
  {
    id: '2',
    title: 'Data Purchase',
    subtitle: 'Yesterday, 9:20 AM',
    amount: '+\u20A61.00',
    tag: 'Cashback',
    kind: 'cashback' as const,
  },
];

export default function RewardTabScreen() {
  const theme = useTheme();
  const { isBalanceVisible } = useBalanceVisibility();
  const [withdrawVisible, setWithdrawVisible] = useState(false);

  const handleInvite = async () => {
    try {
      await Share.share({
        message: 'Join YoData and earn \u20A62 referral rewards whenever you buy airtime, data, or pay bills!',
      });
    } catch {
      // Ignore share cancellation.
    }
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
              Reward
            </ThemedText>
            <Pressable
              onPress={() => router.push('/reward-guide' as Href)}
              accessibilityRole="button"
              accessibilityLabel="Reward Guide"
              style={({ pressed }) => [
                styles.helpButton,
                { borderColor: theme.primary },
                pressed && styles.pressed,
              ]}>
              <ThemedText type="smallBold" themeColor="primary">
                ?
              </ThemedText>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {/* Blue Wallet Card */}
            <View style={[styles.walletCard, { backgroundColor: theme.primary }]}>
              <View style={styles.walletTopRow}>
                <View style={styles.walletCopy}>
                  <ThemedText type="small" themeColor="onPrimaryMuted">
                    Wallet Balance
                  </ThemedText>
                  <ThemedText type="amountHero" themeColor="onPrimary">
                    {maskBalance('\u20A63,000', isBalanceVisible)}
                  </ThemedText>
                </View>
                <View style={[styles.giftBadge]}>
                  <Image
                    source={require('@/assets/images/gift2.png')}
                    style={styles.giftBadgeIcon}
                    // tintColor={theme.onPrimary}
                    contentFit="contain"
                  />
                </View>
              </View>

              <Pressable
                onPress={() => setWithdrawVisible(true)}
                accessibilityRole="button"
                accessibilityLabel="Withdraw Cash"
                style={({ pressed }) => [
                  styles.withdrawButton,
                  { backgroundColor: theme.onPrimary },
                  pressed && styles.pressed,
                ]}>
                <ThemedText type="smallBold" themeColor="primary">
                  Withdraw Cash
                </ThemedText>
              </Pressable>
            </View>

            {/* 3-Column Stats Card */}
            <View
              style={[
                styles.statsCard,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
              ]}>
              <View style={styles.statItem}>
                <View style={[styles.statIconWrap, { backgroundColor: theme.primaryTint }]}>
                  <Image
                    source={require('@/assets/images/gift.png')}
                    style={styles.statIcon}
                    tintColor={theme.primary}
                    contentFit="contain"
                  />
                </View>
                <ThemedText type="caption" themeColor="textSecondary">
                  Total Earned
                </ThemedText>
                <ThemedText type="sectionTitle" themeColor="text">
                  {maskBalance('\u20A64,500', isBalanceVisible)}
                </ThemedText>
              </View>

              <View style={[styles.verticalDivider, { backgroundColor: theme.divider }]} />

              <View style={styles.statItem}>
                <View style={[styles.statIconWrap, { backgroundColor: theme.primaryTint }]}>
                  <SymbolView
                    name={{ ios: 'person.2', android: 'group', web: 'group' }}
                    size={18}
                    tintColor={theme.primary}
                  />
                </View>
                <ThemedText type="caption" themeColor="textSecondary">
                  Friends Invited
                </ThemedText>
                <ThemedText type="sectionTitle" themeColor="text">
                  200
                </ThemedText>
              </View>

              <View style={[styles.verticalDivider, { backgroundColor: theme.divider }]} />

              <View style={styles.statItem}>
                <View style={[styles.statIconWrap, { backgroundColor: theme.primaryTint }]}>
                  <SymbolView
                    name={{
                      ios: 'checkmark.circle',
                      android: 'check_circle',
                      web: 'check_circle',
                    }}
                    size={18}
                    tintColor={theme.primary}
                  />
                </View>
                <ThemedText type="caption" themeColor="textSecondary">
                  Active Referrals
                </ThemedText>
                <ThemedText type="sectionTitle" themeColor="text">
                  100
                </ThemedText>
              </View>
            </View>

            {/* Invite Friends Card */}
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
                  {'Invite friends and earn \u20A62\nwhenever they make purchase'}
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
                {REWARD_ACTIVITIES.map((item) => (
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
                      {item.kind === 'referral' ? (
                        <SymbolView
                          name={{ ios: 'person.2', android: 'group', web: 'group' }}
                          size={20}
                          tintColor={theme.primary}
                        />
                      ) : (
                        <Image
                          source={require('@/assets/images/gift.png')}
                          style={styles.activityIcon}
                          tintColor={theme.primary}
                          contentFit="contain"
                        />
                      )}
                    </View>
                    <View style={styles.activityTextBlock}>
                      <ThemedText type="smallBold" themeColor="text">
                        {item.title}
                      </ThemedText>
                      <ThemedText type="caption" themeColor="textSecondary">
                        {item.subtitle}
                      </ThemedText>
                    </View>
                    <View style={styles.activityRight}>
                      <ThemedText type="smallBold" themeColor="primary">
                        {item.amount}
                      </ThemedText>
                      <ThemedText type="caption" themeColor="textSecondary">
                        {item.tag}
                      </ThemedText>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>

      <WithdrawCashModal
        visible={withdrawVisible}
        totalReward={4000}
        onClose={() => setWithdrawVisible(false)}
      />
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
  helpButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.one,
    paddingBottom: Spacing.five,
    gap: Spacing.three,
  },
  walletCard: {
    borderRadius: 20,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  walletTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  walletCopy: { gap: Spacing.half },
  giftBadge: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  giftBadgeIcon: { width: 104, height: 96 },
  withdrawButton: {
    height: 46,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsCard: {
    borderRadius: 18,
    borderWidth: 1,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.two,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.one,
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statIcon: { width: 18, height: 18 },
  verticalDivider: {
    width: 1,
    height: 48,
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
  inviteArtImage: { width: 120, height: 136 },
  activitySection: { gap: Spacing.two + 2 },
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
  activityList: { gap: Spacing.two + 2 },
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
  activityIcon: { width: 22, height: 22 },
  activityTextBlock: { flex: 1, gap: Spacing.half },
  activityRight: { alignItems: 'flex-end', gap: Spacing.half },
  pressed: { opacity: 0.85 },
});
