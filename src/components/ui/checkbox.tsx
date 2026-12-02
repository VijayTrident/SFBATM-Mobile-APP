import Check from 'lucide-react-native/icons/check';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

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
      <View
        className="h-5 w-5 items-center justify-center rounded"
        style={{
          borderWidth: 1.5,
          borderColor: checked ? colors.primary.DEFAULT : colors.line.strong,
          backgroundColor: checked ? colors.primary.DEFAULT : colors.surface,
        }}>
        {checked ? <Check size={14} strokeWidth={3} color="#ffffff" /> : null}
      </View>
      <Text className="ml-2 font-poppins text-sm text-ink-label">{label}</Text>
    </Pressable>
  );
}
