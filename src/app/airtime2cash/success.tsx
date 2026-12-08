import { useLocalSearchParams } from 'expo-router';

import { NetworkBadge, type NetworkId } from '@/components/airtime/network-badge';
import { PaymentSuccessView } from '@/components/bills/payment-success-view';

export default function Airtime2CashSuccessScreen() {
  const params = useLocalSearchParams<{
    amount?: string;
    payout?: string;
    phoneNumber?: string;
    networkId?: string;
  }>();

  const amount = params.amount ?? '1000';
  const payout = params.payout ?? '850.00';
  const phoneNumber = params.phoneNumber ?? '07011079676';
  const networkId = (params.networkId as NetworkId) ?? 'mtn';

  return (
    <PaymentSuccessView
      subtitle={'Your Airtime2Cash request has\nbeen submitted successfully'}
      productLabel="Product Name:"
      productValue="Airtime2Cash"
      productIcon={<NetworkBadge networkId={networkId} size={22} />}
      recipientLabel="Sender Mobile:"
      recipientValue={phoneNumber}
      amount={amount}
      cashbackBadge={`\u20A6${payout}`}
      cashbackBannerTitle={`\u20A6${payout} Credited to Wallet`}
      shareMessage={`YoData Airtime2Cash Receipt\nAmount: \u20A6${amount}\nWallet Credit: \u20A6${payout}\nSender: ${phoneNumber}\nReference: YDS4272452752G`}
    />
  );
}

