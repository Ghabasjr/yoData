import { Image } from 'expo-image';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { FontFamily, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type PromoService = 'airtime' | 'data' | 'electricity' | 'cable' | 'airtime2cash';

const PROMO_MESSAGES: Record<PromoService, string[]> = {
  airtime: [
    'Enjoy up to 2% cashback on all airtime purchases',
    'Top up any network quickly and securely',
    'Earn rewards when you buy airtime with YoData',
  ],
  data: [
    'Enjoy up to 2% cashback on all data purchases',
    'Find a data bundle that fits your budget',
    'Buy data for any network in a few taps',
  ],
  electricity: [
    'Earn cashback when you pay electricity bills',
    'Pay prepaid and postpaid electricity bills',
    'Make secure electricity payments with YoData',
  ],
  cable: [
    'Earn cashback on eligible cable subscriptions',
    'Renew your cable subscription in a few taps',
    'Pay for DSTV, GOtv and StarTimes with YoData',
  ],
  airtime2cash: [
    'Convert airtime to instant wallet cash (85% rate)',
    'Turn airtime into wallet balance with ease',
    'Airtime conversions made simple with YoData',
  ],
};

export function PromoCarousel({ service }: { service: PromoService }) {
  const theme = useTheme();
  const messages = PROMO_MESSAGES[service];
  const [activeIndex, setActiveIndex] = useState(0);
  const [opacity] = useState(() => new Animated.Value(1));
  const [translateX] = useState(() => new Animated.Value(0));

  useFocusEffect(useCallback(() => {
    const timer = setInterval(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: -18,
          duration: 220,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (!finished) return;
        setActiveIndex((index) => (index + 1) % messages.length);
        translateX.setValue(18);
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(translateX, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }, 3200);

    return () => {
      clearInterval(timer);
      opacity.stopAnimation();
      translateX.stopAnimation();
    };
  }, [messages.length, opacity, translateX]));

  return (
    <View style={[styles.container, { backgroundColor: theme.promoSurface }]}>
      <Image
        source={require('@/assets/images/megaphone-01.png')}
        style={styles.icon}
        tintColor={theme.promo}
        contentFit="contain"
      />
      <Animated.View style={[styles.messageWrap, { opacity, transform: [{ translateX }] }]}>
        <ThemedText
          type="caption"
          themeColor="promo"
          style={styles.message}
          accessibilityLiveRegion="polite">
          {messages[activeIndex]}
        </ThemedText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two + 2,
    paddingHorizontal: Spacing.three,
    gap: Spacing.two,
  },
  icon: { width: 18, height: 18 },
  messageWrap: { flex: 1 },
  message: {
    fontFamily: FontFamily.medium,
    fontSize: 10,
    lineHeight: 14,
  },
});
