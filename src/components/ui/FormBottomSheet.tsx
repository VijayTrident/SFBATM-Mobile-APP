import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetFooter,
  BottomSheetFooterProps,
  BottomSheetModal,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { X } from "lucide-react-native";
import React, { useCallback, useEffect, useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "@/constants/theme";
import { Button } from "./button";

interface FormBottomSheetProps {
  visible: boolean;
  title: string;
  description?: string;
  mode?: "create" | "edit";
  children: React.ReactNode;
  onClose?: () => void;
  onSubmit?: () => void | Promise<void>;
  loading?: boolean;
  disabled?: boolean;
  isFooter?: boolean;
  submitText?: string;
  cancelText?: string;
  snapPoints?: (string | number)[];
}

const FormBottomSheet = ({
  visible,
  title,
  description,
  mode = "create",
  children,
  onClose,
  onSubmit,
  loading = false,
  disabled = false,
  isFooter = true,
  submitText,
  cancelText = "Cancel",
  snapPoints = ["75%", "95%"],
}: FormBottomSheetProps) => {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const insets = useSafeAreaInsets();

  const isPresentedRef = useRef(false);

  useEffect(() => {
    if (visible && !isPresentedRef.current) {
      isPresentedRef.current = true;
      bottomSheetRef.current?.present();
    } else if (!visible && isPresentedRef.current) {
      bottomSheetRef.current?.dismiss();
    }
  }, [visible]);

  const handleDismiss = useCallback(() => {
    isPresentedRef.current = false;
    onClose && onClose();
  }, [onClose]);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior={loading ? "none" : "close"}
        opacity={0.5}
      />
    ),
    [loading],
  );

  const renderFooter = useCallback(
    (props: BottomSheetFooterProps) => (
      <BottomSheetFooter {...props} bottomInset={insets.bottom}>
        <View className="flex-row gap-3 border-t border-line bg-surface px-5 pb-4 pt-4">
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: loading }}
            disabled={loading}
            onPress={onClose}
            className={`flex-1 items-center justify-center rounded-full border border-line-strong bg-surface active:bg-primary-tint ${
              loading ? "opacity-50" : ""
            }`}
            style={{ minHeight: 52 }}
          >
            <Text className="font-poppins-semibold text-base text-ink-label">
              {cancelText}
            </Text>
          </Pressable>

          <View className="flex-1">
            <Button
              label={submitText ?? (mode === "create" ? "Create" : "Update")}
              onPress={() => onSubmit && void onSubmit()}
              disabled={disabled}
              loading={loading}
            />
          </View>
        </View>
      </BottomSheetFooter>
    ),
    [
      insets.bottom,
      loading,
      disabled,
      onClose,
      onSubmit,
      cancelText,
      submitText,
      mode,
    ],
  );

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      enableDynamicSizing={false}
      enablePanDownToClose={!loading}
      enableDismissOnClose
      onDismiss={handleDismiss}
      backdropComponent={renderBackdrop}
      footerComponent={isFooter ? renderFooter : undefined}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
      backgroundStyle={{
        backgroundColor: colors.surface,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
      }}
      handleIndicatorStyle={{
        backgroundColor: colors.line.strong,
        width: 44,
        height: 5,
      }}
    >
      {/* Header */}
      <View className="border-b border-line px-5 pb-4 pt-1">
        <View className="flex-row items-center justify-between gap-3">
          <View className="flex-1 flex-row items-center gap-3">
            <View className="h-6 w-1 rounded-full bg-primary" />
            <Text
              accessibilityRole="header"
              numberOfLines={1}
              className="flex-1 font-poppins-bold text-xl text-ink"
            >
              {title}
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close form"
            hitSlop={8}
            onPress={onClose}
            disabled={loading}
            className="h-9 w-9 items-center justify-center rounded-full bg-primary-tint active:opacity-70"
          >
            <X size={18} color={colors.primary.DEFAULT} />
          </Pressable>
        </View>

        {description ? (
          <Text className="mt-2 pl-4 font-poppins text-sm text-ink-muted">
            {description}
          </Text>
        ) : null}
      </View>

      {/* Dynamic form content */}
      <BottomSheetScrollView
        keyboardShouldPersistTaps="handled"
        enableFooterMarginAdjustment
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 24,
        }}
      >
        {children}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
};

export default FormBottomSheet;
