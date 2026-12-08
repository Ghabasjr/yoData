import { router } from 'expo-router';

import { OnboardingScreen } from '@/components/onboarding-screen';

export default function OnboardingRewardsScreen() {
  const handleGetStarted = () => {
    router.push('/signup');
  };

  return (
    <OnboardingScreen
      title={'Earn Rewards\nwith YoData'}
      subtitle={'Get cashback and \u20A62 referral rewards\nanytime your referrals use the app.'}
      image={require('@/assets/images/Rectangle 42332.png')}
      imagePosition="bottom center"
      imageFullBleed
      currentStep={1}
      totalSteps={3}
      primaryButtonLabel="Get Started"
      onNext={handleGetStarted}
    />
  );
}
