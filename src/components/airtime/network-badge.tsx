import { Image, type ImageSource } from 'expo-image';

export type NetworkId = 'mtn' | 'airtel' | '9mobile' | 'glo';

export type NetworkInfo = {
  id: NetworkId;
  label: string;
  displayName: string;
  image: ImageSource;
};

export const NETWORKS: NetworkInfo[] = [
  {
    id: 'mtn',
    label: 'MTN',
    displayName: 'MTN',
    image: require('@/assets/images/Group 21.png'),
  },
  {
    id: 'airtel',
    label: 'AIRTEL',
    displayName: 'Airtel',
    image: require('@/assets/images/Rectangle 42233.png'),
  },
  {
    id: '9mobile',
    label: '9MOBILE',
    displayName: '9mobile',
    image: require('@/assets/images/Rectangle 42234.png'),
  },
  {
    id: 'glo',
    label: 'GLO',
    displayName: 'Glo',
    image: require('@/assets/images/Rectangle 42235.png'),
  },
];

type NetworkBadgeProps = {
  networkId: NetworkId;
  size?: number;
};

export function NetworkBadge({ networkId, size = 34 }: NetworkBadgeProps) {
  const network = NETWORKS.find((n) => n.id === networkId) ?? NETWORKS[0];

  return (
    <Image
      source={network.image}
      style={{ width: size, height: size }}
      contentFit="contain"
    />
  );
}
