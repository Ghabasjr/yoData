import { router } from 'expo-router';

import { OnboardingScreen } from '@/components/onboarding-screen';

export default function OnboardingOneScreen() {
  const handleNext = () => {
    router.push('/rewards');
  };

  const handleSkip = () => {
    router.replace('/signup');
  };

  return (
    <OnboardingScreen
      title={'All Your Bills\nin One Place'}
      subtitle={'Buy airtime, data, pay bills and\nmore \u2013 fast and secure'}
      image={require('@/assets/images/lady.png')}
      currentStep={0}
      totalSteps={3}
      primaryButtonLabel="Next"
      skipLabel="Skip"
      showBackdrop
      showBurst
      onNext={handleNext}
      onSkip={handleSkip}
    />
  );
}
