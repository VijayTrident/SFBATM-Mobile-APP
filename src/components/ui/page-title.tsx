import { Text, View } from "react-native";

const PageTitle = ({
  title,
  className,
}: {
  title: string;
  className?: string;
}) => {
  return (
    <View>
      <Text
        accessibilityRole="header"
        className={`font-poppins-bold text-2xl text-ink ${className || ""}`}
      >
        {title}
      </Text>
    </View>
  );
};

export default PageTitle;
