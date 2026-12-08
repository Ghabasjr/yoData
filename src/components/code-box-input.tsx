import { type ComponentRef, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type CodeBoxInputProps = {
  length: 4 | 6;
  value: string;
  onChangeText?: (value: string) => void;
  masked?: boolean;
  readOnly?: boolean;
  accessibilityLabel?: string;
};

export function CodeBoxInput({
  length,
  value,
  onChangeText,
  masked = false,
  readOnly = false,
  accessibilityLabel,
}: CodeBoxInputProps) {
  const theme = useTheme();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [isFocused, setIsFocused] = useState(false);

  const handlePress = () => {
    if (!readOnly) {
      inputRef.current?.focus();
    }
  };

  return (
    <Pressable onPress={handlePress} style={styles.wrapper} accessibilityLabel={accessibilityLabel}>
      {!readOnly ? (
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={(text) => {
            const digitsOnly = text.replace(/\D/g, '').slice(0, length);
            onChangeText?.(digitsOnly);
          }}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          maxLength={length}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={styles.hiddenInput}
          caretHidden
        />
      ) : null}

      <View style={[styles.row, length === 4 ? styles.rowFour : styles.rowSix]}>
        {Array.from({ length }).map((_, index) => {
          const char = value[index];
          const isFilled = Boolean(char);
          const isActiveSlot = isFocused && index === Math.min(value.length, length - 1);
          const highlightBorder = isFilled || isActiveSlot;

          return (
            <View
              key={index}
              style={[
                styles.box,
                length === 4 ? styles.boxLarge : styles.boxCompact,
                {
                  backgroundColor: isFilled ? theme.card : theme.primaryTint,
                  borderColor: highlightBorder ? theme.primary : theme.primaryBorder,
                },
              ]}>
              {isFilled ? (
                masked ? (
                  <View style={[styles.dot, { backgroundColor: theme.textSecondary }]} />
                ) : (
                  <ThemedText type="otp" themeColor="text">
                    {char}
                  </ThemedText>
                )
              ) : null}
            </View>
          );
        })}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    position: 'relative',
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowFour: {
    gap: Spacing.two,
  },
  rowSix: {
    gap: Spacing.two,
  },
  box: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxLarge: {
    height: 68,
  },
  boxCompact: {
    height: 60,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});

