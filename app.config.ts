import type { ConfigContext, ExpoConfig } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => {
  const allowHttp = process.env.ALLOW_HTTP === "true";

  return {
    ...(config as ExpoConfig),
    plugins: (config.plugins ?? []).map((plugin) =>
      plugin === "expo-build-properties"
        ? [
            "expo-build-properties",
            { android: { usesCleartextTraffic: allowHttp } },
          ]
        : plugin,
    ),
  };
};
