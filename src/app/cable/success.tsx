import { useLocalSearchParams } from 'expo-router';

import { PaymentSuccessView } from '@/components/bills/payment-success-view';
import { ProviderSunIcon } from '@/components/bills/provider-sun-icon';

export default function CableSuccessScreen() {
  const params = useLocalSearchParams<{
    providerName?: string;
    smartcardNumber?: string;
    amount?: string;
  }>();

  const providerName = params.providerName ?? 'DSTV';
  const smartcardNumber = params.smartcardNumber ?? '12345678910';
  const amount = params.amount ?? '1000';

  return (
    <PaymentSuccessView
      subtitle={'Your Cable subscription has\nbeen paid successfully'}
      productLabel="Service Provider"
      productValue={providerName}
      productIcon={<ProviderSunIcon size={22} />}
      recipientLabel="Smartcard/IUC Number"
      recipientValue={smartcardNumber}
      amount={amount}
      cashbackBadge={'\u20A60.1'}
      cashbackBannerTitle={'You Earned \u20A61.00 Cashback'}
      shareMessage={`YoData Cable Receipt\nProvider: ${providerName}\nSmartcard: ${smartcardNumber}\nAmount: \u20A6${amount}\nReference: YDS4272452752G`}
    />
  );
}

