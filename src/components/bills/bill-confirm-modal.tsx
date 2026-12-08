import { SymbolView } from 'expo-symbols';
import { type ReactNode, useState } from 'react';
import { Modal, Pressable, StyleSheet, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { maskBalance, useBalanceVisibility } from '@/contexts/balance-visibility-context';
import { useTheme } from '@/hooks/use-theme';

export type PaymentAccount = 'main' | 'reward';

type BillConfirmModalProps = {
  visible: boolean;
  heading: string;
  productLabel: string;
  productValue: string;
  productIcon?: ReactNode;
  recipientLabel: string;
  recipientValue: string;
  amount: string;
  cashbackEarn?: string;
  showRewardBalance?: boolean;
  onClose: () => void;
  onProceed: (details: { useCashback: boolean; account: PaymentAccount }) => void;
};

export function BillConfirmModal({
  visible,
  heading,
  productLabel,
  productValue,
  productIcon,
  recipientLabel,
  recipientValue,
  amount,
  cashbackEarn = '+\u20A62.00 Cashback',
  showRewardBalance = false,
  onClose,
  onProceed,
}: BillConfirmModalProps) {
  const theme = useTheme();
  const { isBalanceVisible } = useBalanceVisibility();
  const [useCashback, setUseCashback] = useState(false);
  const [account, setAccount] = useState<PaymentAccount>('main');

  const displayAmount = amount.startsWith('\u20A6') ? amount : `\u20A6${amount}`;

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

          <ThemedText type="amountHero" themeColor="text" style={styles.heading}>
            {heading}
          </ThemedText>

          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <View style={styles.row}>
              <ThemedText type="small" themeColor="textSecondary">
                {productLabel}
              </ThemedText>
              <View style={styles.valueWithIcon}>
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
                Amount:
              </ThemedText>
              <ThemedText type="smallBold" themeColor="text">
                {displayAmount}
              </ThemedText>
            </View>

            <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

            <View style={styles.row}>
              <ThemedText type="small" themeColor="textSecondary">
                Use Cashback:
              </ThemedText>
              <View style={styles.valueWithIcon}>
                <ThemedText type="smallBold" themeColor="text">
                  {'-\u20A6100'}
                </ThemedText>
                <Switch
                  value={useCashback}
                  onValueChange={setUseCashback}
                  trackColor={{ false: theme.divider, true: theme.primary }}
                  thumbColor={theme.onPrimary}
                />
              </View>
            </View>

            <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

            <View style={styles.row}>
              <View style={styles.valueWithIcon}>
                <SymbolView
                  name={{
                    ios: 'arrow.triangle.2.circlepath.circle.fill',
                    android: 'autorenew',
                    web: 'autorenew',
                  }}
                  size={20}
                  tintColor={theme.primary}
                />
                <ThemedText type="small" themeColor="textSecondary">
                  YoData Reward:
                </ThemedText>
              </View>
              <ThemedText type="smallBold" themeColor="danger">
                {cashbackEarn}
              </ThemedText>
            </View>
          </View>

          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <ThemedText type="label" themeColor="text">
              Select Payment Account
            </ThemedText>

            <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

            <Pressable onPress={() => setAccount('main')} style={styles.accountRow}>
              <View style={styles.accountText}>
                <ThemedText type="smallBold" themeColor="primary">
                  Main Wallet{' '}
                </ThemedText>
                <ThemedText type="small" themeColor="text">
                  {`(${maskBalance('\u20A6200.90', isBalanceVisible)})`}
                </ThemedText>
              </View>
              <View
                style={[
                  styles.radio,
                  {
                    borderColor: theme.primary,
                    backgroundColor: account === 'main' ? theme.primary : 'transparent',
                  },
                ]}>
                {account === 'main' ? (
                  <SymbolView
                    name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                    size={12}
                    tintColor={theme.onPrimary}
                  />
                ) : null}
              </View>
            </Pressable>

            <Pressable onPress={() => setAccount('reward')} style={styles.accountRow}>
              <View style={styles.accountText}>
                <ThemedText type="smallBold" themeColor="primary">
                  Reward Wallet
                </ThemedText>
                {showRewardBalance ? (
                  <ThemedText type="small" themeColor="text">
                    {` (${maskBalance('\u20A6300', isBalanceVisible)})`}
                  </ThemedText>
                ) : null}
              </View>
              <View
                style={[
                  styles.radio,
                  {
                    borderColor: theme.primary,
                    backgroundColor: account === 'reward' ? theme.primary : 'transparent',
                  },
                ]}>
                {account === 'reward' ? (
                  <SymbolView
                    name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                    size={12}
                    tintColor={theme.onPrimary}
                  />
                ) : null}
              </View>
            </Pressable>
          </View>

          <PrimaryButton
            label="Proceed To Pay"
            onPress={() => onProceed({ useCashback, account })}
          />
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
  },
  heading: {
    textAlign: 'center',
  },
  card: {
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
  valueWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  dashedLine: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.one,
  },
  accountText: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

