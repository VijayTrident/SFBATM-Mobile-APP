import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { KalyanamText } from "@/components/brand/kalyanam-text";
import { primaryGradient } from "@/constants/theme";

export function BrandHeader() {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={primaryGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        alignItems: "center",
        paddingTop: insets.top + 24,
        paddingBottom: 72,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
      }}
    >
      <View className="h-20 w-20 items-center justify-center rounded-full bg-surface">
        <Image
          source={require("@/assets/images/logo.png")}
          style={{ width: 60, height: 46 }}
          contentFit="contain"
          accessible={false}
        />
      </View>
      <Text className="mt-3 font-poppins-bold text-2xl text-white">SFBATM</Text>
      <Text className="text-center font-poppins text-sm text-white">
        San Francisco Bay Area Tamil Manram
      </Text>
      <View className="mt-3 rounded-full bg-surface px-4 py-1">
        <KalyanamText fontSize={15} />
      </View>
    </LinearGradient>
  );
}
