import { useState } from "react";
import {
  Image,
  View,
  type ImageProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

type Size = { width: number; height: number };

type TopAlignedImageProps = Omit<
  ImageProps,
  "source" | "style" | "resizeMode"
> & {
  uri: string;
  /** Applied to the clipping box, e.g. opacity. The box fills its parent. */
  style?: StyleProp<ViewStyle>;
};

/**
 * Fills its parent like resizeMode="cover", but keeps the top of the image in
 * view instead of the center, so faces in portrait photos aren't cut off.
 * React Native's Image has no object-position, so the image is sized from its
 * natural dimensions and pinned to the top of a clipping box.
 */
export function TopAlignedImage({
  uri,
  style,
  onLoad,
  ...rest
}: TopAlignedImageProps) {
  const [box, setBox] = useState<Size>();
  const [natural, setNatural] = useState<Size>();

  let imageStyle;
  if (box && natural && natural.width > 0 && natural.height > 0) {
    const scale = Math.max(
      box.width / natural.width,
      box.height / natural.height,
    );
    const width = natural.width * scale;
    const height = natural.height * scale;
    imageStyle = {
      position: "absolute" as const,
      top: -40,
      left: (box.width - width) / 2,
      width,
      height,
    };
  } else {
    // Until both sizes are known: keep the space, hide the image so it
    // doesn't flash centered and then jump.
    imageStyle = {
      width: "100%" as const,
      height: "100%" as const,
      opacity: 0,
    };
  }

  return (
    <View
      style={[{ width: "100%", height: "100%", overflow: "hidden" }, style]}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        setBox((prev) =>
          prev?.width === width && prev.height === height
            ? prev
            : { width, height },
        );
      }}
    >
      <Image
        {...rest}
        source={{ uri }}
        resizeMode="stretch"
        style={imageStyle}
        onLoad={(e) => {
          const { width, height } = e.nativeEvent.source;
          setNatural({ width, height });
          onLoad?.(e);
        }}
      />
    </View>
  );
}
