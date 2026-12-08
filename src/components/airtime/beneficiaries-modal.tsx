import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { NetworkBadge, NETWORKS, type NetworkId } from '@/components/airtime/network-badge';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type Beneficiary = {
  id: string;
  phone: string;
  networkId: NetworkId;
  name?: string;
};

const RECENTS: Beneficiary[] = [
  { id: 'r1', phone: '0701 107 9676', networkId: 'airtel' },
  { id: 'r2', phone: '0803 412 8890', networkId: 'mtn' },
  { id: 'r3', phone: '0805 220 1143', networkId: 'glo' },
  { id: 'r4', phone: '0809 776 5432', networkId: '9mobile' },
  { id: 'r5', phone: '0701 107 9676', networkId: 'airtel' },
];

const CONTACTS: Beneficiary[] = [
  { id: 'c1', name: 'Amina Bello', phone: '0701 107 9676', networkId: 'airtel' },
  { id: 'c2', name: 'Khalid Musa', phone: '0803 412 8890', networkId: 'mtn' },
  { id: 'c3', name: 'Zainab Sadiq', phone: '0805 220 1143', networkId: 'glo' },
  { id: 'c4', name: 'Ibrahim Yusuf', phone: '0809 776 5432', networkId: '9mobile' },
];

type BeneficiariesModalProps = {
  visible: boolean;
  onClose: () => void;
  onSelect: (beneficiary: Beneficiary) => void;
};

export function BeneficiariesModal({ visible, onClose, onSelect }: BeneficiariesModalProps) {
  const theme = useTheme();
  const [tab, setTab] = useState<'recents' | 'contacts'>('recents');

  const items = tab === 'recents' ? RECENTS : CONTACTS;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent>
      <View style={[styles.backdrop, { backgroundColor: theme.overlay }]}>
        <Pressable style={styles.dismissArea} onPress={onClose} />
        <SafeAreaView
          edges={['bottom']}
          style={[styles.sheet, { backgroundColor: theme.card }]}>
          <View style={[styles.dragHandle, { backgroundColor: theme.text }]} />

          <View style={styles.tabRow}>
            <Pressable
              onPress={() => setTab('recents')}
              style={[
                styles.tabPill,
                {
                  backgroundColor: tab === 'recents' ? theme.primary : theme.screenSurface,
                },
              ]}>
              <ThemedText
                type="smallBold"
                themeColor={tab === 'recents' ? 'onPrimary' : 'text'}>
                Recents
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setTab('contacts')}
              style={[
                styles.tabPill,
                {
                  backgroundColor: tab === 'contacts' ? theme.primary : theme.screenSurface,
                },
              ]}>
              <ThemedText
                type="smallBold"
                themeColor={tab === 'contacts' ? 'onPrimary' : 'text'}>
                Contacts
              </ThemedText>
            </Pressable>
          </View>

          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            style={styles.list}
            ItemSeparatorComponent={() => (
              <View style={[styles.separator, { backgroundColor: theme.divider }]} />
            )}
            renderItem={({ item }) => {
              const networkLabel =
                NETWORKS.find((n) => n.id === item.networkId)?.displayName ?? 'Network';
              return (
                <Pressable
                  onPress={() => {
                    onSelect(item);
                    onClose();
                  }}
                  style={({ pressed }) => [styles.itemRow, pressed && styles.pressed]}>
                  <View style={[styles.avatar, { backgroundColor: theme.divider }]}>
                    <SymbolView
                      name={{ ios: 'person.fill', android: 'person', web: 'person' }}
                      size={20}
                      tintColor={theme.text}
                    />
                  </View>
                  <View style={styles.itemCopy}>
                    <ThemedText type="sectionTitle" themeColor="text">
                      {item.name ? `${item.name} \u2022 ${item.phone}` : item.phone}
                    </ThemedText>
                    <View style={styles.networkRow}>
                      <NetworkBadge networkId={item.networkId} size={18} />
                      <ThemedText type="small" themeColor="textSecondary">
                        {networkLabel}
                      </ThemedText>
                    </View>
                  </View>
                </Pressable>
              );
            }}
          />
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: Spacing.two + 2,
    paddingBottom: Spacing.four,
    maxHeight: '78%',
  },
  dragHandle: {
    width: 44,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.three,
  },
  tabRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.three,
  },
  tabPill: {
    flex: 1,
    height: 46,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    flexGrow: 0,
  },
  separator: {
    height: 1,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemCopy: {
    flex: 1,
    gap: Spacing.half,
  },
  networkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
  },
  pressed: {
    opacity: 0.75,
  },
});

