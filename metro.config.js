const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");
const { withNativeWind } = require("nativewind/metro");

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);
const { sourceExts } = defaultConfig.resolver;

const config = mergeConfig(defaultConfig, {
  resolver: {
    sourceExts: [
      "ts",
      "tsx",
      ...sourceExts.filter((ext) => ext !== "ts" && ext !== "tsx"),
    ],
  },
});

module.exports = withNativeWind(config, { input: "./global.css" });