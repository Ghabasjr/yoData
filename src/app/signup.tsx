import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Toast } from 'toastify-react-native';

import { AuthShell, DashedDivider } from '@/components/auth-shell';
import { FormInput } from '@/components/form-input';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function SignUpScreen() {
  const theme = useTheme();
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleCreateAccount = () => {
    if (!fullName.trim() || !phoneNumber.trim() || !email.trim() || !password.trim()) {
      Toast.error('Please fill in all required fields', 'top');
      return;
    }
    if (!agreed) {
      Toast.error('Please agree to the Privacy Policy', 'top');
      return;
    }
    Toast.success('Verification code sent to your phone', 'top');
    router.push('/verify-number');
  };

  return (
    <AuthShell>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <ThemedText type="cardTitle" themeColor="text">
            Create Your Account
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Enter your details to get started.
          </ThemedText>
        </View>
        <View style={[styles.stepBadge, { backgroundColor: theme.successSurface }]}>
          <ThemedText type="smallBold" themeColor="success">
            1 of 3
          </ThemedText>
        </View>
      </View>

      <DashedDivider />

      <View style={styles.form}>
        <FormInput
          label="Full Name"
          placeholder="Enter your first and last name"
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
          textContentType="name"
        />

        <FormInput
          label="Phone Number"
          placeholder="Enter your phone number"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
        />

        <FormInput
          label="Email Address"
          placeholder="Enter your email address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          textContentType="emailAddress"
        />

        <FormInput
          label="Password"
          placeholder="Create a password"
          value={password}
          onChangeText={setPassword}
          isPassword
          textContentType="newPassword"
        />

        <FormInput
          label="Referral Code (Optional)"
          placeholder="Enter referral code"
          value={referralCode}
          onChangeText={setReferralCode}
          autoCapitalize="characters"
        />

        <Pressable
          onPress={() => setAgreed((prev) => !prev)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: agreed }}
          style={styles.checkboxRow}>
          <View
            style={[
              styles.checkbox,
              {
                backgroundColor: agreed ? theme.primary : theme.card,
                borderColor: agreed ? theme.primary : theme.divider,
              },
            ]}>
            {agreed ? (
              <SymbolView
                name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                size={13}
                tintColor={theme.onPrimary}
              />
            ) : null}
          </View>
          <ThemedText type="small" themeColor="textSecondary">
            I agree to the Privacy Policy
          </ThemedText>
        </Pressable>

        <PrimaryButton
          label="Create Account"
          onPress={handleCreateAccount}
          style={styles.submitButton}
        />

        <View style={styles.footerRow}>
          <ThemedText type="small" themeColor="textSecondary">
            Already have an account?{' '}
          </ThemedText>
          <Pressable onPress={() => router.push('/login')} hitSlop={6}>
            <ThemedText type="linkPrimary">Login</ThemedText>
          </Pressable>
        </View>
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  titleBlock: {
    flex: 1,
    gap: Spacing.half,
  },
  stepBadge: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + 2,
    borderRadius: 10,
  },
  form: {
    gap: Spacing.three,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButton: {
    marginTop: Spacing.two,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

