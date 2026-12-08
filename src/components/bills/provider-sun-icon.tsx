import { Image } from 'expo-image';

type ProviderSunIconProps = {
  size?: number;
};

export function ProviderSunIcon({ size = 38 }: ProviderSunIconProps) {
  return (
    <Image
      source={require('@/assets/images/Ellipse 46.png')}
      style={{ width: size, height: size }}
      contentFit="contain"
    />
  );
}
