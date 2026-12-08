import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Toast } from 'toastify-react-native';

import { AuthShell, DashedDivider } from '@/components/auth-shell';
import { CodeBoxInput } from '@/components/code-box-input';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

export default function ChangeLoginPasscodeScreen() {
  const [currentPasscode, setCurrentPasscode] = useState('');
  const [newPasscode, setNewPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');

  const handleChangePasscode = () => {
    if (currentPasscode.length < 6 || newPasscode.length < 6 || confirmPasscode.length < 6) {
      Toast.error('Enter all three 6-digit passcodes', 'top');
      return;
    }
    if (newPasscode !== confirmPasscode) {
      Toast.error('The new passcodes do not match', 'top');
      return;
    }
    Toast.success('Login passcode changed successfully', 'top');
    router.back();
  };

  return (
    <AuthShell compactHeader>
      <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backLink}>
        <ThemedText type="linkPrimary">Back to Security</ThemedText>
      </Pressable>

      <View style={styles.headerBlock}>
        <ThemedText type="cardTitle" themeColor="text" style={styles.centered}>
          Change Login Passcode
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.centered}>
          Enter your current passcode, then choose a new one.
        </ThemedText>
      </View>

      <DashedDivider />

      <View style={styles.form}>
        <View style={styles.passcodeSection}>
          <ThemedText type="label" themeColor="text">Current Passcode</ThemedText>
          <CodeBoxInput
            length={6}
            value={currentPasscode}
            onChangeText={setCurrentPasscode}
            masked
            accessibilityLabel="Current 6-digit login passcode"
          />
        </View>
        <View style={styles.passcodeSection}>
          <ThemedText type="label" themeColor="text">New Passcode</ThemedText>
          <CodeBoxInput
            length={6}
            value={newPasscode}
            onChangeText={setNewPasscode}
            masked
            accessibilityLabel="New 6-digit login passcode"
          />
        </View>
        <View style={styles.passcodeSection}>
          <ThemedText type="label" themeColor="text">Confirm New Passcode</ThemedText>
          <CodeBoxInput
            length={6}
            value={confirmPasscode}
            onChangeText={setConfirmPasscode}
            masked
            accessibilityLabel="Confirm new 6-digit login passcode"
          />
        </View>
        <PrimaryButton label="Change Passcode" onPress={handleChangePasscode} />
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  backLink: {
    alignSelf: 'flex-start',
    marginBottom: Spacing.two,
  },
  headerBlock: {
    alignItems: 'center',
    gap: Spacing.one,
  },
  centered: {
    textAlign: 'center',
  },
  form: {
    gap: Spacing.three,
  },
  passcodeSection: {
    gap: Spacing.two,
  },
});
