import { Tabs } from 'expo-router';

import { YoDataTabBar } from '@/components/yodata-tab-bar';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <YoDataTabBar {...props} />}
      screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="reward" options={{ title: 'Reward' }} />
      <Tabs.Screen name="services" options={{ title: 'Services' }} />
      <Tabs.Screen name="history" options={{ title: 'History' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}

