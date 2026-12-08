import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ToastVariant = 'success' | 'error' | 'info' | 'warn';

type ToastRenderProps = {
  text1?: string;
  text2?: string;
  hide?: () => void;
};

function YoDataToast({
  variant,
  text1,
  text2,
  hide,
}: ToastRenderProps & { variant: ToastVariant }) {
  const theme = useTheme();

  const accentMap: Record<ToastVariant, ThemeColor> = {
    success: 'success',
    error: 'danger',
    info: 'primary',
    warn: 'warning',
  };

  const iconMap: Record<
    ToastVariant,
    { ios: string; android: string; web: string }
  > = {
    success: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
    error: { ios: 'exclamationmark.circle.fill', android: 'error', web: 'error' },
    info: { ios: 'info.circle.fill', android: 'info', web: 'info' },
    warn: { ios: 'exclamationmark.triangle.fill', android: 'warning', web: 'warning' },
  };

  const accentColor = theme[accentMap[variant]];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.card,
          borderColor: theme.cardBorder,
          borderLeftColor: accentColor,
          shadowColor: theme.shadow,
        },
      ]}>
      <SymbolView
        name={iconMap[variant] as never}
        size={22}
        tintColor={accentColor}
      />
      <View style={styles.textWrap}>
        {text1 ? (
          <ThemedText type="smallBold" themeColor="text">
            {text1}
          </ThemedText>
        ) : null}
        {text2 ? (
          <ThemedText type="caption" themeColor="textSecondary">
            {text2}
          </ThemedText>
        ) : null}
      </View>
      <Pressable onPress={hide} hitSlop={8} accessibilityLabel="Dismiss notification">
        <SymbolView
          name={{ ios: 'xmark', android: 'close', web: 'close' }}
          size={16}
          tintColor={theme.textSecondary}
        />
      </Pressable>
    </View>
  );
}

export const toastConfig = {
  success: (props: ToastRenderProps) => <YoDataToast variant="success" {...props} />,
  error: (props: ToastRenderProps) => <YoDataToast variant="error" {...props} />,
  info: (props: ToastRenderProps) => <YoDataToast variant="info" {...props} />,
  warn: (props: ToastRenderProps) => <YoDataToast variant="warn" {...props} />,
};

const styles = StyleSheet.create({
  container: {
    width: '92%',
    maxWidth: 460,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    borderRadius: 14,
    borderWidth: 1,
    borderLeftWidth: 4,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 6,
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
});

