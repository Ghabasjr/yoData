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
import {
  NetworkBadge,
  NETWORKS,
  type NetworkId,
} from '@/components/airtime/network-badge';
import { PaymentPinModal } from '@/components/airtime/payment-pin-modal';
import { BillConfirmModal } from '@/components/bills/bill-confirm-modal';
import { PromoCarousel } from '@/components/bills/promo-carousel';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { FontFamily, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const CONVERSION_RATE = 0.85;
const QUICK_AMOUNTS = ['500', '1000', '2000', '5000', '10000', '20000'];

export default function Airtime2CashScreen() {
  const theme = useTheme();
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkId>('mtn');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [beneficiariesVisible, setBeneficiariesVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [pinVisible, setPinVisible] = useState(false);

  const numericAmount = Number(amount.replace(/[^0-9.]/g, '')) || 0;
  const walletReceive = numericAmount * CONVERSION_RATE;

  const handleSelectBeneficiary = (beneficiary: Beneficiary) => {
    setPhoneNumber(beneficiary.phone.replace(/\s+/g, ''));
    setSelectedNetwork(beneficiary.networkId);
    Toast.success('Sender number selected', 'top');
  };

  const handleProceed = () => {
    const cleanPhone = phoneNumber.replace(/\s+/g, '');
    if (cleanPhone.length < 10) {
      Toast.error('Please enter a valid sender phone number', 'top');
      return;
    }
    if (numericAmount < 500) {
      Toast.error('Minimum Airtime2Cash amount is \u20A6500', 'top');
      return;
    }
    setConfirmVisible(true);
  };

  const handleConfirmDetails = () => {
    setConfirmVisible(false);
    setPinVisible(true);
  };

  const handlePinConfirmed = () => {
    setPinVisible(false);
    Toast.success('Airtime2Cash conversion submitted!', 'top');
    router.replace({
      pathname: '/airtime2cash/success',
      params: {
        amount: String(numericAmount),
        payout: walletReceive.toFixed(2),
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
              Airtime2Cash
            </ThemedText>
            <Pressable onPress={() => router.push('/(tabs)/history')} hitSlop={8}>
              <ThemedText type="linkPrimary">History</ThemedText>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <View style={[styles.networkWrapper, { backgroundColor: theme.card }]}>
              <PromoCarousel service="airtime2cash" />

              <View style={styles.networkBody}>
                <View style={styles.sectionHeaderRow}>
                  <ThemedText type="small" themeColor="textSecondary">
                    Select Network
                  </ThemedText>
                  <Pressable
                    onPress={() =>
                      Toast.info('Select the network of the airtime to convert', 'top')
                    }
                    hitSlop={6}>
                    <ThemedText type="linkPrimary">How it works?</ThemedText>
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

            <View style={[styles.formCard, { backgroundColor: theme.card }]}>
              <View style={styles.sectionHeaderRow}>
                <ThemedText type="small" themeColor="textSecondary">
                  Sender phone number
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
                Airtime Amount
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
                  placeholder={'\u20A61,000'}
                  placeholderTextColor={theme.textPlaceholder}
                  keyboardType="numeric"
                  style={[styles.textInput, { color: theme.text }]}
                />
              </View>

              {numericAmount > 0 ? (
                <View style={styles.rewardPreview}>
                  <ThemedText type="caption" themeColor="primary" style={styles.centeredText}>
                    {`You'll receive \u20A6${walletReceive.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })} in Wallet \u2022 85% rate`}
                  </ThemedText>
                </View>
              ) : null}

              <View style={styles.amountGrid}>
                {QUICK_AMOUNTS.map((preset) => {
                  const isSelected = amount === preset;
                  const payout = Number(preset) * CONVERSION_RATE;
                  return (
                    <Pressable
                      key={preset}
                      onPress={() => setAmount(preset)}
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
                        {`\u20A6${Number(preset).toLocaleString()}`}
                      </ThemedText>
                      <ThemedText
                        type="caption"
                        themeColor={isSelected ? 'onPrimaryMuted' : 'primary'}
                        style={styles.centeredText}>
                        {`Get \u20A6${payout.toLocaleString()}`}
                      </ThemedText>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <PrimaryButton label="Proceed To Convert" onPress={handleProceed} />

            <View style={styles.securityFooter}>
              <SymbolView
                name={{ ios: 'checkmark.shield', android: 'verified_user', web: 'verified_user' }}
                size={16}
                tintColor={theme.primary}
              />
              <ThemedText type="caption" themeColor="textSecondary">
                Instant wallet credit upon verification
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

      <BillConfirmModal
        visible={confirmVisible}
        heading={`\u20A6${numericAmount.toLocaleString()}`}
        productLabel="Product Name:"
        productValue="Airtime2Cash"
        productIcon={<NetworkBadge networkId={selectedNetwork} size={22} />}
        recipientLabel="Sender Mobile:"
        recipientValue={phoneNumber || '07011079676'}
        amount={String(numericAmount || 1000)}
        cashbackEarn={`\u20A6${walletReceive.toLocaleString()} Wallet`}
        showRewardBalance
        onClose={() => setConfirmVisible(false)}
        onProceed={handleConfirmDetails}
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
  contactIcon: { width: 24, height: 24 },
  amountLabel: { marginTop: Spacing.one },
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
  pressed: { opacity: 0.85 },
});

