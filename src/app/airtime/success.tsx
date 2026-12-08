import { useLocalSearchParams } from 'expo-router';

import { NetworkBadge, type NetworkId } from '@/components/airtime/network-badge';
import { PaymentSuccessView } from '@/components/bills/payment-success-view';

export default function AirtimeSuccessScreen() {
  const params = useLocalSearchParams<{
    amount?: string;
    phoneNumber?: string;
    networkId?: string;
  }>();

  const amount = params.amount ?? '1000';
  const phoneNumber = params.phoneNumber ?? '07011079676';
  const networkId = (params.networkId as NetworkId) ?? 'airtel';

  return (
    <PaymentSuccessView
      subtitle={'Your Airtime has been\npaid successfully'}
      productLabel="Product Name:"
      productValue="Airtime"
      productIcon={<NetworkBadge networkId={networkId} size={22} />}
      recipientLabel="Recipient Mobile:"
      recipientValue={phoneNumber}
      amount={amount}
      cashbackBadge={'\u20A6100'}
      cashbackBannerTitle={'You Earned \u20A62.00 Cashback'}
      shareMessage={`YoData Airtime Receipt\nAmount: \u20A6${amount}\nRecipient: ${phoneNumber}\nReference: YDS4272452752G`}
    />
  );
}
