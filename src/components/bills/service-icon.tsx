import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { StyleSheet } from 'react-native';

import type { ServiceKind } from '@/constants/services';
import { useTheme } from '@/hooks/use-theme';

type ServiceIconProps = {
  kind: ServiceKind;
  size?: number;
};

export function ServiceIcon({ kind, size = 26 }: ServiceIconProps) {
  const theme = useTheme();

  if (kind === 'data') {
    return (
      <Image
        source={require('@/assets/images/Group 13.png')}
        style={[styles.png, { width: size, height: size }]}
        contentFit="contain"
      />
    );
  }

  if (kind === 'electricity') {
    return (
      <Image
        source={require('@/assets/images/Vector 390.png')}
        style={[styles.png, { width: size, height: size }]}
        contentFit="contain"
      />
    );
  }

  if (kind === 'reward') {
    return (
      <Image
        source={require('@/assets/images/gift.png')}
        style={[styles.png, { width: size, height: size }]}
        tintColor={theme.primary}
        contentFit="contain"
      />
    );
  }

  const symbolMap: Record<
    Exclude<ServiceKind, 'data' | 'electricity' | 'reward'>,
    { ios: string; android: string; web: string }
  > = {
    airtime: { ios: 'iphone', android: 'smartphone', web: 'smartphone' },
    cable: { ios: 'tv', android: 'tv', web: 'tv' },
    airtime2cash: {
      ios: 'arrow.triangle.2.circlepath',
      android: 'currency_exchange',
      web: 'currency_exchange',
    },
  };

  return (
    <SymbolView
      name={symbolMap[kind] as never}
      size={size}
      tintColor={theme.primary}
    />
  );
}

const styles = StyleSheet.create({
  png: {
    width: 26,
    height: 26,
  },
});

