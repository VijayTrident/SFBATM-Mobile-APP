import { Pressable, Text, View } from "react-native";

import { CheckboxBox } from "@/components/ui/checkbox";

type TermsCheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
  error?: string;
};

export function TermsCheckbox({
  checked,
  onChange,
  onOpenTerms,
  onOpenPrivacy,
  error,
}: TermsCheckboxProps) {
  const toggle = () => onChange(!checked);

  return (
    <View>
      <View className="flex-row items-start gap-3">
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked }}
          accessibilityLabel="I agree to the Terms and Conditions and Privacy Policy"
          onPress={toggle}
          hitSlop={12}
          className="pt-0.5"
        >
          <CheckboxBox checked={checked} invalid={Boolean(error)} />
        </Pressable>

        {/* Tapping the sentence also toggles; the links handle their own taps. */}
        <Text
          onPress={toggle}
          accessible={false}
          className="flex-1 font-poppins text-sm leading-6 text-ink-muted"
        >
          I agree to the{" "}
          <Text
            accessibilityRole="link"
            onPress={onOpenTerms}
            className="font-poppins-semibold text-primary"
          >
            Terms and Conditions
          </Text>{" "}
          and{" "}
          <Text
            accessibilityRole="link"
            onPress={onOpenPrivacy}
            className="font-poppins-semibold text-primary"
          >
            Privacy Policy
          </Text>
          .
        </Text>
      </View>

      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          className="ml-8 mt-1 font-poppins text-xs text-danger"
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}
