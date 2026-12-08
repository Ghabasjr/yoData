import { Image } from 'expo-image';
import type { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

type TabConfig = {
  name: string;
  label: string;
  icon: 'home' | 'reward' | 'history' | 'profile';
};

const LEFT_TABS: TabConfig[] = [
  { name: 'index', label: 'Home', icon: 'home' },
  { name: 'reward', label: 'Reward', icon: 'reward' },
];

const RIGHT_TABS: TabConfig[] = [
  { name: 'history', label: 'History', icon: 'history' },
  { name: 'profile', label: 'Profile', icon: 'profile' },
];

export function YoDataTabBar({ state, emitter, navigateToTab, insets }: TabBarProps) {
  const theme = useTheme();

  const renderTab = (tab: TabConfig) => {
    const routeIndex = state.routes.findIndex((r) => r.name === tab.name);
    if (routeIndex === -1) return null;
    const route = state.routes[routeIndex];
    const isFocused = state.index === routeIndex;
    const tint = isFocused ? theme.primary : theme.textSecondary;

    const onPress = () => {
      const event = emitter.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });
      if (!isFocused && !event.defaultPrevented) {
        navigateToTab(route.key);
      }
    };

    return (
      <Pressable
        key={tab.name}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        style={styles.tabItem}>
        {tab.icon === 'home' ? (
          <SymbolView
            name={{ ios: 'house.fill', android: 'home', web: 'home' }}
            size={22}
            tintColor={tint}
          />
        ) : (
          <Image
            source={
              tab.icon === 'reward'
                ? require('@/assets/images/gift.png')
                : tab.icon === 'history'
                  ? require('@/assets/images/history.png')
                  : require('@/assets/images/user-02.png')
            }
            style={styles.tabIcon}
            tintColor={tint}
            contentFit="contain"
          />
        )}
        <ThemedText
          type="caption"
          themeColor={isFocused ? 'primary' : 'textSecondary'}
          style={styles.tabLabel}>
          {tab.label}
        </ThemedText>
      </Pressable>
    );
  };

  const handleCenterPress = () => {
    const servicesRoute = state.routes.find((r) => r.name === 'services');
    if (servicesRoute) {
      navigateToTab(servicesRoute.key);
    }
  };

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: theme.card,
          borderTopColor: theme.divider,
          paddingBottom: Math.max(insets.bottom, Spacing.two),
        },
      ]}>
      <View style={styles.sideGroup}>{LEFT_TABS.map(renderTab)}</View>

      <Pressable
        onPress={handleCenterPress}
        accessibilityRole="button"
        accessibilityLabel="Quick Pay"
        style={({ pressed }) => [
          styles.centerButton,
          {
            backgroundColor: theme.primary,
            shadowColor: theme.primary,
          },
          pressed && styles.centerButtonPressed,
        ]}>
        <Image
          source={require('@/assets/images/Vector 395.png')}
          style={styles.centerIcon}
          contentFit="contain"
        />
      </Pressable>

      <View style={styles.sideGroup}>{RIGHT_TABS.map(renderTab)}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    paddingTop: Spacing.two,
    paddingHorizontal: Spacing.two,
    minHeight: 68,
  },
  sideGroup: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    minWidth: 56,
    paddingVertical: Spacing.half,
  },
  tabIcon: {
    width: 22,
    height: 22,
  },
  tabLabel: {
    textAlign: 'center',
  },
  centerButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -26,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  centerButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
  centerIcon: {
    width: 24,
    height: 28,
  },
});
