import { Pressable, Text } from 'react-native';

type TextLinkProps = {
  label: string;
  onPress: () => void;
};

export function TextLink({ label, onPress }: TextLinkProps) {
  return (
    <Pressable
      accessibilityRole="link"
      onPress={onPress}
      hitSlop={12}
      className="active:opacity-60">
      <Text className="font-poppins-semibold text-sm text-primary">{label}</Text>
    </Pressable>
  );
}
