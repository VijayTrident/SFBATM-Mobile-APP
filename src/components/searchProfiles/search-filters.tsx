import { Pressable, Text, View } from "react-native";

import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import { RELOCATION_OPTIONS } from "@/constants/profile-options";
import { useGetFilterOptionsQuery } from "@/services/profiles-api";
import type { SearchFilters, SearchSort } from "@/types/search";

/** The filter form's values, as typed (numbers are kept as text until applied). */
export type FilterDraft = {
  memberCode: string;
  ageMin: string;
  ageMax: string;
  state: string;
  city: string;
  salaryMin: string;
  salaryMax: string;
  citizenshipStatus: string;
  maritalStatus: string;
  education: string;
  relocation: string;
  sort: SearchSort;
};

/** Same defaults as the web app's Search page. */
export const DEFAULT_FILTER_DRAFT: FilterDraft = {
  memberCode: "",
  ageMin: "21",
  ageMax: "45",
  state: "",
  city: "",
  salaryMin: "",
  salaryMax: "",
  citizenshipStatus: "",
  maritalStatus: "",
  education: "",
  relocation: "",
  sort: "relevance",
};

const SORT_OPTIONS: { label: string; value: SearchSort }[] = [
  { label: "Relevance", value: "relevance" },
  { label: "Newest", value: "newest" },
  { label: "Age: Youngest", value: "ageAsc" },
  { label: "Age: Oldest", value: "ageDesc" },
  { label: "Salary: High to Low", value: "salaryDesc" },
];

const ANY = { label: "Any", value: "" };
const withAny = (values: string[] = []) => [
  ANY,
  ...values.map((value) => ({ label: value, value })),
];

const toNumber = (value: string) => {
  const n = Number(value);
  return value.trim() === "" || Number.isNaN(n) ? undefined : n;
};

export function draftToFilters(draft: FilterDraft): SearchFilters {
  return {
    memberCode: draft.memberCode.trim(),
    ageMin: toNumber(draft.ageMin),
    ageMax: toNumber(draft.ageMax),
    state: draft.state,
    city: draft.city,
    salaryMin: toNumber(draft.salaryMin),
    salaryMax: toNumber(draft.salaryMax),
    citizenshipStatus: draft.citizenshipStatus,
    maritalStatus: draft.maritalStatus,
    education: draft.education,
    relocation: draft.relocation,
    sort: draft.sort,
  };
}

export function countActiveFilters(draft: FilterDraft) {
  return (Object.keys(draft) as (keyof FilterDraft)[]).filter(
    (key) => draft[key].trim() !== DEFAULT_FILTER_DRAFT[key],
  ).length;
}

export function validateDraft(draft: FilterDraft) {
  const errors: Partial<Record<"age" | "salary", string>> = {};
  const ageMin = toNumber(draft.ageMin);
  const ageMax = toNumber(draft.ageMax);
  if (
    (ageMin !== undefined && (ageMin < 18 || ageMin > 99)) ||
    (ageMax !== undefined && (ageMax < 18 || ageMax > 99))
  ) {
    errors.age = "Age must be between 18 and 99.";
  } else if (ageMin !== undefined && ageMax !== undefined && ageMin > ageMax) {
    errors.age = "Minimum age can't be more than maximum age.";
  }
  const salaryMin = toNumber(draft.salaryMin);
  const salaryMax = toNumber(draft.salaryMax);
  if (
    salaryMin !== undefined &&
    salaryMax !== undefined &&
    salaryMin > salaryMax
  ) {
    errors.salary = "Minimum salary can't be more than maximum salary.";
  }
  return errors;
}

type SearchFiltersFormProps = {
  draft: FilterDraft;
  onChange: (draft: FilterDraft) => void;
  onClear: () => void;
};

export function SearchFiltersForm({
  draft,
  onChange,
  onClear,
}: SearchFiltersFormProps) {
  const { data: options } = useGetFilterOptionsQuery();
  const errors = validateDraft(draft);

  const set = <K extends keyof FilterDraft>(key: K, value: FilterDraft[K]) =>
    onChange({ ...draft, [key]: value });

  const digitsOnly = (value: string) => value.replace(/[^0-9]/g, "");

  return (
    <View className="gap-4 mb-5">
      <View className="flex-row items-center justify-between">
        <Text className="font-poppins-semibold text-sm text-ink-label">
          Refine your results
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityHint="Resets all filters and the search"
          hitSlop={8}
          onPress={onClear}
          className="rounded-full bg-primary-tint px-3 py-1.5 active:opacity-60"
        >
          <Text className="font-poppins-semibold text-xs text-primary">
            Clear All
          </Text>
        </Pressable>
      </View>

      <SelectField
        label="Sort By"
        options={SORT_OPTIONS}
        value={draft.sort}
        onChange={(value) => set("sort", value as SearchSort)}
      />

      <TextField
        label="Member Code"
        placeholder="e.g. SFBATM007"
        value={draft.memberCode}
        onChangeText={(value) => set("memberCode", value)}
        autoCapitalize="characters"
        autoCorrect={false}
      />

      <View>
        <Text className="mb-1.5 font-poppins-medium text-sm text-ink-label">
          Age Range
        </Text>
        <View className="flex-row items-center gap-3">
          <TextField
            placeholder="Min"
            value={draft.ageMin}
            onChangeText={(value) => set("ageMin", digitsOnly(value))}
            keyboardType="number-pad"
            maxLength={2}
            containerClassName="flex-1"
          />
          <Text className="font-poppins text-sm text-ink-muted">to</Text>
          <TextField
            placeholder="Max"
            value={draft.ageMax}
            onChangeText={(value) => set("ageMax", digitsOnly(value))}
            keyboardType="number-pad"
            maxLength={2}
            containerClassName="flex-1"
          />
        </View>
        {errors.age ? (
          <Text className="mt-1 font-poppins text-xs text-danger">
            {errors.age}
          </Text>
        ) : null}
      </View>

      <SelectField
        label="Location (State)"
        placeholder="Any"
        options={withAny(options?.states)}
        value={draft.state}
        onChange={(value) => set("state", value)}
        search
        searchPlaceholder="Search states…"
        mode="modal"
      />

      <SelectField
        label="City"
        placeholder="Any"
        options={withAny(options?.cities)}
        value={draft.city}
        onChange={(value) => set("city", value)}
        search
        searchPlaceholder="Search cities…"
        mode="modal"
      />

      <View>
        <Text className="mb-1.5 font-poppins-medium text-sm text-ink-label">
          Salary Range (USD)
        </Text>
        <View className="flex-row items-center gap-3">
          <TextField
            placeholder="Min"
            value={draft.salaryMin}
            onChangeText={(value) => set("salaryMin", digitsOnly(value))}
            keyboardType="number-pad"
            containerClassName="flex-1"
          />
          <Text className="font-poppins text-sm text-ink-muted">to</Text>
          <TextField
            placeholder="Max"
            value={draft.salaryMax}
            onChangeText={(value) => set("salaryMax", digitsOnly(value))}
            keyboardType="number-pad"
            containerClassName="flex-1"
          />
        </View>
        {errors.salary ? (
          <Text className="mt-1 font-poppins text-xs text-danger">
            {errors.salary}
          </Text>
        ) : null}
      </View>

      <SelectField
        label="Citizenship Status"
        placeholder="Any"
        options={withAny(options?.citizenshipStatuses)}
        value={draft.citizenshipStatus}
        onChange={(value) => set("citizenshipStatus", value)}
      />

      <SelectField
        label="Marital Status"
        placeholder="Any"
        options={withAny(options?.maritalStatuses)}
        value={draft.maritalStatus}
        onChange={(value) => set("maritalStatus", value)}
      />

      <SelectField
        label="Education"
        placeholder="Any"
        options={withAny(options?.educations)}
        value={draft.education}
        onChange={(value) => set("education", value)}
        search={(options?.educations.length ?? 0) > 8}
      />

      <SelectField
        label="Relocation"
        placeholder="Any"
        options={[ANY, ...RELOCATION_OPTIONS]}
        value={draft.relocation}
        onChange={(value) => set("relocation", value)}
      />
    </View>
  );
}
