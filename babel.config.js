module.exports = {
  presets: [
    "module:@react-native/babel-preset",
    // NativeWind's className support; also adds the Reanimated/Worklets plugin.
    "nativewind/babel",
  ],
  plugins: [
    // Must run before other plugins.
    "babel-plugin-react-compiler",
    [
      "module-resolver",
      {
        root: ["./"],
        extensions: [".ios.js", ".android.js", ".js", ".jsx", ".ts", ".tsx", ".json"],
        alias: {
          "^@/assets/(.+)": "./assets/\\1",
          "^@/(.+)": "./src/\\1",
        },
      },
    ],
    // Values from .env, read with `import { API_URL } from "@env"`.
    [
      "module:react-native-dotenv",
      { moduleName: "@env", path: ".env", safe: false, allowUndefined: true },
    ],
  ],
};
