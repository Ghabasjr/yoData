import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { FontFamily, Fonts, ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?:
  | 'default'
  | 'hero'
  | 'title'
  | 'cardTitle'
  | 'sectionTitle'
  | 'amountHero'
  | 'amountMedium'
  | 'small'
  | 'smallBold'
  | 'caption'
  | 'label'
  | 'subtitle'
  | 'body'
  | 'button'
  | 'keypad'
  | 'otp'
  | 'link'
  | 'linkPrimary'
  | 'code';
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const resolvedColor = themeColor ?? (type === 'linkPrimary' ? 'primary' : 'text');

  return <Text style={[{ color: theme[resolvedColor] }, styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  caption: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  small: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    lineHeight: 19,
  },
  smallBold: {
    fontFamily: FontFamily.semiBold,
    fontSize: 10,
    lineHeight: 19,
  },
  label: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    lineHeight: 20,
  },
  default: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  body: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 23,
  },
  sectionTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 17,
    lineHeight: 24,
  },
  cardTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 17,
    lineHeight: 28,
  },
  amountMedium: {
    fontFamily: FontFamily.bold,
    fontSize: 26,
    lineHeight: 32,
  },
  amountHero: {
    fontFamily: FontFamily.bold,
    fontSize: 32,
    lineHeight: 38,
  },
  hero: {
    fontFamily: FontFamily.bold,
    fontSize: 34,
    lineHeight: 42,
    letterSpacing: -0.4,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: 48,
    lineHeight: 52,
  },
  subtitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 32,
    lineHeight: 44,
  },
  button: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    lineHeight: 22,
  },
  keypad: {
    fontFamily: FontFamily.semiBold,
    fontSize: 22,
    lineHeight: 28,
  },
  otp: {
    fontFamily: FontFamily.bold,
    fontSize: 22,
    lineHeight: 28,
  },
  link: {
    fontFamily: FontFamily.semiBold,
    lineHeight: 22,
    fontSize: 14,
  },
  linkPrimary: {
    fontFamily: FontFamily.semiBold,
    lineHeight: 22,
    fontSize: 12,
  },
  code: {
    fontFamily: Fonts.mono,
    fontWeight: Platform.select({ android: 700 }) ?? 500,
    fontSize: 12,
  },
});
