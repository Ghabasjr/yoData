import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Toast } from 'toastify-react-native';

import { AuthShell, DashedDivider } from '@/components/auth-shell';
import { CodeBoxInput } from '@/components/code-box-input';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['backspace', '0', 'login'],
] as const;

export default function LoginScreen() {
  const theme = useTheme();
  const [passcode, setPasscode] = useState('');

  const handleDigit = (digit: string) => {
    setPasscode((prev) => (prev.length < 6 ? prev + digit : prev));
  };

  const handleBackspace = () => {
    setPasscode((prev) => prev.slice(0, -1));
  };

  const handleLogin = () => {
    if (passcode.length < 6) {
      Toast.error('Please enter your 6-digit passcode', 'top');
      return;
    }
    Toast.success('Welcome back, Khalid!', 'top');
    router.replace('/(tabs)');
  };

  return (
    <AuthShell compactHeader>
      <View style={styles.headerBlock}>
        <ThemedText type="cardTitle" themeColor="text" style={styles.centered}>
          Welcome Back!
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.centered}>
          {'Enter your 6 digit password to\nlogin your account'}
        </ThemedText>
      </View>

      <DashedDivider />

      <View style={styles.body}>
        <CodeBoxInput
          length={6}
          value={passcode}
          masked
          readOnly
          accessibilityLabel="6-digit login passcode"
        />

        <View style={styles.linksRow}>
          <Pressable onPress={() => router.push('/verify-number')} hitSlop={6}>
            <ThemedText type="linkPrimary">Forgot Password?</ThemedText>
          </Pressable>
          <Pressable onPress={() => router.push('/signup')} hitSlop={6}>
            <ThemedText type="linkPrimary">Create account</ThemedText>
          </Pressable>
        </View>

        <View style={[styles.keypadContainer, { backgroundColor: theme.keypadSurface }]}>
          {KEYPAD_ROWS.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.keypadRow}>
              {row.map((key) => {
                if (key === 'login') {
                  return (
                    <Pressable
                      key={key}
                      onPress={handleLogin}
                      accessibilityRole="button"
                      accessibilityLabel="Login"
                      style={({ pressed }) => [
                        styles.keyCell,
                        { backgroundColor: theme.primary },
                        pressed && styles.keyPressed,
                      ]}>
                      <ThemedText type="button" themeColor="onPrimary">
                        Login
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
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  headerBlock: {
    alignItems: 'center',
    gap: Spacing.one,
  },
  centered: {
    textAlign: 'center',
  },
  body: {
    gap: Spacing.three,
  },
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.one,
  },
  keypadContainer: {
    borderRadius: 16,
    padding: Spacing.two + 2,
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

