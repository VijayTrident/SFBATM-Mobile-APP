import { useState, type ComponentRef, type ReactNode, type Ref } from "react";
import { Text, TextInput, View, type TextInputProps } from "react-native";

import { colors } from "@/constants/theme";

type TextFieldProps = Omit<TextInputProps, "onFocus" | "onBlur"> & {
  label: string;
  error?: string;
  /** Shown opposite the label, e.g. a link. */
  labelAction?: ReactNode;
  /** Shown inside the field, after the text. */
  trailing?: ReactNode;
  ref?: Ref<ComponentRef<typeof TextInput>>;
  containerClassName?: string;
  disabled?: boolean;
  isRequired?: boolean;
};

export function TextField({
  label,
  error,
  labelAction,
  trailing,
  ref,
  containerClassName,
  disabled = false,
  isRequired = false,
  ...inputProps
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const borderColor = error
    ? colors.danger
    : focused
      ? colors.primary.DEFAULT
      : colors.line.DEFAULT;

  return (
    <View className={containerClassName}>
      <View className="mb-1.5 min-h-6 flex-row items-center justify-between">
        <Text className="font-poppins-medium text-sm text-ink-label">
          {label} {isRequired ? <Text className="text-danger">*</Text> : null}
        </Text>
        {labelAction}
      </View>
      <View
        className="min-h-[52px] flex-row items-center rounded-xl bg-surface"
        style={{ borderWidth: 1.5, borderColor }}
      >
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          placeholderTextColor={colors.ink.placeholder}
          selectionColor={colors.primary.DEFAULT}
          {...inputProps}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex-1 px-4 font-poppins text-ink web:outline-none"
          style={[styles.input, inputProps.style, disabled && styles.disabled]}
          aria-disabled={disabled}
        />
        {trailing}
      </View>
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

const styles = {
  input: {
    height: 40,
    paddingVertical: 0,
    fontSize: 15,
    textAlignVertical: "center" as const,
    includeFontPadding: false,
  },
  disabled: {
    opacity: 0.6,
    textColor: colors.ink.muted,
  },
};
