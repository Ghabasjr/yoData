import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { NetworkBadge, type NetworkId } from '@/components/airtime/network-badge';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { maskBalance, useBalanceVisibility } from '@/contexts/balance-visibility-context';
import { useTheme } from '@/hooks/use-theme';

export type PaymentAccount = 'main' | 'reward';

type ConfirmPaymentModalProps = {
  visible: boolean;
  amount: string;
  phoneNumber: string;
  networkId: NetworkId;
  onClose: () => void;
  onProceed: (details: { useCashback: boolean; account: PaymentAccount }) => void;
};

export function ConfirmPaymentModal({
  visible,
  amount,
  phoneNumber,
  networkId,
  onClose,
  onProceed,
}: ConfirmPaymentModalProps) {
  const theme = useTheme();
  const { isBalanceVisible } = useBalanceVisibility();
  const [useCashback, setUseCashback] = useState(false);
  const [account, setAccount] = useState<PaymentAccount>('main');

  const displayAmount = `$${amount}`;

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

          <ThemedText type="amountHero" themeColor="text" style={styles.amountHeading}>
            {displayAmount}
          </ThemedText>

          {/* Summary Card */}
          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <View style={styles.row}>
              <ThemedText type="small" themeColor="textSecondary">
                Product Name:
              </ThemedText>
              <View style={styles.valueWithIcon}>
                <NetworkBadge networkId={networkId} size={22} />
                <ThemedText type="smallBold" themeColor="text">
                  Airtime
                </ThemedText>
              </View>
            </View>

            <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

            <View style={styles.row}>
              <ThemedText type="small" themeColor="textSecondary">
                Recipient Mobile:
              </ThemedText>
              <ThemedText type="smallBold" themeColor="text">
                {phoneNumber}
              </ThemedText>
            </View>

            <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

            <View style={styles.row}>
              <ThemedText type="small" themeColor="textSecondary">
                Amount
              </ThemedText>
              <ThemedText type="smallBold" themeColor="text">
                {displayAmount}
              </ThemedText>
            </View>

            <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

            <View style={styles.row}>
              <ThemedText type="small" themeColor="textSecondary">
                Use Cashback
              </ThemedText>
              <View style={styles.valueWithIcon}>
                <ThemedText type="smallBold" themeColor="text">
                  -$100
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
                +$2.00 Cashback
              </ThemedText>
            </View>
          </View>

          {/* Payment Account Card */}
          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <ThemedText type="label" themeColor="text">
              Select Payment Account
            </ThemedText>

            <View style={[styles.dashedLine, { borderColor: theme.divider }]} />

            <Pressable
              onPress={() => setAccount('main')}
              style={styles.accountRow}>
              <View style={styles.accountText}>
                <ThemedText type="smallBold" themeColor="primary">
                  Main Wallet{' '}
                </ThemedText>
                <ThemedText type="small" themeColor="text">
                  {`(${maskBalance('$200.90', isBalanceVisible)})`}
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

            <Pressable
              onPress={() => setAccount('reward')}
              style={styles.accountRow}>
              <View style={styles.accountText}>
                <ThemedText type="smallBold" themeColor="primary">
                  Reward Wallet{' '}
                </ThemedText>
                <ThemedText type="small" themeColor="text">
                  {`(${maskBalance('$300', isBalanceVisible)})`}
                </ThemedText>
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
  amountHeading: {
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

