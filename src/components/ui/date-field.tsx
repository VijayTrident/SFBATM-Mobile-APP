import { DateTimePicker } from "@expo/ui/community/datetime-picker";
import Calendar from "lucide-react-native/icons/calendar";
import { useState } from "react";
import { Modal, Platform, Pressable, Text, View } from "react-native";

import { TextField } from "@/components/ui/text-field";
import { colors } from "@/constants/theme";

type DateFieldProps = {
  label: string;
  /** "YYYY-MM-DD", or "" when empty. */
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  minimumDate?: Date;
  maximumDate?: Date;
  containerClassName?: string;
  isRequired?: boolean;
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Local date → "YYYY-MM-DD". */
export const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** "YYYY-MM-DD" → local midnight, so the picker shows the same day in every time zone. */
const fromIsoDate = (value: string) => {
  const [y, m, d] = value.split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : undefined;
};

/** "6 Jun 2000": day and month can't be mixed up, unlike 06/06. */
const formatDate = (value: string) => {
  const date = fromIsoDate(value);
  return date
    ? `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
    : "";
};

export function DateField({
  label,
  value,
  onChange,
  placeholder = "Select date",
  error,
  minimumDate,
  maximumDate,
  containerClassName,
  isRequired = false,
}: DateFieldProps) {
  const [open, setOpen] = useState(false);
  const initial = fromIsoDate(value) ?? maximumDate ?? new Date();
  const [draft, setDraft] = useState(initial);

  if (Platform.OS === "web") {
    return (
      <TextField
        label={label}
        placeholder="YYYY-MM-DD"
        value={value}
        onChangeText={onChange}
        error={error}
        containerClassName={containerClassName}
      />
    );
  }

  const borderColor = error
    ? colors.danger
    : open
      ? colors.primary.DEFAULT
      : colors.line.DEFAULT;

  const openPicker = () => {
    setDraft(initial);
    setOpen(true);
  };

  return (
    <View className={containerClassName}>
      <View className="mb-1.5 min-h-6 flex-row items-center">
        <Text className="font-poppins-medium text-sm text-ink-label">
          {label} {isRequired && <Text className="text-danger">*</Text>}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value ? formatDate(value) : "not set"}`}
        onPress={openPicker}
        className="min-h-[52px] flex-row items-center justify-between rounded-xl bg-surface pl-4 pr-3"
        style={{ borderWidth: 1.5, borderColor }}
      >
        <Text
          className={
            value
              ? "font-poppins text-[15px] text-ink"
              : "font-poppins text-[15px] text-ink-placeholder"
          }
        >
          {value ? formatDate(value) : placeholder}
        </Text>
        <Calendar size={20} color={colors.ink.muted} />
      </Pressable>

      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          className="mt-1 font-poppins text-xs text-danger"
        >
          {error}
        </Text>
      ) : null}

      {/* Android: a system dialog that opens when mounted. */}
      {open && Platform.OS === "android" ? (
        <DateTimePicker
          value={initial}
          mode="date"
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          accentColor={colors.primary.DEFAULT}
          onValueChange={(_event, date) => {
            setOpen(false);
            onChange(toIsoDate(date));
          }}
          onDismiss={() => setOpen(false)}
        />
      ) : null}

      {/* iOS: the picker is always inline, so show it in a bottom sheet. */}
      {Platform.OS === "ios" ? (
        <Modal
          visible={open}
          transparent
          animationType="slide"
          onRequestClose={() => setOpen(false)}
        >
          <Pressable
            accessibilityLabel="Close"
            className="flex-1"
            style={{ backgroundColor: "rgba(17, 24, 39, 0.45)" }}
            onPress={() => setOpen(false)}
          />
          <View className="rounded-t-3xl bg-surface px-4 pb-10 pt-2">
            <View className="flex-row items-center justify-between py-2">
              <Pressable onPress={() => setOpen(false)} hitSlop={8}>
                <Text className="font-poppins text-base text-ink-muted">
                  Cancel
                </Text>
              </Pressable>
              <Text className="font-poppins-semibold text-base text-ink">
                {label}
              </Text>
              <Pressable
                hitSlop={8}
                onPress={() => {
                  setOpen(false);
                  onChange(toIsoDate(draft));
                }}
              >
                <Text className="font-poppins-semibold text-base text-primary">
                  Done
                </Text>
              </Pressable>
            </View>
            <DateTimePicker
              value={draft}
              mode="date"
              display="spinner"
              minimumDate={minimumDate}
              maximumDate={maximumDate}
              accentColor={colors.primary.DEFAULT}
              themeVariant="light"
              onValueChange={(_event, date) => setDraft(date)}
            />
          </View>
        </Modal>
      ) : null}
    </View>
  );
}
