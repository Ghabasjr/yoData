import { useLocalSearchParams } from 'expo-router';

import { PaymentSuccessView } from '@/components/bills/payment-success-view';
import { ProviderSunIcon } from '@/components/bills/provider-sun-icon';

export default function ElectricitySuccessScreen() {
  const params = useLocalSearchParams<{
    providerName?: string;
    meterNumber?: string;
    amount?: string;
  }>();

  const providerName = params.providerName ?? 'Ikeja Electricity';
  const meterNumber = params.meterNumber ?? '12345678910';
  const amount = params.amount ?? '1000';

  return (
    <PaymentSuccessView
      subtitle={'Your Electricity bills has been\npaid successfully'}
      productLabel="Service Provider"
      productValue={providerName}
      productIcon={<ProviderSunIcon size={22} />}
      recipientLabel="Meter Number:"
      recipientValue={meterNumber}
      amount={amount}
      cashbackBadge={'\u20A6100'}
      cashbackBannerTitle={'You Earned \u20A62.00 Cashback'}
      shareMessage={`YoData Electricity Receipt\nProvider: ${providerName}\nMeter: ${meterNumber}\nAmount: \u20A6${amount}\nReference: YDS4272452752G`}
    />
  );
}

