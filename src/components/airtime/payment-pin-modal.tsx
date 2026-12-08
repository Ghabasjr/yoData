import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from 'toastify-react-native';

import { CodeBoxInput } from '@/components/code-box-input';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['0', 'backspace', 'confirm'],
] as const;

type PaymentPinModalProps = {
  visible: boolean;
  onClose: () => void;
  onConfirm: (pin: string) => void;
};

export function PaymentPinModal({ visible, onClose, onConfirm }: PaymentPinModalProps) {
  const theme = useTheme();
  const [pin, setPin] = useState('');

  const handleDigit = (digit: string) => {
    setPin((prev) => (prev.length < 4 ? prev + digit : prev));
  };

  const handleBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  const handleConfirm = () => {
    if (pin.length < 4) {
      Toast.error('Please enter your 4-digit payment PIN', 'top', undefined, undefined, true);
      return;
    }
    const submitted = pin;
    setPin('');
    onConfirm(submitted);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent>
      <View style={[styles.backdrop, { backgroundColor: theme.overlay }]}>
        <Pressable style={styles.dismissArea} onPress={onClose} />
        <SafeAreaView
          edges={['bottom']}
          style={[styles.sheet, { backgroundColor: theme.card }]}>
          <View style={styles.pinHeader}>
            <ThemedText type="sectionTitle" themeColor="text" style={styles.centered}>
              Enter Payment Pin
            </ThemedText>
            <View style={styles.pinBoxWrap}>
              <CodeBoxInput
                length={4}
                value={pin}
                masked
                readOnly
                accessibilityLabel="4-digit payment PIN"
              />
            </View>
            <Pressable
              onPress={() =>
                Toast.info('Check your email or profile to reset PIN', 'top', undefined, undefined, true)
              }
              hitSlop={6}>
              <ThemedText type="linkPrimary">Forgot Payment Pin?</ThemedText>
            </Pressable>
          </View>

          <View style={[styles.keypadContainer, { backgroundColor: theme.keypadSurface }]}>
            {KEYPAD_ROWS.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.keypadRow}>
                {row.map((key) => {
                  if (key === 'confirm') {
                    return (
                      <Pressable
                        key={key}
                        onPress={handleConfirm}
                        accessibilityRole="button"
                        accessibilityLabel="Confirm Payment"
                        style={({ pressed }) => [
                          styles.keyCell,
                          { backgroundColor: theme.primary },
                          pressed && styles.keyPressed,
                        ]}>
                        <ThemedText type="button" themeColor="onPrimary">
                          Confirm
                        </ThemedText>
                      </Pressable>
                    );
                  }

                  if (key === 'backspace') {
                    return (
                      <Pressable
                        key={key}
                        onPress={handleBackspace}
                        accessibilityRole="button"
                        accessibilityLabel="Delete digit"
                        style={({ pressed }) => [
                          styles.keyCell,
                          { backgroundColor: theme.card },
                          pressed && styles.keyPressed,
                        ]}>
                        <SymbolView
                          name={{
                            ios: 'delete.left.fill',
                            android: 'backspace',
                            web: 'backspace',
                          }}
                          size={20}
                          tintColor={theme.text}
                        />
                      </Pressable>
                    );
                  }

                  return (
                    <Pressable
                      key={key}
                      onPress={() => handleDigit(key)}
                      accessibilityRole="button"
                      accessibilityLabel={`Digit ${key}`}
                      style={({ pressed }) => [
                        styles.keyCell,
                        { backgroundColor: theme.card },
                        pressed && styles.keyPressed,
                      ]}>
                      <ThemedText type="keypad" themeColor="text">
                        {key}
                      </ThemedText>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.two,
    gap: Spacing.three,
  },
  pinHeader: {
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  centered: {
    textAlign: 'center',
  },
  pinBoxWrap: {
    width: '86%',
  },
  keypadContainer: {
    padding: Spacing.three,
    gap: Spacing.two + 2,
  },
  keypadRow: {
    flexDirection: 'row',
    gap: Spacing.two + 2,
  },
  keyCell: {
    flex: 1,
    height: 54,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.97 }],
  },
});

