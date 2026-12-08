import { useLocalSearchParams } from 'expo-router';

import { NetworkBadge, type NetworkId } from '@/components/airtime/network-badge';
import { PaymentSuccessView } from '@/components/bills/payment-success-view';
import { calculateCashback, CASHBACK_RATES } from '@/constants/rewards';

export default function DataSuccessScreen() {
  const params = useLocalSearchParams<{
    amount?: string;
    bundle?: string;
    phoneNumber?: string;
    networkId?: string;
  }>();

  const amount = params.amount ?? '1000';
  const bundle = params.bundle ?? '2GB';
  const phoneNumber = params.phoneNumber ?? '07011079676';
  const networkId = (params.networkId as NetworkId) ?? 'mtn';
  const cashback = calculateCashback(Number(amount) || 0, CASHBACK_RATES.data);

  return (
    <PaymentSuccessView
      subtitle={`Your ${bundle} Data bundle has\nbeen delivered successfully`}
      productLabel="Product Name:"
      productValue={`${bundle} Data`}
      productIcon={<NetworkBadge networkId={networkId} size={22} />}
      recipientLabel="Recipient Mobile:"
      recipientValue={phoneNumber}
      amount={amount}
      cashbackBadge={cashback}
      cashbackBannerTitle={`You Earned ${cashback} Cashback`}
      shareMessage={`YoData Data Receipt\nPlan: ${bundle}\nAmount: \u20A6${amount}\nRecipient: ${phoneNumber}\nReference: YDS4272452752G`}
    />
  );
}

