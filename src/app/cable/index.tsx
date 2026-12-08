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
import { ProviderSunIcon } from '@/components/bills/provider-sun-icon';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { FontFamily, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type CableProviderId = 'dstv' | 'gotv' | 'startimes';

type CablePackage = {
  id: string;
  name: string;
  price: string;
  amount: string;
};

const CABLE_PROVIDERS: { id: CableProviderId; label: string; displayName: string }[] = [
  { id: 'dstv', label: 'Dstv', displayName: 'DSTV' },
  { id: 'gotv', label: 'GOtv', displayName: 'GOtv' },
  { id: 'startimes', label: 'Startimes', displayName: 'Startimes' },
];

const PACKAGES_BY_PROVIDER: Record<CableProviderId, CablePackage[]> = {
  dstv: [
    { id: 'd1', name: 'DSTV Movie Bundle Add-on E36', price: '\u20A63,600', amount: '3600' },
    { id: 'd2', name: 'DSTV Great Wall', price: '\u20A63,600', amount: '3600' },
    { id: 'd3', name: 'DSTV Compact', price: '\u20A612,500', amount: '12500' },
    { id: 'd4', name: 'DSTV Confam', price: '\u20A69,300', amount: '9300' },
    { id: 'd5', name: 'DSTV Yanga', price: '\u20A65,100', amount: '5100' },
    { id: 'd6', name: 'DSTV Padi', price: '\u20A63,600', amount: '3600' },
  ],
  gotv: [
    { id: 'g1', name: 'GOtv Supa Plus', price: '\u20A615,700', amount: '15700' },
    { id: 'g2', name: 'GOtv Max', price: '\u20A67,200', amount: '7200' },
    { id: 'g3', name: 'GOtv Jolli', price: '\u20A64,850', amount: '4850' },
    { id: 'g4', name: 'GOtv Jinja', price: '\u20A63,300', amount: '3300' },
  ],
  startimes: [
    { id: 's1', name: 'StarTimes Super', price: '\u20A68,800', amount: '8800' },
    { id: 's2', name: 'StarTimes Classic', price: '\u20A65,500', amount: '5500' },
    { id: 's3', name: 'StarTimes Smart', price: '\u20A64,200', amount: '4200' },
    { id: 's4', name: 'StarTimes Basic', price: '\u20A63,300', amount: '3300' },
  ],
};

export default function CableScreen() {
  const theme = useTheme();
  const [providerId, setProviderId] = useState<CableProviderId>('dstv');
  const [smartcardNumber, setSmartcardNumber] = useState('');
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    PACKAGES_BY_PROVIDER.dstv[0].id
  );
  const [beneficiariesVisible, setBeneficiariesVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [pinVisible, setPinVisible] = useState(false);

  const packages = PACKAGES_BY_PROVIDER[providerId];
  const selectedPackage = packages.find((p) => p.id === selectedPackageId) ?? packages[0];
  const providerDisplay =
    CABLE_PROVIDERS.find((p) => p.id === providerId)?.displayName ?? 'DSTV';

  const handleSelectProvider = (id: CableProviderId) => {
    setProviderId(id);
    setSelectedPackageId(PACKAGES_BY_PROVIDER[id][0].id);
  };

  const handleSelectBeneficiary = (beneficiary: Beneficiary) => {
    setSmartcardNumber(beneficiary.phone.replace(/\s+/g, ''));
    Toast.success('Smartcard/IUC number selected', 'top');
  };

  const handleProceed = () => {
    const cleanCard = smartcardNumber.replace(/\s+/g, '');
    if (cleanCard.length < 8) {
      Toast.error('Please enter a valid smartcard or IUC number', 'top');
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
    Toast.success('Cable subscription successful!', 'top');
    router.replace({
      pathname: '/cable/success',
      params: {
        providerName: providerDisplay,
        smartcardNumber: smartcardNumber.trim() || '12345678910',
        amount: selectedPackage.amount,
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
              Cable Service
            </ThemedText>
            <View style={styles.headerSpacer} />
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <PromoCarousel service="cable" />
            {/* Provider Selector Card */}
            <View style={[styles.card, { backgroundColor: theme.card }]}>
              <ThemedText type="small" themeColor="textSecondary">
                Select Service Provider
              </ThemedText>
              <View style={styles.providerRow}>
                {CABLE_PROVIDERS.map((provider) => {
                  const isSelected = provider.id === providerId;
                  return (
                    <Pressable
                      key={provider.id}
                      onPress={() => handleSelectProvider(provider.id)}
                      style={({ pressed }) => [
                        styles.providerButton,
                        {
                          backgroundColor: isSelected ? theme.primary : theme.primaryTint,
                          borderColor: isSelected ? theme.primary : theme.primaryBorder,
                        },
                        pressed && styles.pressed,
                      ]}>
                      <ThemedText
                        type="smallBold"
                        themeColor={isSelected ? 'onPrimary' : 'text'}>
                        {provider.label}
                      </ThemedText>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Smartcard / IUC Card */}
            <View style={[styles.card, { backgroundColor: theme.card }]}>
              <View style={styles.sectionHeaderRow}>
                <ThemedText type="small" themeColor="textSecondary">
                  Smartcard/IUC Number
                </ThemedText>
                <Pressable
                  onPress={() => setBeneficiariesVisible(true)}
                  style={styles.beneficiaryLink}
                  hitSlop={6}>
                  <ThemedText type="linkPrimary" style={styles.beneficiaryText}>See Beneficiaries</ThemedText>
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
                  value={smartcardNumber}
                  onChangeText={(text) => setSmartcardNumber(text.replace(/[^0-9]/g, ''))}
                  placeholder="Enter smartcard or IUC"
                  placeholderTextColor={theme.textPlaceholder}
                  keyboardType="number-pad"
                  style={[styles.textInput, { color: theme.text }]}
                />
              </View>
            </View>

            {/* Package Selector Card */}
            <View style={[styles.card, { backgroundColor: theme.card }]}>
              <ThemedText type="label" themeColor="text">
                Select Package
              </ThemedText>

              <View style={styles.packageList}>
                {packages.map((pkg) => {
                  const isSelected = pkg.id === selectedPackage.id;
                  return (
                    <Pressable
                      key={pkg.id}
                      onPress={() => setSelectedPackageId(pkg.id)}
                      style={({ pressed }) => [
                        styles.packageRow,
                        { borderColor: theme.cardBorder },
                        pressed && styles.pressed,
                      ]}>
                      <View
                        style={[
                          styles.radio,
                          {
                            borderColor: isSelected ? theme.primary : theme.primaryBorder,
                            backgroundColor: isSelected ? theme.primary : 'transparent',
                          },
                        ]}>
                        {isSelected ? (
                          <SymbolView
                            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                            size={12}
                            tintColor={theme.onPrimary}
                          />
                        ) : null}
                      </View>
                      <ThemedText type="small" themeColor="text" style={styles.packageName}>
                        {pkg.name}
                      </ThemedText>
                      <ThemedText type="smallBold" themeColor="primary">
                        {pkg.price}
                      </ThemedText>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          <View style={[styles.stickyFooter, { backgroundColor: theme.card }]}>
            <PrimaryButton label="Proceed To Pay" onPress={handleProceed} />
          </View>
        </View>
      </SafeAreaView>

      <BeneficiariesModal
        visible={beneficiariesVisible}
        onClose={() => setBeneficiariesVisible(false)}
        onSelect={handleSelectBeneficiary}
      />

      <BillConfirmModal
        visible={confirmVisible}
        heading="Cable"
        productLabel="Service Provider:"
        productValue={providerDisplay}
        productIcon={<ProviderSunIcon size={22} />}
        recipientLabel="Smartcard/IUC Number:"
        recipientValue={smartcardNumber || '07011079676'}
        amount={selectedPackage.amount}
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
  headerSpacer: { width: 36 },
  scrollContent: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.one,
    paddingBottom: Spacing.four,
    gap: Spacing.three,
  },
  card: {
    borderRadius: 18,
    padding: Spacing.three,
    gap: Spacing.two + 2,
  },
  providerRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  providerButton: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
  beneficiaryText: { fontSize: 12, lineHeight: 19 },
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
    fontSize: 13,
    height: '100%',
  },
  packageList: {
    gap: Spacing.two,
  },
  packageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  packageName: {
    flex: 1,
  },
  stickyFooter: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  pressed: { opacity: 0.85 },
});

