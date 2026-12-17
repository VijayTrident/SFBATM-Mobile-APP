const { defineConfig } = require("eslint/config");
const reactNativeConfig = require("@react-native/eslint-config/flat");

// The preset's Flow rules don't run on ESLint 9, and this project has no Flow code.
const flowRulesOff = Object.fromEntries(
  [reactNativeConfig]
    .flat()
    .flatMap((c) => Object.keys(c.rules ?? {}))
    .filter((rule) => rule.startsWith("ft-flow/"))
    .map((rule) => [rule, "off"]),
);

module.exports = defineConfig([
  reactNativeConfig,
  {
    rules: {
      ...flowRulesOff,
      // Formatting is left to Prettier (with the Tailwind plugin).
      "prettier/prettier": "off",
      quotes: "off",
      "react-native/no-inline-styles": "off",
      // `void promise` marks fire-and-forget calls on purpose.
      "no-void": "off",
      // Navigation options such as `tabBarIcon` take render functions.
      "react/no-unstable-nested-components": ["warn", { allowAsProps: true }],
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  {
    ignores: ["android/*", "ios/*", "node_modules/*", "coverage/*"],
  },
]);
