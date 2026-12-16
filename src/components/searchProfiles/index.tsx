import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, premiumGradient } from "@/constants/theme";
import { selectCurrentUser } from "@/store/auth-slice";
import { useAppSelector } from "@/store/hooks";
import { LinearGradient } from "expo-linear-gradient";
import { SlidersHorizontal } from "lucide-react-native";
import { useState } from "react";
import FormBottomSheet from "../ui/FormBottomSheet";
import PageTitle from "../ui/page-title";
import { TextField } from "../ui/text-field";

export function SearchProfiles() {
  const user = useAppSelector(selectCurrentUser);
  const insets = useSafeAreaInsets();

  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(false);

  const [memberCode, setMemberCode] = useState<string>("");

  const [minAge, setMinAge] = useState<string>("21");
  const [maxAge, setMaxAge] = useState<string>("45");

  const [state, setState] = useState<string>("");
  const [city, setCity] = useState<string>("");

  const [minSalary, setMinSalary] = useState<string>("");
  const [maxSalary, setMaxSalary] = useState<string>("");

  const [citizenshipStatus, setCitizenshipStatus] = useState<string>("");
  const [maritalStatus, setMaritalStatus] = useState<string>("");
  const [education, setEducation] = useState<string>("");
  const [relocation, setRelocation] = useState<string>("");

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-4 px-4 pb-8"
      contentContainerStyle={{ paddingTop: insets.top + 16 }}
      refreshControl={
        <RefreshControl
          refreshing={false}
          onRefresh={() => {}}
          tintColor={colors.primary.DEFAULT}
          colors={[colors.primary.DEFAULT]}
        />
      }
    >
      <PageTitle title="Search Profiles" className="pl-1" />

      <View className="w-full flex-row items-center justify-between flex-wrap gap-4">
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Open filters"
          activeOpacity={0.85}
          onPress={() => setVisible(true)}
          style={styles.filterShadow}
        >
          <LinearGradient
            colors={premiumGradient}
            locations={[0, 0.55, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.filter}
          >
            <SlidersHorizontal size={24} color={colors.surface} />
          </LinearGradient>
        </TouchableOpacity>
        <TextField
          placeholder="Search by name or keyword..."
          value={search}
          onChangeText={(value) => setSearch(value)}
          autoComplete="name"
          textContentType="name"
          containerClassName="flex-1"
        />
      </View>

      <View className="my-1 h-px bg-line" />

      {/* Filter Form */}
      <FormBottomSheet
        visible={visible}
        title="Search Profiles"
        onClose={() => setVisible(false)}
        onSubmit={() => setVisible(false)}
        submitText="Apply Filters"
        description="Find your perfect match from our community"
      >
        <TextField
          placeholder="Search by name or keyword..."
          value={search}
          onChangeText={(value) => setSearch(value)}
          autoComplete="name"
          textContentType="name"
          containerClassName="flex-1"
        />
      </FormBottomSheet>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  filterShadow: {
    borderRadius: 14,
    boxShadow: "0 1px 16px rgba(133, 0, 31, 0.35)",
  },
  filter: {
    width: 50,
    height: 50,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(133, 0, 31, 0.35)",
    overflow: "hidden",
  },
});
