import { Image } from 'expo-image';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type PaymentSuccessViewProps = {
  subtitle: string;
  productLabel: string;
  productValue: string;
  productIcon?: ReactNode;
  recipientLabel: string;
  recipientValue: string;
  amount: string;
  cashbackBadge?: string;
  cashbackBannerTitle?: string;
  reference?: string;
  shareMessage: string;
};

export function PaymentSuccessView({
  subtitle,
  productLabel,
  productValue,
  productIcon,
  recipientLabel,
  recipientValue,
  amount,
  cashbackBadge = '\u20A6100',
  cashbackBannerTitle = 'You Earned \u20A62.00 Cashback',
  reference = 'YDS4272452752G',
  shareMessage,
}: PaymentSuccessViewProps) {
  const theme = useTheme();
  const displayAmount = amount.startsWith('\u20A6') ? amount : `\u20A6${amount}`;

  const handleShareReceipt = async () => {
    try {
      await Share.share({ message: shareMessage });
    } catch {
      // Ignore share cancellation.
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.card }]}>
      {/* <StatusBar style="dark" /> */}
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.contentWrapper}>
            <View style={styles.illustrationWrap}>
              <Image
                source={require('@/assets/images/paymentSuccess.png')}
                style={styles.successImage}
                contentFit="contain"
              />
            </View>

            <View style={styles.headingBlock}>
              <ThemedText type="cardTitle" themeColor="text" style={styles.centered}>
                Payment Successful
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={styles.centered}>
                {subtitle}
              </ThemedText>
            </View>

            <View style={[styles.summaryCard, { backgroundColor: theme.primaryTint }]}>
              <View style={styles.row}>
                <ThemedText type="small" themeColor="textSecondary">
                  {productLabel}
                </ThemedText>
                <View style={styles.productValue}>
                  {productIcon}
                  <ThemedText type="smallBold" themeColor="text">
                    {productValue}
                  </ThemedText>
                </View>
              </View>

              <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

              <View style={styles.row}>
                <ThemedText type="small" themeColor="textSecondary">
                  {recipientLabel}
                </ThemedText>
                <ThemedText type="smallBold" themeColor="text">
                  {recipientValue}
                </ThemedText>
              </View>

              <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

              <View style={styles.row}>
                <ThemedText type="small" themeColor="textSecondary">
                  Amount Paid:
                </ThemedText>
                <ThemedText type="smallBold" themeColor="text">
                  {displayAmount}
                </ThemedText>
              </View>

              <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

              <View style={styles.row}>
                <ThemedText type="small" themeColor="textSecondary">
                  Cashback Reward
                </ThemedText>
                <View style={[styles.rewardPill, { backgroundColor: theme.primaryBorder }]}>
                  <ThemedText type="smallBold" themeColor="primary">
                    {cashbackBadge}
                  </ThemedText>
                </View>
              </View>

              <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

              <View style={styles.row}>
                <ThemedText type="small" themeColor="textSecondary">
                  Transaction Reference
                </ThemedText>
                <ThemedText type="smallBold" themeColor="text">
                  {reference}
                </ThemedText>
              </View>
            </View>

            <View style={[styles.cashbackBanner, { backgroundColor: theme.promoSurface }]}>
              <Image
                source={require('@/assets/images/gift.png')}
                style={styles.giftIcon}
                tintColor={theme.promo}
                contentFit="contain"
              />
              <View style={styles.cashbackCopy}>
                <ThemedText type="smallBold" themeColor="promo">
                  {cashbackBannerTitle}
                </ThemedText>
                <ThemedText type="caption" themeColor="textSecondary">
                  It has been added to your reward wallet
                </ThemedText>
              </View>
            </View>

            <View style={styles.actions}>
              <PrimaryButton
                label="Back to home"
                onPress={() => router.replace('/(tabs)')}
              />

              <Pressable
                onPress={handleShareReceipt}
                accessibilityRole="button"
                accessibilityLabel="Share Receipt"
                style={({ pressed }) => [
                  styles.outlineButton,
                  { borderColor: theme.primary },
                  pressed && styles.pressed,
                ]}>
                <ThemedText type="button" themeColor="text">
                  Share Receipt
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.four,
  },
  contentWrapper: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.three + 2,
  },
  illustrationWrap: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successImage: {
    width: 170,
    height: 116,
  },
  headingBlock: { gap: Spacing.one },
  centered: { textAlign: 'center' },
  summaryCard: {
    borderRadius: 18,
    padding: Spacing.three + 2,
    gap: Spacing.two + 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  productValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  dashedLine: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
  },
  rewardPill: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.half + 2,
    borderRadius: 999,
  },
  cashbackBanner: {
    borderRadius: 16,
    padding: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  giftIcon: { width: 36, height: 36 },
  cashbackCopy: { flex: 1, gap: Spacing.half },
  actions: {
    gap: Spacing.two + 2,
    marginTop: Spacing.one,
  },
  outlineButton: {
    width: '100%',
    height: 54,
    borderRadius: 999,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.85 },
});

