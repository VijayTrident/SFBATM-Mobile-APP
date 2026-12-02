import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text } from 'react-native';

import { primaryGradient } from '@/constants/theme';

type ButtonProps = {
  label: string;
  onPress: () => void;
};

export function Button({ label, onPress }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="overflow-hidden rounded-full active:opacity-80"
      style={{ boxShadow: '0 4px 14px rgba(133, 0, 31, 0.3)' }}>
      <LinearGradient
        colors={primaryGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ minHeight: 52, alignItems: 'center', justifyContent: 'center' }}>
        <Text className="font-poppins-semibold text-base text-white">{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}
