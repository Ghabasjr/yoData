import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const QUICK_TIPS = [
  'Make regular purchases to earn more',
  'Encourage friends you invited to make regular purchases so you can earn.',
  'Invite your friends and family.',
];

export default function RewardGuideScreen() {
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
              Reward Guide
            </ThemedText>
            <View style={styles.headerSpacer} />
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {/* Top Hero Banner */}
            <View
              style={[
                styles.heroCard,
                {
                  backgroundColor: theme.primarySoftCard,
                  borderColor: theme.cardBorder,
                },
              ]}>
              <View style={styles.heroCopy}>
                <ThemedText type="cardTitle" themeColor="text">
                  {'Earn More\nWith YoData'}
                </ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  Get rewards anytime you use YoData
                </ThemedText>
              </View>
              <View style={[styles.heroIconWrap, { backgroundColor: theme.primaryTint }]}>
                <Image
                  source={require('@/assets/images/gift2.png')}
                  style={styles.heroGift}
                  // tintColor={theme.primary}
                  contentFit="contain"
                />
              </View>
            </View>

            {/* How It Works */}
            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.cardBorder,
                },
              ]}>
              <View style={styles.cardHeader}>
                <ThemedText type="cardTitle" themeColor="text">
                  How It Works
                </ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {"It's simple! Here's how you earn rewards:"}
                </ThemedText>
              </View>

              <View
                style={[
                  styles.stepRow,
                  {
                    borderColor: theme.cardBorder,
                  },
                ]}>
                <View style={[styles.stepIconBox, { backgroundColor: theme.primaryTint }]}>
                  <Image
                    source={require('@/assets/images/Group 12.png')}
                    style={styles.stepIcon}
                    tintColor={theme.primary}
                    contentFit="contain"
                  />
                </View>
                <View style={styles.stepCopy}>
                  <ThemedText type="smallBold" themeColor="text">
                    1. Cashback Rewards
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    Earn cashback on eligible airtime, data and bill payments.
                  </ThemedText>
                </View>
              </View>

              <View
                style={[
                  styles.stepRow,
                  {
                    borderColor: theme.cardBorder,
                  },
                ]}>
                <View style={[styles.stepIconBox, { backgroundColor: theme.primaryTint }]}>
                  <Image
                    source={require('@/assets/images/gift.png')}
                    style={styles.stepIcon}
                    tintColor={theme.primary}
                    contentFit="contain"
                  />
                </View>
                <View style={styles.stepCopy}>
                  <ThemedText type="smallBold" themeColor="text">
                    2. Referral Rewards
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {'Invite friends and earn \u20A62 whenever they make a qualifying purchase.'}
                  </ThemedText>
                </View>
              </View>
            </View>

            {/* When Can You Withdraw */}
            <View
              style={[
                styles.withdrawInfoCard,
                {
                  backgroundColor: theme.primarySoftCard,
                  borderColor: theme.cardBorder,
                },
              ]}>
              <ThemedText type="sectionTitle" themeColor="text">
                When Can You Withdraw?
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {'You can withdraw your rewards once you reach \u20A650.'}
              </ThemedText>
            </View>

            {/* Quick Tips */}
            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.cardBorder,
                },
              ]}>
              <View style={styles.tipsHeader}>
                <SymbolView
                  name={{ ios: 'lightbulb', android: 'lightbulb', web: 'lightbulb' }}
                  size={28}
                  tintColor={theme.primary}
                />
                <ThemedText type="sectionTitle" themeColor="text">
                  Quick Tips
                </ThemedText>
              </View>

              <View style={styles.tipsList}>
                {QUICK_TIPS.map((tip) => (
                  <View key={tip} style={styles.tipRow}>
                    <View style={[styles.tipCheck, { backgroundColor: theme.primary }]}>
                      <SymbolView
                        name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                        size={11}
                        tintColor={theme.onPrimary}
                      />
                    </View>
                    <ThemedText type="small" themeColor="textSecondary" style={styles.tipText}>
                      {tip}
                    </ThemedText>
                  </View>
                ))}
              </View>
            </View>

            <PrimaryButton label="GOT IT" onPress={() => router.back()} />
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
    paddingBottom: Spacing.four,
    gap: Spacing.three,
  },
  heroCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: Spacing.four,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  heroCopy: {
    flex: 1,
    gap: Spacing.one,
  },
  heroIconWrap: {
    width: 68,
    height: 68,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroGift: { width: 132, height: 122 },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: Spacing.three + 2,
    gap: Spacing.three,
  },
  cardHeader: {
    gap: Spacing.half,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
    borderTopWidth: 1,
    paddingTop: Spacing.three,
  },
  stepIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepIcon: { width: 26, height: 26 },
  stepCopy: { flex: 1, gap: Spacing.half },
  withdrawInfoCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: Spacing.three + 4,
    gap: Spacing.one,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
  },
  tipsList: {
    gap: Spacing.two + 2,
    paddingLeft: Spacing.four + 6,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  tipCheck: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  tipText: {
    flex: 1,
  },
  pressed: { opacity: 0.8 },
});

