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
import { PaymentPinModal } from '@/components/airtime/payment-pin-modal';
import { BillConfirmModal } from '@/components/bills/bill-confirm-modal';
import { PromoCarousel } from '@/components/bills/promo-carousel';
import {
  ELECTRICITY_PROVIDERS,
  type ElectricityProvider,
  ElectricityProviderModal,
} from '@/components/bills/electricity-provider-modal';
import { ProviderSunIcon } from '@/components/bills/provider-sun-icon';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { FontFamily, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const QUICK_AMOUNTS = [
  { amount: '100', cashback: '\u20A60.45 Cashback' },
  { amount: '200', cashback: '\u20A60.45 Cashback' },
  { amount: '300', cashback: '\u20A60.45 Cashback' },
  { amount: '500', cashback: '\u20A60.45 Cashback' },
  { amount: '1000', cashback: '\u20A60.45 Cashback' },
  { amount: '2000', cashback: '\u20A60.45 Cashback' },
];

export default function ElectricityScreen() {
  const theme = useTheme();
  const [provider, setProvider] = useState<ElectricityProvider>(ELECTRICITY_PROVIDERS[2]);
  const [meterType, setMeterType] = useState<'Prepaid' | 'Postpaid'>('Prepaid');
  const [meterNumber, setMeterNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [providerVisible, setProviderVisible] = useState(false);
  const [beneficiariesVisible, setBeneficiariesVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [pinVisible, setPinVisible] = useState(false);

  const handleSelectBeneficiary = (beneficiary: Beneficiary) => {
    setMeterNumber(beneficiary.phone.replace(/\s+/g, ''));
    Toast.success('Beneficiary meter selected', 'top');
  };

  const handleProceed = () => {
    const cleanMeter = meterNumber.replace(/\s+/g, '');
    const numericAmount = Number(amount.replace(/[^0-9.]/g, ''));
    if (cleanMeter.length < 8) {
      Toast.error('Please enter a valid meter number', 'top');
      return;
    }
    if (!numericAmount || numericAmount <= 0) {
      Toast.error('Please enter a valid amount', 'top');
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
    Toast.success('Electricity bill payment successful!', 'top');
    router.replace({
      pathname: '/electricity/success',
      params: {
        providerName: provider.name,
        meterNumber: meterNumber.trim() || '12345678910',
        amount: amount.trim() || '1000',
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
              Electricity Subscription
            </ThemedText>
            <Pressable onPress={() => router.push('/(tabs)/history')} hitSlop={8}>
              <ThemedText type="linkPrimary">History</ThemedText>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <PromoCarousel service="electricity" />
            <View style={styles.providerSection}>
              <ThemedText type="small" themeColor="textSecondary">
                Select Service Provider
              </ThemedText>
              <Pressable
                onPress={() => setProviderVisible(true)}
                style={({ pressed }) => [
                  styles.providerBanner,
                  { backgroundColor: theme.primary },
                  pressed && styles.pressed,
                ]}>
                <ProviderSunIcon size={44} />
                <View style={styles.providerCopy}>
                  <ThemedText type="label" themeColor="onPrimary" numberOfLines={2}>
                    {`${provider.name}\n${meterType}`}
                  </ThemedText>
                </View>
                <SymbolView
                  name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
                  size={16}
                  tintColor={theme.onPrimary}
                />
              </Pressable>
            </View>

            <View style={styles.meterTypeRow}>
              {(['Prepaid', 'Postpaid'] as const).map((type) => {
                const isSelected = meterType === type;
                return (
                  <Pressable
                    key={type}
                    onPress={() => setMeterType(type)}
                    style={({ pressed }) => [
                      styles.meterTypeButton,
                      {
                        backgroundColor: theme.card,
                        borderColor: isSelected ? theme.primary : 'transparent',
                      },
                      pressed && styles.pressed,
                    ]}>
                    <ThemedText
                      type="label"
                      themeColor={isSelected ? 'primary' : 'text'}>
                      {type}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>

            <View style={[styles.formCard, { backgroundColor: theme.card }]}>
              <View style={styles.sectionHeaderRow}>
                <ThemedText type="small" themeColor="textSecondary">
                  Meter Number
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
                  value={meterNumber}
                  onChangeText={(text) => setMeterNumber(text.replace(/[^0-9]/g, ''))}
                  placeholder="Enter Meter Number"
                  placeholderTextColor={theme.textPlaceholder}
                  keyboardType="number-pad"
                  style={[styles.textInput, { color: theme.text }]}
                />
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

              <View style={styles.amountGrid}>
                {QUICK_AMOUNTS.map((item) => {
                  const isSelected = amount === item.amount;
                  const formatted = Number(item.amount).toLocaleString();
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
                        themeColor={isSelected ? 'onPrimary' : 'text'}>
                        {`\u20A6${formatted}`}
                      </ThemedText>
                      <ThemedText
                        type="caption"
                        themeColor={isSelected ? 'onPrimaryMuted' : 'primary'}
                        style={styles.cashbackText}>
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

      <ElectricityProviderModal
        visible={providerVisible}
        selectedId={provider.id}
        onClose={() => setProviderVisible(false)}
        onSelect={setProvider}
      />

      <BeneficiariesModal
        visible={beneficiariesVisible}
        onClose={() => setBeneficiariesVisible(false)}
        onSelect={handleSelectBeneficiary}
      />

      <BillConfirmModal
        visible={confirmVisible}
        heading="Electricity"
        productLabel="Service Provider"
        productValue={provider.name}
        productIcon={<ProviderSunIcon size={22} />}
        recipientLabel="Meter Number:"
        recipientValue={meterNumber || '07011079676'}
        amount={amount || '1000'}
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
  providerSection: {
    gap: Spacing.two,
  },
  providerBanner: {
    borderRadius: 16,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  providerCopy: {
    flex: 1,
  },
  meterTypeRow: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  meterTypeButton: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formCard: {
    borderRadius: 20,
    padding: Spacing.three,
    gap: Spacing.two + 2,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  },
  textInput: {
    flex: 1,
    fontFamily: FontFamily.medium,
    fontSize: 15,
    height: '100%',
  },
  amountLabel: {
    marginTop: Spacing.one,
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
  cashbackText: { fontSize: 9, lineHeight: 12, textAlign: 'center' },
  securityFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  pressed: { opacity: 0.85 },
});

