import React, { useState } from "react";
import { useWindowDimensions } from "react-native";
import { TabBar, TabView } from "react-native-tab-view";

interface TabItem {
  key: string;
  title: string;
  component: React.ReactNode;
}

interface CustomTabViewProps {
  tabs: TabItem[];
  initialIndex?: number;
  activeColor?: string;
  inactiveColor?: string;
  scrollEnabled?: boolean;
  swipeEnabled?: boolean;
  onTabChange?: (index: number) => void;
}

export default function CustomTabView({
  tabs,
  initialIndex = 0,
  activeColor = "#9F1239",
  inactiveColor = "#6B7280",
  scrollEnabled = false,
  swipeEnabled = true,
  onTabChange,
}: CustomTabViewProps) {
  const layout = useWindowDimensions();
  const [index, setIndex] = useState(initialIndex);

  const routes = tabs.map(({ key, title }) => ({
    key,
    title,
  }));

  const handleIndexChange = (newIndex: number) => {
    setIndex(newIndex);
    onTabChange?.(newIndex);
  };

  return (
    <TabView
      style={{ flex: 1, padding: "10px" }}
      navigationState={{ index, routes }}
      onIndexChange={handleIndexChange}
      initialLayout={{ width: layout.width }}
      swipeEnabled={swipeEnabled}
      lazy
      renderScene={({ route }) => {
        const tab = tabs.find((item) => item.key === route.key);

        return tab?.component ?? null;
      }}
      commonOptions={{
        labelStyle: {
          fontSize: 13,
          fontWeight: "600",
        },
      }}
      renderTabBar={(props) => (
        <TabBar
          {...props}
          activeColor={activeColor}
          inactiveColor={inactiveColor}
          style={{
            backgroundColor: "#FFFFFF",
            elevation: 0,
            shadowOpacity: 0,
          }}
          indicatorStyle={{
            backgroundColor: activeColor,
            height: 3,
            borderRadius: 3,
          }}
          tabStyle={scrollEnabled ? { width: "auto" } : undefined}
        />
      )}
    />
  );
}
