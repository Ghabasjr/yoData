import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type FilterTab = 'All' | 'Purchase' | 'Rewards' | 'Reversed';

type HistoryItem = {
  id: string;
  title: string;
  subtitle: string;
  amount: string;
  status: string;
  category: Exclude<FilterTab, 'All'>;
};

const FILTERS: FilterTab[] = ['All', 'Purchase', 'Rewards', 'Reversed'];

const HISTORY_ITEMS: HistoryItem[] = [
  {
    id: '1',
    title: 'Referral Reward',
    subtitle: '1GB \u2022 Today, 9:20 AM',
    amount: '+\u20A62.00',
    status: 'Successful',
    category: 'Rewards',
  },
  {
    id: '2',
    title: 'Data Purchase',
    subtitle: '1GB \u2022 Today, 9:20 AM',
    amount: '-\u20A61,000',
    status: 'Successful',
    category: 'Purchase',
  },
  {
    id: '3',
    title: 'Referral Reward',
    subtitle: '1GB \u2022 Today, 9:20 AM',
    amount: '+\u20A62.00',
    status: 'Successful',
    category: 'Rewards',
  },
  {
    id: '4',
    title: 'Airtime Purchase',
    subtitle: 'MTN \u2022 Yesterday, 4:15 PM',
    amount: '-\u20A6500',
    status: 'Successful',
    category: 'Purchase',
  },
  {
    id: '5',
    title: 'Referral Reward',
    subtitle: '1GB \u2022 Yesterday, 1:10 PM',
    amount: '+\u20A62.00',
    status: 'Successful',
    category: 'Rewards',
  },
  {
    id: '6',
    title: 'Electricity Reversal',
    subtitle: 'Ikeja \u2022 Nov 28, 11:05 AM',
    amount: '+\u20A62,000',
    status: 'Successful',
    category: 'Reversed',
  },
];

export default function HistoryTabScreen() {
  const theme = useTheme();
  const [filter, setFilter] = useState<FilterTab>('All');

  const visibleItems =
    filter === 'All'
      ? HISTORY_ITEMS
      : HISTORY_ITEMS.filter((item) => item.category === filter);

  return (
    <View style={[styles.root, { backgroundColor: theme.screenSurface }]}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.contentWrapper}>
          <View style={styles.header}>
            <Pressable
              onPress={() => router.replace('/(tabs)')}
              accessibilityRole="button"
              accessibilityLabel="Back to Home"
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
              <Image
                source={require('@/assets/images/Group 20.png')}
                style={styles.backIcon}
                contentFit="contain"
              />
            </Pressable>
            <ThemedText type="sectionTitle" themeColor="text">
              History
            </ThemedText>
            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.topSection}>
            {/* Summary Blue Card */}
            <View style={[styles.summaryCard, { backgroundColor: theme.primary }]}>
              <Image
                source={require('@/assets/images/Group 12.png')}
                style={styles.walletIcon}
                contentFit="contain"
              />
              <View style={styles.summaryColumn}>
                <ThemedText type="caption" themeColor="onPrimaryMuted">
                  Total Transactions
                </ThemedText>
                <ThemedText type="cardTitle" themeColor="onPrimary">
                  {'\u20A612,500'}
                </ThemedText>
              </View>
              <View style={[styles.summaryDivider, { backgroundColor: theme.primarySurface }]} />
              <View style={styles.summaryColumn}>
                <ThemedText type="caption" themeColor="onPrimaryMuted">
                  Rewards Earned
                </ThemedText>
                <ThemedText type="cardTitle" themeColor="onPrimary">
                  {'\u20A612,500'}
                </ThemedText>
              </View>
            </View>

            {/* Filter Pills */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}>
              {FILTERS.map((tab) => {
                const isSelected = filter === tab;
                return (
                  <Pressable
                    key={tab}
                    onPress={() => setFilter(tab)}
                    style={[
                      styles.filterPill,
                      {
                        backgroundColor: theme.card,
                        borderColor: isSelected ? theme.primary : theme.cardBorder,
                      },
                    ]}>
                    <ThemedText
                      type="small"
                      themeColor={isSelected ? 'primary' : 'textSecondary'}>
                      {tab}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          <FlatList
            data={visibleItems}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.card,
                  { backgroundColor: theme.card, borderColor: theme.cardBorder },
                ]}>
                <View style={[styles.iconWrap, { backgroundColor: theme.primaryTint }]}>
                  <SymbolView
                    name={{ ios: 'person.2', android: 'group', web: 'group' }}
                    size={20}
                    tintColor={theme.primary}
                  />
                </View>
                <View style={styles.textBlock}>
                  <ThemedText type="smallBold" themeColor="text">
                    {item.title}
                  </ThemedText>
                  <ThemedText type="caption" themeColor="textSecondary">
                    {item.subtitle}
                  </ThemedText>
                </View>
                <View style={styles.rightCol}>
                  <ThemedText type="smallBold" themeColor="primary">
                    {item.amount}
                  </ThemedText>
                  <ThemedText type="caption" themeColor="success">
                    {item.status}
                  </ThemedText>
                </View>
              </View>
            )}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center' },
  contentWrapper: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { width: 36, height: 36 },
  headerSpacer: { width: 36 },
  topSection: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.three,
    paddingBottom: Spacing.two,
  },
  summaryCard: {
    borderRadius: 18,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three + 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
  },
  walletIcon: { width: 38, height: 38 },
  summaryColumn: { flex: 1, gap: 2 },
  summaryDivider: { width: 1, height: 36 },
  filterRow: {
    gap: Spacing.two,
    paddingVertical: Spacing.half,
  },
  filterPill: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: 999,
    borderWidth: 1,
  },
  list: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.one,
    paddingBottom: Spacing.five,
    gap: Spacing.two + 2,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: { flex: 1, gap: Spacing.half },
  rightCol: { alignItems: 'flex-end', gap: Spacing.half },
  pressed: { opacity: 0.8 },
});
