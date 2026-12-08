import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from 'toastify-react-native';

import {
  BeneficiariesModal,
  type Beneficiary,
} from '@/components/airtime/beneficiaries-modal';
import { ConfirmPaymentModal } from '@/components/airtime/confirm-payment-modal';
import {
  NetworkBadge,
  NETWORKS,
  type NetworkId,
} from '@/components/airtime/network-badge';
import { PaymentPinModal } from '@/components/airtime/payment-pin-modal';
import { PromoCarousel } from '@/components/bills/promo-carousel';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import {
  AIRTIME_QUICK_AMOUNTS,
  calculateCashback,
  CASHBACK_RATES,
} from '@/constants/rewards';
import { FontFamily, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function AirtimeScreen() {
  const theme = useTheme();
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkId>('mtn');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [beneficiariesVisible, setBeneficiariesVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [pinVisible, setPinVisible] = useState(false);

  const handleSelectBeneficiary = (beneficiary: Beneficiary) => {
    setPhoneNumber(beneficiary.phone.replace(/\s+/g, ''));
    setSelectedNetwork(beneficiary.networkId);
    Toast.success('Beneficiary selected', 'top');
  };

  const handleProceed = () => {
    const cleanPhone = phoneNumber.replace(/\s+/g, '');
    const numericAmount = Number(amount.replace(/[^0-9.]/g, ''));
    if (cleanPhone.length < 10) {
      Toast.error('Please enter a valid phone number', 'top');
      return;
    }
    if (!numericAmount || numericAmount <= 0) {
      Toast.error('Please enter a valid airtime amount', 'top');
      return;
    }
    setConfirmVisible(true);
  };

  const handleConfirmPaymentDetails = () => {
    setConfirmVisible(false);
    setPinVisible(true);
  };

  const handlePinConfirmed = () => {
    setPinVisible(false);
    Toast.success('Airtime purchase successful!', 'top');
    router.replace({
      pathname: '/airtime/success',
      params: {
        amount: amount.trim() || '1000',
        phoneNumber: phoneNumber.trim() || '07011079676',
        networkId: selectedNetwork,
      },
    });
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.screenSurface }]}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.contentWrapper}>
          {/* Header */}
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
              Airtime
            </ThemedText>
            <Pressable onPress={() => router.push('/(tabs)/history')} hitSlop={8}>
              <ThemedText type="linkPrimary">History</ThemedText>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            {/* Promo + Network Selector Card */}
            <View style={[styles.networkWrapper, { backgroundColor: theme.card }]}>
              <PromoCarousel service="airtime" />

              <View style={styles.networkBody}>
                <View style={styles.sectionHeaderRow}>
                  <ThemedText type="small" themeColor="textSecondary">
                    Select Network
                  </ThemedText>
                  <Pressable
                    onPress={() =>
                      Toast.info('Select the recipient mobile network', 'top')
                    }
                    hitSlop={6}>
                    <ThemedText type="linkPrimary">Which Network?</ThemedText>
                  </Pressable>
                </View>

                <View style={styles.networkGrid}>
                  {NETWORKS.map((network) => {
                    const isSelected = selectedNetwork === network.id;
                    return (
                      <Pressable
                        key={network.id}
                        onPress={() => setSelectedNetwork(network.id)}
                        style={({ pressed }) => [
                          styles.networkTile,
                          {
                            backgroundColor: isSelected ? theme.primary : theme.primaryTint,
                          },
                          pressed && styles.pressed,
                        ]}>
                        <View style={styles.networkBadgeBox}>
                          <NetworkBadge networkId={network.id} size={36} />
                        </View>
                        <ThemedText
                          type="caption"
                          themeColor={isSelected ? 'onPrimary' : 'text'}
                          style={styles.networkLabel}>
                          {network.label}
                        </ThemedText>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            </View>

            {/* Phone & Amount Card */}
            <View style={[styles.formCard, { backgroundColor: theme.card }]}>
              <View style={styles.sectionHeaderRow}>
                <ThemedText type="small" themeColor="textSecondary">
                  Enter phone number
                </ThemedText>
                <Pressable
                  onPress={() => setBeneficiariesVisible(true)}
                  style={styles.beneficiaryLink}
                  hitSlop={6}>
                  <ThemedText type="linkPrimary">See Beneficiaries</ThemedText>
                  <SymbolView
                    name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
                    size={12}
                    tintColor={theme.primary}
                  />
                </Pressable>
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
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  placeholder="0801 000 0000"
                  placeholderTextColor={theme.textPlaceholder}
                  keyboardType="phone-pad"
                  style={[styles.textInput, { color: theme.text }]}
                />
                <Pressable
                  onPress={() => setBeneficiariesVisible(true)}
                  hitSlop={8}
                  accessibilityLabel="Pick from beneficiaries">
                  <Image
                    source={require('@/assets/images/contact-01.png')}
                    style={styles.contactIcon}
                    contentFit="contain"
                  />
                </Pressable>
              </View>

              <ThemedText type="small" themeColor="textSecondary" style={styles.amountLabel}>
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
                  style={[styles.textInput, { color: theme.text }]}
                />
              </View>

              {Number(amount) > 0 ? (
                <View style={styles.rewardPreview}>
                  <ThemedText type="caption" themeColor="primary" style={styles.centeredText}>
                    {`You'll receive \u20A6${Number(amount).toLocaleString()} Airtime \u2022 ${calculateCashback(Number(amount), CASHBACK_RATES.airtime)} Cashback`}
                  </ThemedText>
                </View>
              ) : null}

              <View style={styles.amountGrid}>
                {AIRTIME_QUICK_AMOUNTS.map((item) => {
                  const isSelected = amount === item.amount;
                  return (
                    <Pressable
                      key={item.amount}
                      onPress={() => setAmount(item.amount)}
                      style={({ pressed }) => [
                        styles.amountChip,
                        {
                          backgroundColor: isSelected ? theme.primary : theme.primaryTint,
                        },
                        pressed && styles.pressed,
                      ]}>
                      <ThemedText
                        type="sectionTitle"
                        themeColor={isSelected ? 'onPrimary' : 'text'}
                        style={styles.centeredText}>
                        {`\u20A6${item.amount}`}
                      </ThemedText>
                      <ThemedText
                        type="caption"
                        themeColor={isSelected ? 'onPrimaryMuted' : 'primary'}
                        style={styles.centeredText}>
                        {item.cashback}
                      </ThemedText>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <PrimaryButton label="Proceed To Pay" onPress={handleProceed} />

            <View style={styles.securityFooter}>
              <SymbolView
                name={{ ios: 'checkmark.shield', android: 'verified_user', web: 'verified_user' }}
                size={16}
                tintColor={theme.primary}
              />
              <ThemedText type="caption" themeColor="textSecondary">
                Your Payment is secure &amp; protected
              </ThemedText>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>

      <BeneficiariesModal
        visible={beneficiariesVisible}
        onClose={() => setBeneficiariesVisible(false)}
        onSelect={handleSelectBeneficiary}
      />

      <ConfirmPaymentModal
        visible={confirmVisible}
        amount={amount || '1000'}
        phoneNumber={phoneNumber || '07011079676'}
        networkId={selectedNetwork}
        onClose={() => setConfirmVisible(false)}
        onProceed={handleConfirmPaymentDetails}
      />

      <PaymentPinModal
        visible={pinVisible}
        onClose={() => setPinVisible(false)}
        onConfirm={handlePinConfirmed}
      />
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
    paddingVertical: Spacing.two,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 36,
    height: 36,
  },
  scrollContent: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.one,
    paddingBottom: Spacing.four,
    gap: Spacing.three,
  },
  networkWrapper: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  networkBody: {
    padding: Spacing.three,
    gap: Spacing.two + 2,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  networkGrid: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  networkTile: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: Spacing.two + 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one + 2,
  },
  networkBadgeBox: {
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  networkLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
  },
  formCard: {
    borderRadius: 20,
    padding: Spacing.three,
    gap: Spacing.two + 2,
  },
  beneficiaryLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.half,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    height: 52,
    gap: Spacing.two,
  },
  textInput: {
    flex: 1,
    fontFamily: FontFamily.medium,
    fontSize: 16,
    height: '100%',
  },
  contactIcon: {
    width: 24,
    height: 24,
  },
  amountLabel: {
    marginTop: Spacing.one,
  },
  rewardPreview: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.half,
  },
  centeredText: {
    textAlign: 'center',
  },
  amountGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  amountChip: {
    width: '31.5%',
    borderRadius: 12,
    paddingVertical: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.half,
  },
  securityFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.85,
  },
});

