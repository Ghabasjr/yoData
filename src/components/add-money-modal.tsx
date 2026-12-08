import * as Clipboard from 'expo-clipboard';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Modal, Pressable, Share, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from 'toastify-react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type AddMoneyModalProps = {
  visible: boolean;
  onClose: () => void;
};

const BANK_NAME = 'Paystack-Titan';
const ACCOUNT_NUMBER = '9640 5174 34';

export function AddMoneyModal({ visible, onClose }: AddMoneyModalProps) {
  const theme = useTheme();
  const [showBanner, setShowBanner] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = async () => {
    const cleanNumber = ACCOUNT_NUMBER.replace(/\s+/g, '');
    try {
      await Clipboard.setStringAsync(cleanNumber);
      setCopied(true);
      Toast.success('Account number copied to clipboard', 'top', undefined, undefined, true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      Toast.error('Failed to copy account number', 'top', undefined, undefined, true);
    }
  };

  const handleShareDetails = async () => {
    try {
      await Share.share({
        message: `YoData Wallet Funding\nBank: ${BANK_NAME}\nAccount Number: ${ACCOUNT_NUMBER}`,
      });
    } catch {
      // Ignore share cancellation.
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent>
      <View style={[styles.backdrop, { backgroundColor: theme.overlay }]}>
        <Pressable style={styles.dismissArea} onPress={onClose} />
        <SafeAreaView
          edges={['bottom']}
          style={[styles.sheet, { backgroundColor: theme.screenSurface }]}>
          <View style={[styles.dragHandle, { backgroundColor: theme.text }]} />

          <View style={styles.headerRow}>
            <ThemedText type="cardTitle" themeColor="text">
              Add Money
            </ThemedText>
            <Pressable onPress={onClose} hitSlop={8}>
              <ThemedText type="button" themeColor="primary">
                Close
              </ThemedText>
            </Pressable>
          </View>

          {showBanner ? (
            <View
              style={[
                styles.banner,
                {
                  backgroundColor: theme.warningSurface,
                  borderColor: theme.warningBorder,
                },
              ]}>
              <View style={[styles.bannerIconWrap, { backgroundColor: theme.warningIconSurface }]}>
                <Image
                  source={require('@/assets/images/megaphone-01.png')}
                  style={styles.bannerIcon}
                  contentFit="contain"
                />
              </View>
              <ThemedText type="small" themeColor="text" style={styles.bannerText}>
                Send money to any of the listed account via bank transfer, and it will reflect in
                your YoData wallet. Thank you
              </ThemedText>
              <Pressable
                onPress={() => setShowBanner(false)}
                hitSlop={8}
                accessibilityLabel="Dismiss notice"
                style={[styles.bannerClose, { backgroundColor: theme.warningIconSurface }]}>
                <SymbolView
                  name={{ ios: 'xmark', android: 'close', web: 'close' }}
                  size={12}
                  tintColor={theme.text}
                />
              </Pressable>
            </View>
          ) : null}

          <View
            style={[
              styles.accountCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.cardBorder,
              },
            ]}>
            <View style={styles.bankRow}>
              <View style={[styles.bankIconWrap, { backgroundColor: theme.primaryTint }]}>
                <Image
                  source={require('@/assets/images/bank.png')}
                  style={styles.bankIcon}
                  contentFit="contain"
                />
              </View>
              <ThemedText type="sectionTitle" themeColor="text">
                {BANK_NAME}
              </ThemedText>
            </View>

            <View style={[styles.divider, { backgroundColor: theme.divider }]} />

            <View style={styles.accountDetails}>
              <ThemedText type="small" themeColor="textSecondary">
                Add money via mobile or internet banking
              </ThemedText>
              <ThemedText type="amountMedium" themeColor="text" style={styles.accountNumber}>
                {ACCOUNT_NUMBER}
              </ThemedText>
            </View>

            <View style={styles.actionRow}>
              <Pressable
                onPress={handleCopyNumber}
                style={({ pressed }) => [
                  styles.actionButton,
                  { backgroundColor: theme.primaryTint },
                  pressed && styles.pressed,
                ]}>
                <SymbolView
                  name={{
                    ios: copied ? 'checkmark' : 'doc.on.doc',
                    android: copied ? 'check' : 'content_copy',
                    web: copied ? 'check' : 'content_copy',
                  }}
                  size={16}
                  tintColor={theme.primary}
                />
                <ThemedText type="smallBold" themeColor="primary">
                  {copied ? 'Copied!' : 'Copy Number'}
                </ThemedText>
              </Pressable>

              <Pressable
                onPress={handleShareDetails}
                style={({ pressed }) => [
                  styles.actionButton,
                  { backgroundColor: theme.primary },
                  pressed && styles.pressed,
                ]}>
                <SymbolView
                  name={{
                    ios: 'square.and.arrow.up',
                    android: 'share',
                    web: 'share',
                  }}
                  size={16}
                  tintColor={theme.onPrimary}
                />
                <ThemedText type="smallBold" themeColor="onPrimary">
                  Share Details
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two + 2,
    paddingBottom: Spacing.four,
    gap: Spacing.three,
  },
  dragHandle: {
    width: 44,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.one,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    padding: Spacing.three,
    gap: Spacing.two + 2,
  },
  bannerIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerIcon: {
    width: 20,
    height: 20,
  },
  bannerText: {
    flex: 1,
  },
  bannerClose: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accountCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: Spacing.three + 2,
    gap: Spacing.three,
  },
  bankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
  },
  bankIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankIcon: {
    width: 22,
    height: 22,
  },
  divider: {
    height: 1,
  },
  accountDetails: {
    gap: Spacing.one,
  },
  accountNumber: {
    letterSpacing: 0.6,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.two + 2,
    marginTop: Spacing.one,
  },
  actionButton: {
    flex: 1,
    height: 48,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.85,
  },
});

