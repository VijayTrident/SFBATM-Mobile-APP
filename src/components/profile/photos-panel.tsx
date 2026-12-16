import { File as FsFile } from "expo-file-system";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import Camera from "lucide-react-native/icons/camera";
import Eye from "lucide-react-native/icons/eye";
import EyeOff from "lucide-react-native/icons/eye-off";
import Lock from "lucide-react-native/icons/lock";
import Star from "lucide-react-native/icons/star";
import Trash2 from "lucide-react-native/icons/trash-2";
import { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  Switch,
  Text,
  View,
} from "react-native";

import { FormError } from "@/components/ui/form-error";
import { colors, primaryGradient } from "@/constants/theme";
import { fileUrl } from "@/services/api";
import {
  useDeletePhotoMutation,
  useSetPhotoPrivacyMutation,
  useSetPhotoVisibilityMutation,
  useSetPrimaryPhotoMutation,
  useUploadPhotosMutation,
} from "@/services/profile-api";
import type { OwnProfile, ProfilePhoto } from "@/types/profile";
import { getApiErrorMessage } from "@/utils/api-error";
import ConfirmationModal from "../ui/ConfirmationModal";

// Same limits as the backend's upload middleware.
const MAX_PHOTOS = 5;
const MAX_BYTES = 5 * 1024 * 1024;
type PhotosPanelProps = {
  profile: OwnProfile;
};

/**
 * One picked image as a FormData part.
 *
 * SDK 58's global fetch is expo/fetch, which can't send React Native's
 * `{ uri, name, type }` parts (the request fails as "Can't reach the server").
 * It sends Blobs, and expo-file-system's File is a Blob that carries the file's
 * name and MIME type. On web the picker already gives a real File.
 */
function toUploadPart(asset: ImagePicker.ImagePickerAsset): Blob {
  return asset.file ?? new FsFile(asset.uri);
}

export function PhotosPanel({ profile }: Readonly<PhotosPanelProps>) {
  const photos = profile.photos ?? [];
  const allHidden = Boolean(profile.photosHidden);

  const [pickError, setPickError] = useState<string>();
  const [busyId, setBusyId] = useState<string>();
  // The photo waiting for "Delete" in the confirmation modal; the modal shows while it's set.
  const [pendingDeleteId, setPendingDeleteId] = useState<string>();

  const [uploadPhotos, upload] = useUploadPhotosMutation();
  const [deletePhoto, del] = useDeletePhotoMutation();
  const [setPrimaryPhoto, primary] = useSetPrimaryPhotoMutation();
  const [setPhotoVisibility, visibility] = useSetPhotoVisibilityMutation();
  const [setPhotoPrivacy, privacy] = useSetPhotoPrivacyMutation();

  const apiError =
    upload.error ??
    del.error ??
    primary.error ??
    visibility.error ??
    privacy.error;
  const error =
    pickError ?? (apiError ? getApiErrorMessage(apiError) : undefined);

  const resetErrors = () => {
    setPickError(undefined);
    upload.reset();
    del.reset();
    primary.reset();
    visibility.reset();
    privacy.reset();
  };

  const runOnPhoto = async (id: string, action: () => Promise<unknown>) => {
    resetErrors();
    setBusyId(id);
    try {
      await action();
    } catch {
      // Shown through `error`.
    } finally {
      setBusyId(undefined);
    }
  };

  const addPhotos = async () => {
    resetErrors();
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      selectionLimit: MAX_PHOTOS - photos.length,
      quality: 0.8,
    });
    if (result.canceled || !result.assets.length) return;
    console.log("====================================");
    console.log("result", result);
    console.log("====================================");
    const assets = result.assets.slice(0, MAX_PHOTOS - photos.length);

    if (assets.some((a) => a.fileSize && a.fileSize > MAX_BYTES)) {
      setPickError("Each photo must be 5MB or smaller.");
      return;
    }

    const form = new FormData();
    assets.forEach((asset) => form.append("photos", toUploadPart(asset)));
    try {
      await uploadPhotos(form).unwrap();
    } catch {
      // Shown through `error`.
    }
  };

  const removePhoto = (id: string) =>
    runOnPhoto(id, () => deletePhoto(id).unwrap());

  function confirmDelete(id: string) {
    if (Platform.OS === "web") {
      if (window.confirm("Delete this photo? This can't be undone.")) {
        void removePhoto(id);
      }
      return;
    }
    setPendingDeleteId(id);
  }

  return (
    <View className="gap-4">
      {/* Hide all photos */}
      <View className="flex-row items-center gap-3 rounded-xl border border-line px-3 py-2.5">
        {allHidden ? (
          <Lock size={18} color={colors.secondary.DEFAULT} />
        ) : (
          <EyeOff size={18} color={colors.ink.muted} />
        )}
        <View className="flex-1">
          <Text className="font-poppins-semibold text-sm text-ink">
            Hide all photos
          </Text>
          <Text className="font-poppins text-xs text-ink-muted">
            {allHidden
              ? "Other members see your initials instead of photos."
              : "Hide every photo from other members at once."}
          </Text>
        </View>
        <Switch
          accessibilityLabel="Hide all photos from other members"
          value={allHidden}
          disabled={privacy.isLoading}
          onValueChange={(hidden) => {
            resetErrors();
            setPhotoPrivacy({ hidden }).catch(() => {});
          }}
          trackColor={{
            false: colors.line.strong,
            true: colors.secondary.DEFAULT,
          }}
          thumbColor="#FFFFFF"
        />
      </View>

      <FormError message={error} />

      {/* Photo grid: two per row */}
      <View
        className="flex-row flex-wrap justify-between"
        style={{ rowGap: 12 }}
      >
        {photos.map((photo) => (
          <PhotoTile
            key={photo.id}
            photo={photo}
            allHidden={allHidden}
            busy={busyId === photo.id}
            onSetPrimary={() =>
              runOnPhoto(photo.id, () => setPrimaryPhoto(photo.id).unwrap())
            }
            onToggleHidden={() =>
              runOnPhoto(photo.id, () =>
                setPhotoVisibility({
                  id: photo.id,
                  isHidden: !photo.isHidden,
                }).unwrap(),
              )
            }
            onDelete={() => confirmDelete(photo.id)}
          />
        ))}

        {photos.length < MAX_PHOTOS ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add photo"
            onPress={addPhotos}
            disabled={upload.isLoading}
            className="items-center justify-center gap-2 rounded-2xl border-2 border-dashed active:opacity-70"
            style={{
              width: "48%",
              height: "48%",
              aspectRatio: 1,
              borderColor: "rgba(133, 0, 31, 0.22)",
              backgroundColor: "rgba(133, 0, 31, 0.02)",
            }}
          >
            <LinearGradient
              colors={primaryGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {upload.isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Camera size={20} color="#FFFFFF" />
              )}
            </LinearGradient>
            <View className="items-center">
              <Text className="font-poppins-semibold text-[13px] text-ink-label">
                {upload.isLoading ? "Uploading…" : "Add Photo"}
              </Text>
              <Text className="font-poppins text-[11px] text-ink-muted">
                {photos.length} of {MAX_PHOTOS} added
              </Text>
            </View>
          </Pressable>
        ) : null}
      </View>

      <Text className="font-poppins text-xs text-ink-placeholder">
        Up to {MAX_PHOTOS} photos, JPG/PNG/WebP, max 5MB each.
      </Text>

      <ConfirmationModal
        visible={pendingDeleteId !== undefined}
        title="Delete Photo"
        message="Are you sure you want to delete this photo? This can't be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        onConfirm={() => {
          const id = pendingDeleteId;
          setPendingDeleteId(undefined);
          if (id) void removePhoto(id);
        }}
        onCancel={() => setPendingDeleteId(undefined)}
      />
    </View>
  );
}

type PhotoTileProps = {
  photo: ProfilePhoto;
  allHidden: boolean;
  busy: boolean;
  onSetPrimary: () => void;
  onToggleHidden: () => void;
  onDelete: () => void;
};

function PhotoTile({
  photo,
  allHidden,
  busy,
  onSetPrimary,
  onToggleHidden,
  onDelete,
}: Readonly<PhotoTileProps>) {
  const hiddenFromOthers = allHidden || photo.isHidden;

  return (
    <View
      className="overflow-hidden rounded-2xl bg-ink"
      style={{
        width: "48%",
        aspectRatio: 1,
        borderWidth: photo.isPrimary ? 2 : 0,
        borderColor: colors.secondary.DEFAULT,
      }}
    >
      <Image
        source={{ uri: fileUrl(photo.url) }}
        style={{
          width: "100%",
          height: "100%",
          opacity: hiddenFromOthers ? 0.6 : 1,
        }}
        contentFit="cover"
        transition={150}
        accessibilityIgnoresInvertColors
      />

      <View className="absolute left-2 top-2 flex-row flex-wrap gap-1">
        {photo.isPrimary ? (
          <Badge
            icon={<Star size={10} color="#3a2400" />}
            label="Primary"
            gold
          />
        ) : null}

        {allHidden ? (
          <Badge icon={<Lock size={10} color="#FFFFFF" />} label="Private" />
        ) : photo.isHidden ? (
          <Badge icon={<EyeOff size={10} color="#FFFFFF" />} label="Hidden" />
        ) : null}
      </View>

      <View className="absolute bottom-2 left-0 right-0 items-center">
        <View
          className="flex-row items-center rounded-full px-1"
          style={{ backgroundColor: "rgba(24, 10, 14, 0.65)" }}
        >
          {busy ? (
            <View className="h-9 w-24 items-center justify-center">
              <ActivityIndicator size="small" color="#FFFFFF" />
            </View>
          ) : (
            <>
              {photo.isPrimary ? null : (
                <TileAction
                  label="Set as primary photo"
                  onPress={onSetPrimary}
                  icon={<Star size={16} color={colors.secondary.light} />}
                />
              )}
              <TileAction
                label={photo.isHidden ? "Show this photo" : "Hide this photo"}
                onPress={onToggleHidden}
                icon={
                  photo.isHidden ? (
                    <Eye size={16} color="#FFFFFF" />
                  ) : (
                    <EyeOff size={16} color="#FFFFFF" />
                  )
                }
              />
              <TileAction
                label="Delete photo"
                onPress={onDelete}
                icon={<Trash2 size={16} color="#FCA5A5" />}
              />
            </>
          )}
        </View>
      </View>
    </View>
  );
}

function TileAction({
  label,
  icon,
  onPress,
}: Readonly<{ label: string; icon: React.ReactNode; onPress: () => void }>) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={4}
      className="h-9 w-9 items-center justify-center rounded-full active:bg-white/20"
    >
      {icon}
    </Pressable>
  );
}

function Badge({
  icon,
  label,
  gold = false,
}: Readonly<{ icon: React.ReactNode; label: string; gold?: boolean }>) {
  return (
    <View
      className="flex-row items-center gap-1 rounded-full px-2 py-0.5"
      style={{
        backgroundColor: gold
          ? colors.secondary.light
          : "rgba(20, 10, 12, 0.6)",
      }}
    >
      {icon}
      <Text
        className="font-poppins-bold text-[9px] uppercase"
        style={{ color: gold ? "#3a2400" : "#FFFFFF", letterSpacing: 0.4 }}
      >
        {label}
      </Text>
    </View>
  );
}
