import Check from "lucide-react-native/icons/check";
import ChevronDown from "lucide-react-native/icons/chevron-down";
import { useState } from "react";
import { Text, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

import { colors } from "@/constants/theme";

type SelectOption = { label: string; value: string };

type SelectFieldProps<T extends SelectOption> = {
  label: string;
  options: T[];
  value: string;
  onChange: (value: string, option: T) => void;
  placeholder?: string;
  error?: string;
  /** Adds a search box above the list. Use it for long lists. */
  search?: boolean;
  searchPlaceholder?: string;
  disabled?: boolean;
  containerClassName?: string;
  optionLabel?: (option: T) => string;
  searchField?: keyof T;
  mode?: "default" | "modal";
  /** Width of the open list, when it should be wider than the field (e.g. the whole row). */
  listWidth?: number;
  isRequired?: boolean;
};

const FONT = "Poppins_400Regular";
const TEXT = { fontFamily: FONT, fontSize: 15 } as const;
const ROW_HEIGHT = 48;

export function SelectField<T extends SelectOption>({
  label,
  options,
  value,
  onChange,
  placeholder = "Select",
  error,
  search = false,
  searchPlaceholder = "Search…",
  disabled = false,
  containerClassName,
  optionLabel,
  searchField,
  mode = "default",
  listWidth,
  isRequired = false,
}: SelectFieldProps<T>) {
  const [open, setOpen] = useState(false);
  const maxHeight = mode === "modal" ? 460 : 300;
  const selectedIndex = options.findIndex((option) => option.value === value);

  const visibleRows = Math.ceil((maxHeight - (search ? 56 : 0)) / ROW_HEIGHT);
  const lastStart = options.length - visibleRows;
  const startIndex = Math.min(selectedIndex - 2, lastStart);
  const initialScrollIndex = startIndex > 0 ? startIndex : undefined;
  const borderColor = error
    ? colors.danger
    : open
      ? colors.primary.DEFAULT
      : colors.line.DEFAULT;

  return (
    <View className={containerClassName}>
      <View className="mb-1.5 min-h-6 flex-row items-center">
        <Text className="font-poppins-medium text-sm text-ink-label">
          {label} {isRequired && <Text className="text-danger">*</Text>}
        </Text>
      </View>

      <Dropdown
        data={options}
        labelField="label"
        valueField="value"
        searchField={searchField}
        mode={mode}
        value={value || null}
        onChange={(option) => onChange(option.value, option)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        placeholder={placeholder}
        search={search}
        searchPlaceholder={searchPlaceholder}
        searchPlaceholderTextColor={colors.ink.placeholder}
        disable={disabled}
        maxHeight={maxHeight}
        accessibilityLabel={label}
        fontFamily={FONT}
        activeColor={colors.primary.tint}
        // The library's autoScroll retries every time the list grows, which
        // keeps long lists scrolling. Open at the selected row instead.
        autoScroll={false}
        flatListProps={{
          getItemLayout: (_data, index) => ({
            length: ROW_HEIGHT,
            offset: ROW_HEIGHT * index,
            index,
          }),
          initialScrollIndex,
          initialNumToRender: 12,
          keyboardShouldPersistTaps: "handled",
        }}
        // Field box: matches TextField.
        style={{
          height: 52,
          borderWidth: 1.5,
          borderColor,
          borderRadius: 12,
          backgroundColor: disabled ? colors.background : colors.surface,
          paddingLeft: 16,
          paddingRight: 12,
        }}
        placeholderStyle={{ ...TEXT, color: colors.ink.placeholder }}
        selectedTextStyle={{
          ...TEXT,
          color: colors.ink.DEFAULT,
          opacity: disabled ? 0.5 : 1,
        }}
        selectedTextProps={{ numberOfLines: 1 }}
        renderRightIcon={(visible) => (
          <ChevronDown
            size={20}
            color={visible ? colors.primary.DEFAULT : colors.ink.muted}
            style={{ transform: [{ rotate: visible ? "180deg" : "0deg" }] }}
          />
        )}
        // Open list.
        containerStyle={{
          marginTop: 6,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: colors.line.DEFAULT,
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(17, 24, 39, 0.12)",
          // The library sizes the list to the field; a modal list needs room.
          ...(mode === "modal" && {
            width: "90%",
            maxWidth: 420,
            marginTop: 0,
          }),
          ...(listWidth ? { width: listWidth } : null),
        }}
        backgroundColor={
          mode === "modal" ? "rgba(17, 24, 39, 0.45)" : undefined
        }
        inputSearchStyle={{
          ...TEXT,
          height: 44,
          borderRadius: 10,
          borderColor: colors.line.DEFAULT,
          color: colors.ink.DEFAULT,
        }}
        renderItem={(option, selected) => (
          <View
            className="flex-row items-center justify-between px-4"
            style={{ height: ROW_HEIGHT }}
          >
            <Text
              numberOfLines={1}
              className={
                selected
                  ? "flex-1 font-poppins-semibold text-[15px] text-primary"
                  : "flex-1 font-poppins text-[15px] text-ink"
              }
            >
              {optionLabel ? optionLabel(option) : option.label}
            </Text>
            {selected ? (
              <Check size={18} color={colors.primary.DEFAULT} />
            ) : null}
          </View>
        )}
      />

      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          className="mt-1 font-poppins text-xs text-danger"
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}
