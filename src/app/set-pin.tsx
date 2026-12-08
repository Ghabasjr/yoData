import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Toast } from 'toastify-react-native';

import { AuthShell, DashedDivider } from '@/components/auth-shell';
import { CodeBoxInput } from '@/components/code-box-input';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

export default function SetPinScreen() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const isChangingPin = mode === 'change';
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const handleProceed = () => {
    if (pin.length < 4) {
      Toast.error('Please enter a 4-digit transaction PIN', 'top');
      return;
    }
    if (confirmPin !== pin) {
      Toast.error('Transaction PINs do not match', 'top');
      return;
    }
    Toast.success(
      isChangingPin ? 'Transaction PIN changed successfully!' : 'Transaction PIN set successfully!',
      'top'
    );
    if (isChangingPin) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  return (
    <AuthShell compactHeader>
      <View style={styles.headerBlock}>
        <ThemedText type="cardTitle" themeColor="text" style={styles.centered}>
          {isChangingPin ? 'Change Your Transaction PIN' : 'Set Your Transaction PIN'}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.centered}>
          {isChangingPin
            ? 'Choose and confirm your new 4-digit PIN.'
            : "Create a 4-digit PIN you'll use to\nauthorize payments."}
        </ThemedText>
      </View>

      <DashedDivider />

      <View style={styles.body}>
        <View style={styles.pinSection}>
          <ThemedText type="label" themeColor="text" style={styles.centered}>
            Enter Transaction Pin
          </ThemedText>
          <CodeBoxInput
            length={4}
            value={pin}
            onChangeText={setPin}
            masked
            accessibilityLabel="Enter 4-digit transaction PIN"
          />
        </View>

        <View style={styles.pinSection}>
          <ThemedText type="label" themeColor="text" style={styles.centered}>
            Confirm Transaction PIN
          </ThemedText>
          <CodeBoxInput
            length={4}
            value={confirmPin}
            onChangeText={setConfirmPin}
            masked
            accessibilityLabel="Confirm 4-digit transaction PIN"
          />
        </View>

        <PrimaryButton
          label={isChangingPin ? 'Change Transaction PIN' : 'Proceed To Dashboard'}
          onPress={handleProceed}
          disabled={pin.length > 0 && (pin.length < 4 || confirmPin !== pin)}
          style={styles.submitButton}
        />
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
    gap: Spacing.four,
  },
  pinSection: {
    gap: Spacing.two,
  },
  submitButton: {
    marginTop: Spacing.one,
  },
});

