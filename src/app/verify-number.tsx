import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Toast } from 'toastify-react-native';

import { AuthShell, DashedDivider } from '@/components/auth-shell';
import { CodeBoxInput } from '@/components/code-box-input';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

export default function VerifyNumberScreen() {
  const [otp, setOtp] = useState('');
  const [resent, setResent] = useState(false);

  const handleVerify = () => {
    if (otp.length < 6) {
      Toast.error('Please enter the 6-digit verification code', 'top');
      return;
    }
    Toast.success('Phone number verified!', 'top');
    router.push('/set-pin');
  };

  const handleResend = () => {
    setResent(true);
    Toast.success('OTP resent to your phone number', 'top');
  };

  return (
    <AuthShell compactHeader>
      <View style={styles.headerBlock}>
        <ThemedText type="cardTitle" themeColor="text" style={styles.centered}>
          Verify Your Number
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.centered}>
          {"We'll send a 6-digit verification\ncode to your phone number."}
        </ThemedText>
      </View>

      <DashedDivider />

      <View style={styles.body}>
        <CodeBoxInput
          length={6}
          value={otp}
          onChangeText={setOtp}
          accessibilityLabel="6-digit verification code"
        />

        <View style={styles.resendRow}>
          <ThemedText type="small" themeColor="textSecondary">
            {"Didn't Receive Code? "}
          </ThemedText>
          <Pressable onPress={handleResend} hitSlop={6}>
            <ThemedText type="linkPrimary">
              {resent ? 'OTP Sent' : 'Resend OTP'}
            </ThemedText>
          </Pressable>
        </View>

        <PrimaryButton
          label="Verify Number"
          onPress={handleVerify}
          disabled={otp.length > 0 && otp.length < 6}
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
    paddingTop: Spacing.one,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButton: {
    marginTop: Spacing.one,
  },
});

