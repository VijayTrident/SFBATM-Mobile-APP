import { Text, View } from "react-native";

const PageTitle = ({
  title,
  className,
}: {
  title: string;
  className?: string;
}) => {
  return (
    <View className="mb-2 w-full flex-row items-center justify-between gap-2">
      <Text
        accessibilityRole="header"
        className={`font-poppins-bold text-2xl text-ink ${className || ""}`}
      >
        {title}
      </Text>

      <Text>N</Text>
    </View>
  );
};

export default PageTitle;
