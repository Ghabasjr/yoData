import { SymbolView } from 'expo-symbols';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from 'toastify-react-native';

import { PaymentPinModal } from '@/components/airtime/payment-pin-modal';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { FontFamily, Spacing } from '@/constants/theme';
import { maskBalance, useBalanceVisibility } from '@/contexts/balance-visibility-context';
import { useTheme } from '@/hooks/use-theme';
import {
  getNigerianBanks,
  type NigerianBank,
  resolvePaystackBankAccount,
  transferRewardViaPaystack,
} from '@/services/paystack';

type WithdrawTarget = 'wallet' | 'external';
type RewardSource = 'cashback' | 'referral';

type WithdrawCashModalProps = {
  visible: boolean;
  totalReward?: number;
  cashbackBalance?: number;
  referralBalance?: number;
  onClose: () => void;
};

export function WithdrawCashModal({
  visible,
  totalReward = 4000,
  cashbackBalance = 2500,
  referralBalance = 1500,
  onClose,
}: WithdrawCashModalProps) {
  const theme = useTheme();
  const { isBalanceVisible } = useBalanceVisibility();
  const [target, setTarget] = useState<WithdrawTarget>('wallet');
  const [rewardSource, setRewardSource] = useState<RewardSource>('cashback');
  const [amount, setAmount] = useState('');

  // External Paystack Bank fields
  const banks = useMemo(() => getNigerianBanks(), []);
  const [selectedBank, setSelectedBank] = useState<NigerianBank | null>(
    () => banks[0] ?? null
  );
  const [bankPickerVisible, setBankPickerVisible] = useState(false);
  const [bankQuery, setBankQuery] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [verifiedName, setVerifiedName] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [pinVisible, setPinVisible] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const verifySeqRef = useRef(0);

  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const eligibleExternalBalance =
    rewardSource === 'cashback' ? cashbackBalance : referralBalance;
  const maxAvailable =
    target === 'wallet' ? totalReward : eligibleExternalBalance;

  const filteredBanks = useMemo(() => {
    const q = bankQuery.trim().toLowerCase();
    if (!q) return banks;
    return banks.filter((b) => b.name.toLowerCase().includes(q));
  }, [banks, bankQuery]);

  const verifyAccount = (bank: NigerianBank | null, digits: string) => {
    const seq = ++verifySeqRef.current;
    if (!bank || digits.length !== 10) {
      setVerifiedName(null);
      setVerifying(false);
      return;
    }

    setVerifying(true);
    setVerifiedName(null);

    resolvePaystackBankAccount({
      accountNumber: digits,
      bankCode: bank.code,
    })
      .then((res) => {
        if (seq === verifySeqRef.current) {
          setVerifiedName(res.accountName);
        }
      })
      .catch((err: Error) => {
        if (seq === verifySeqRef.current) {
          setVerifiedName(null);
          Toast.error(err.message, 'top', undefined, undefined, true);
        }
      })
      .finally(() => {
        if (seq === verifySeqRef.current) {
          setVerifying(false);
        }
      });
  };

  const handleAccountNumberChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, 10);
    setAccountNumber(digits);
    verifyAccount(selectedBank, digits);
  };

  const handleBankSelect = (bank: NigerianBank) => {
    setSelectedBank(bank);
    setBankPickerVisible(false);
    if (accountNumber.length === 10) {
      verifyAccount(bank, accountNumber);
    } else {
      setVerifiedName(null);
    }
  };

  const resetForm = () => {
    setAmount('');
    setAccountNumber('');
    setVerifiedName(null);
    setBankQuery('');
  };

  const handleCashout = () => {
    const numeric = Number(amount.replace(/[^0-9.]/g, ''));
    if (!numeric || numeric < 50) {
      Toast.error('Minimum withdrawal amount is \u20A650', 'top', undefined, undefined, true);
      return;
    }
    if (numeric > maxAvailable) {
      Toast.error(
        'Amount exceeds your available reward balance',
        'top',
        undefined,
        undefined,
        true
      );
      return;
    }

    if (target === 'wallet') {
      Toast.success(
        `\u20A6${numeric.toLocaleString()} moved to your YoData wallet!`,
        'top',
        undefined,
        undefined,
        true
      );
      resetForm();
      onClose();
      return;
    }

    if (!selectedBank) {
      Toast.error('Please select a Nigerian bank', 'top', undefined, undefined, true);
      return;
    }
    if (accountNumber.length !== 10 || !verifiedName) {
      Toast.error(
        'Please enter a valid 10-digit account number to verify',
        'top',
        undefined,
        undefined,
        true
      );
      return;
    }

    setPinVisible(true);
  };

  const handlePinConfirmed = async (pin: string) => {
    setPinVisible(false);
    if (!selectedBank || !verifiedName) return;

    const numeric = Number(amount.replace(/[^0-9.]/g, ''));
    try {
      await transferRewardViaPaystack({
        source: rewardSource,
        amount: numeric,
        accountNumber,
        accountName: verifiedName,
        bankCode: selectedBank.code,
        bankName: selectedBank.name,
        pin,
      });
      Toast.success(
        `\u20A6${numeric.toLocaleString()} sent to ${verifiedName} via Paystack!`,
        'top',
        undefined,
        undefined,
        true
      );
      resetForm();
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Transfer failed';
      Toast.error(msg, 'top', undefined, undefined, true);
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
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={[
            styles.keyboardWrap,
            Platform.OS === 'android' && keyboardHeight > 0
              ? { paddingBottom: keyboardHeight }
              : null,
          ]}>
          <SafeAreaView
            edges={['bottom']}
            style={[styles.sheet, { backgroundColor: theme.screenSurface }]}>
            <View style={styles.headerRow}>
              <Pressable onPress={onClose} hitSlop={8} accessibilityLabel="Close">
                <SymbolView
                  name={{ ios: 'arrow.left', android: 'arrow_back', web: 'arrow_back' }}
                  size={20}
                  tintColor={theme.text}
                />
              </Pressable>
              <ThemedText type="sectionTitle" themeColor="text">
                Withdraw Cash
              </ThemedText>
              <View style={styles.headerSpacer} />
            </View>

            {/* Target Toggle: Wallet Balance vs External Account */}
            <View style={[styles.toggleBar, { backgroundColor: theme.card }]}>
              <Pressable
                onPress={() => setTarget('wallet')}
                style={[
                  styles.togglePill,
                  {
                    backgroundColor:
                      target === 'wallet' ? theme.primary : 'transparent',
                  },
                ]}>
                <ThemedText
                  type="smallBold"
                  themeColor={target === 'wallet' ? 'onPrimary' : 'textSecondary'}>
                  Wallet Balance
                </ThemedText>
              </Pressable>

              <Pressable
                onPress={() => setTarget('external')}
                style={[
                  styles.togglePill,
                  {
                    backgroundColor:
                      target === 'external' ? theme.primary : 'transparent',
                  },
                ]}>
                <ThemedText
                  type="smallBold"
                  themeColor={target === 'external' ? 'onPrimary' : 'textSecondary'}>
                  External Account
                </ThemedText>
              </Pressable>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.scrollContent}>
              {target === 'external' ? (
                <>
                  {/* Cashback or Referral Bonus Selector */}
                  <View style={[styles.card, { backgroundColor: theme.card }]}>
                    <ThemedText type="small" themeColor="textSecondary">
                      Select Bonus Source (Paystack Payout)
                    </ThemedText>
                    <View style={styles.sourceRow}>
                      {(
                        [
                          {
                            id: 'cashback',
                            label: 'Cashback Bonus',
                            balance: cashbackBalance,
                          },
                          {
                            id: 'referral',
                            label: 'Referral Bonus',
                            balance: referralBalance,
                          },
                        ] as const
                      ).map((src) => {
                        const isSelected = rewardSource === src.id;
                        return (
                          <Pressable
                            key={src.id}
                            onPress={() => setRewardSource(src.id)}
                            style={[
                              styles.sourceChip,
                              {
                                backgroundColor: isSelected
                                  ? theme.primaryTint
                                  : theme.screenSurface,
                                borderColor: isSelected
                                  ? theme.primary
                                  : theme.cardBorder,
                              },
                            ]}>
                            <ThemedText
                              type="caption"
                              themeColor={isSelected ? 'primary' : 'textSecondary'}>
                              {src.label}
                            </ThemedText>
                            <ThemedText type="smallBold" themeColor="text">
                              {maskBalance(`\u20A6${src.balance.toLocaleString()}`, isBalanceVisible)}
                            </ThemedText>
                          </Pressable>
                        );
                      })}
                    </View>
                  </View>

                  {/* Bank & Account Number Card */}
                  <View style={[styles.card, { backgroundColor: theme.card }]}>
                    <ThemedText type="small" themeColor="textSecondary">
                      Select Bank
                    </ThemedText>
                    <Pressable
                      onPress={() => setBankPickerVisible(true)}
                      style={[
                        styles.selectBox,
                        {
                          backgroundColor: theme.primaryTint,
                          borderColor: theme.primaryBorder,
                        },
                      ]}>
                      <ThemedText
                        type="smallBold"
                        themeColor={selectedBank ? 'text' : 'textPlaceholder'}
                        numberOfLines={1}
                        style={styles.selectText}>
                        {selectedBank ? selectedBank.name : 'Choose Nigerian Bank'}
                      </ThemedText>
                      <SymbolView
                        name={{
                          ios: 'chevron.down',
                          android: 'keyboard_arrow_down',
                          web: 'keyboard_arrow_down',
                        }}
                        size={18}
                        tintColor={theme.textSecondary}
                      />
                    </Pressable>

                    <ThemedText type="small" themeColor="textSecondary">
                      Account Number
                    </ThemedText>
                    <View
                      style={[
                        styles.inputBox,
                        {
                          backgroundColor: theme.primaryTint,
                          borderColor: theme.primaryBorder,
                        },
                      ]}>
                      <TextInput
                        value={accountNumber}
                        onChangeText={handleAccountNumberChange}
                        placeholder="0123456789"
                        placeholderTextColor={theme.textPlaceholder}
                        keyboardType="number-pad"
                        maxLength={10}
                        style={[styles.input, { color: theme.text }]}
                      />
                    </View>

                    {verifying ? (
                      <View style={styles.verifyRow}>
                        <ActivityIndicator size="small" color={theme.primary} />
                        <ThemedText type="caption" themeColor="textSecondary">
                          Verifying account name...
                        </ThemedText>
                      </View>
                    ) : verifiedName ? (
                      <View
                        style={[
                          styles.verifiedBadge,
                          { backgroundColor: theme.successSurface },
                        ]}>
                        <SymbolView
                          name={{
                            ios: 'checkmark.circle.fill',
                            android: 'check_circle',
                            web: 'check_circle',
                          }}
                          size={16}
                          tintColor={theme.success}
                        />
                        <ThemedText type="smallBold" themeColor="success">
                          {verifiedName}
                        </ThemedText>
                      </View>
                    ) : null}
                  </View>
                </>
              ) : null}

              {/* Amount Card */}
              <View style={[styles.card, { backgroundColor: theme.card }]}>
                <ThemedText type="small" themeColor="textSecondary">
                  Enter Amount
                </ThemedText>

                <View
                  style={[
                    styles.inputBox,
                    {
                      backgroundColor: theme.primaryTint,
                      borderColor: theme.primaryBorder,
                    },
                  ]}>
                  <TextInput
                    value={amount}
                    onChangeText={(text) => setAmount(text.replace(/[^0-9.]/g, ''))}
                    placeholder={'\u20A650.00'}
                    placeholderTextColor={theme.textPlaceholder}
                    keyboardType="numeric"
                    style={[styles.input, { color: theme.text }]}
                  />
                </View>

                <View style={[styles.rewardStrip, { backgroundColor: theme.promoSurface }]}>
                  <ThemedText type="small" themeColor="promo">
                    {target === 'wallet'
                      ? 'Total Reward:'
                      : `${rewardSource === 'cashback' ? 'Cashback' : 'Referral'} Available:`}
                  </ThemedText>
                  <ThemedText type="smallBold" themeColor="promo">
                    {maskBalance(`\u20A6${maxAvailable.toLocaleString()}`, isBalanceVisible)}
                  </ThemedText>
                </View>
              </View>

              {target === 'wallet' ? (
                <View style={styles.destinationBlock}>
                  <ThemedText type="label" themeColor="text">
                    Withdrawing To:
                  </ThemedText>
                  <View
                    style={[
                      styles.bankCard,
                      {
                        backgroundColor: theme.card,
                        borderColor: theme.cardBorder,
                      },
                    ]}>
                    <View style={[styles.initialsBox, { backgroundColor: theme.primaryTint }]}>
                      <ThemedText type="smallBold" themeColor="primary">
                        YD
                      </ThemedText>
                    </View>
                    <View style={styles.bankCopy}>
                      <ThemedText type="small" themeColor="textSecondary">
                        YoData Main Wallet
                      </ThemedText>
                      <ThemedText type="smallBold" themeColor="textSecondary">
                        {maskBalance(`\u20A6${totalReward.toLocaleString()}`, isBalanceVisible)}
                      </ThemedText>
                    </View>
                  </View>
                </View>
              ) : null}

              <PrimaryButton
                label={target === 'wallet' ? 'Withdraw to Wallet' : 'Continue to PIN'}
                onPress={handleCashout}
                style={styles.cashoutBtn}
              />
            </ScrollView>
          </SafeAreaView>
        </KeyboardAvoidingView>
      </View>

      {/* Searchable Nigerian Bank Picker Modal */}
      <Modal
        visible={bankPickerVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setBankPickerVisible(false)}
        statusBarTranslucent>
        <View style={[styles.backdrop, { backgroundColor: theme.overlay }]}>
          <Pressable
            style={styles.dismissArea}
            onPress={() => setBankPickerVisible(false)}
          />
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={[
              styles.bankKeyboardWrap,
              Platform.OS === 'android' && keyboardHeight > 0
                ? { paddingBottom: keyboardHeight }
                : null,
            ]}>
            <SafeAreaView
              edges={['bottom']}
              style={[styles.bankSheet, { backgroundColor: theme.card }]}>
            <View style={styles.headerRow}>
              <Pressable onPress={() => setBankPickerVisible(false)} hitSlop={8}>
                <SymbolView
                  name={{ ios: 'xmark', android: 'close', web: 'close' }}
                  size={18}
                  tintColor={theme.text}
                />
              </Pressable>
              <ThemedText type="sectionTitle" themeColor="text">
                Select Nigerian Bank
              </ThemedText>
              <View style={styles.headerSpacer} />
            </View>

            <View
              style={[
                styles.inputBox,
                {
                  backgroundColor: theme.primaryTint,
                  borderColor: theme.primaryBorder,
                },
              ]}>
              <TextInput
                value={bankQuery}
                onChangeText={setBankQuery}
                placeholder="Search bank name..."
                placeholderTextColor={theme.textPlaceholder}
                style={[styles.input, { color: theme.text }]}
              />
            </View>

            <FlatList
              data={filteredBanks}
              keyExtractor={(item) => `${item.code}-${item.slug}`}
              keyboardShouldPersistTaps="handled"
              ItemSeparatorComponent={() => (
                <View style={[styles.separator, { backgroundColor: theme.divider }]} />
              )}
              renderItem={({ item }) => {
                const isSelected = selectedBank?.code === item.code;
                return (
                  <Pressable
                    onPress={() => handleBankSelect(item)}
                    style={styles.bankListRow}>
                    <ThemedText
                      type="small"
                      themeColor={isSelected ? 'primary' : 'text'}
                      style={styles.selectText}>
                      {item.name}
                    </ThemedText>
                    {isSelected ? (
                      <SymbolView
                        name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                        size={16}
                        tintColor={theme.primary}
                      />
                    ) : null}
                  </Pressable>
                );
              }}
            />
            </SafeAreaView>
          </KeyboardAvoidingView>
        </View>
      </Modal>

      <PaymentPinModal
        visible={pinVisible}
        onClose={() => setPinVisible(false)}
        onConfirm={handlePinConfirmed}
      />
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
  keyboardWrap: {
    maxHeight: '88%',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
    gap: Spacing.three,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSpacer: {
    width: 20,
  },
  toggleBar: {
    flexDirection: 'row',
    borderRadius: 999,
    padding: Spacing.one,
    gap: Spacing.one,
  },
  togglePill: {
    flex: 1,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    gap: Spacing.three,
    paddingBottom: Spacing.two,
  },
  card: {
    borderRadius: 18,
    padding: Spacing.three,
    gap: Spacing.two + 2,
  },
  sourceRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  sourceChip: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    padding: Spacing.two + 2,
    gap: 2,
  },
  selectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    height: 50,
    gap: Spacing.two,
  },
  selectText: {
    flex: 1,
  },
  inputBox: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    height: 50,
    justifyContent: 'center',
  },
  input: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
  },
  verifyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  rewardStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 2,
  },
  destinationBlock: {
    gap: Spacing.two,
  },
  bankCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  initialsBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankCopy: {
    flex: 1,
    gap: Spacing.half,
  },
  cashoutBtn: {
    marginTop: Spacing.one,
  },
  bankKeyboardWrap: {
    maxHeight: '80%',
  },
  bankSheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
    gap: Spacing.three,
  },
  separator: {
    height: 1,
  },
  bankListRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.three,
    gap: Spacing.two,
  },
});
