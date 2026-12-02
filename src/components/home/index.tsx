import { Text, View } from 'react-native';

import { MatchCard } from '@/components/home/match-card';

/** Placeholder: Home UI is not designed yet. */
export function Home() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background px-4">
      <Text className="font-poppins-bold text-2xl text-ink">Home</Text>
      <MatchCard />
    </View>
  );
}
