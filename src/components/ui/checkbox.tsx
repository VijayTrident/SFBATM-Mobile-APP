import Check from 'lucide-react-native/icons/check';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

/** The square itself. Shared by every checkbox so they all look the same. */
export function CheckboxBox({ checked, invalid = false }: { checked: boolean; invalid?: boolean }) {
  const borderColor = checked
    ? colors.primary.DEFAULT
    : invalid
      ? colors.danger
      : colors.line.strong;

  return (
    <View
      className="h-5 w-5 items-center justify-center rounded"
      style={{
        borderWidth: 1.5,
        borderColor,
        backgroundColor: checked ? colors.primary.DEFAULT : colors.surface,
      }}>
      {checked ? <Check size={14} strokeWidth={3} color="#ffffff" /> : null}
    </View>
  );
}

type CheckboxProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function Checkbox({ label, checked, onChange }: CheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={() => onChange(!checked)}
      className="min-h-11 flex-row items-center self-start">
      <CheckboxBox checked={checked} />
      <Text className="ml-2 font-poppins text-sm text-ink-label">{label}</Text>
    </Pressable>
  );
}
