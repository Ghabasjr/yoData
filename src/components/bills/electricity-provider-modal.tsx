import { SymbolView } from 'expo-symbols';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProviderSunIcon } from '@/components/bills/provider-sun-icon';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ElectricityProvider = {
  id: string;
  name: string;
};

export const ELECTRICITY_PROVIDERS: ElectricityProvider[] = [
  { id: 'ibadan', name: 'Ibadan Electricity' },
  { id: 'ikeja', name: 'Ikeja Electricity' },
  { id: 'aba', name: 'Aba Electricity Distribution' },
  { id: 'eko', name: 'Eko Electricity' },
  { id: 'abuja', name: 'Abuja Electricity' },
  { id: 'kano', name: 'Kano Electricity' },
  { id: 'enugu', name: 'Enugu Electricity' },
  { id: 'portharcourt', name: 'Port Harcourt Electricity' },
];

type ElectricityProviderModalProps = {
  visible: boolean;
  selectedId: string;
  onClose: () => void;
  onSelect: (provider: ElectricityProvider) => void;
};

export function ElectricityProviderModal({
  visible,
  selectedId,
  onClose,
  onSelect,
}: ElectricityProviderModalProps) {
  const theme = useTheme();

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
          <View style={[styles.header, { borderBottomColor: theme.divider }]}>
            <Pressable onPress={onClose} hitSlop={8} style={styles.backIconWrap}>
              <SymbolView
                name={{ ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' }}
                size={18}
                tintColor={theme.text}
              />
            </Pressable>
            <ThemedText type="sectionTitle" themeColor="text">
              Service Provider
            </ThemedText>
          </View>

          <FlatList
            data={ELECTRICITY_PROVIDERS}
            keyExtractor={(item) => item.id}
            ItemSeparatorComponent={() => (
              <View style={[styles.separator, { backgroundColor: theme.divider }]} />
            )}
            renderItem={({ item }) => {
              const isSelected = item.id === selectedId;
              return (
                <Pressable
                  onPress={() => {
                    onSelect(item);
                    onClose();
                  }}
                  style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
                  <ProviderSunIcon size={40} />
                  <ThemedText type="label" themeColor="text" style={styles.providerName}>
                    {item.name}
                  </ThemedText>
                  <View
                    style={[
                      styles.radio,
                      {
                        borderColor: isSelected ? theme.primary : theme.textSecondary,
                        backgroundColor: isSelected ? theme.primary : 'transparent',
                      },
                    ]}>
                    {isSelected ? (
                      <SymbolView
                        name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                        size={12}
                        tintColor={theme.onPrimary}
                      />
                    ) : null}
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
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '82%',
    paddingBottom: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    borderBottomWidth: 1,
  },
  backIconWrap: {
    padding: Spacing.half,
  },
  separator: {
    height: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  providerName: {
    flex: 1,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
});

