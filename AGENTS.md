This is a plain React Native (CLI) mobile app. It does not use Expo: don't add `expo` or `expo-*` packages, Expo config plugins or EAS. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Check the docs, not your memory

React Native and its libraries ship breaking changes often. Before writing code against an API:

1. Read the installed version in `package.json` (React Native is 0.88).
2. Read that version's docs (https://reactnative.dev/docs/0.88/getting-started, or the library's README in `node_modules/<package>/README.md`).

## Commands

```bash
npm install <package>       # add a library; check it supports React Native 0.88 and the New Architecture
npm start                   # Metro dev server
npm run android             # build and run a debug build on a device or emulator
npm run ios                 # macOS only; run `cd ios && bundle exec pod install` first
npm run lint                # ESLint
npm run typecheck           # tsc --noEmit
npm run apk                 # signed release APK → android/app/build/outputs/apk/release/
npm run apk:http            # same, but allows plain-HTTP API URLs (local testing only)
npm run aab                 # signed App Bundle for Google Play
```

Run lint and typecheck before declaring any task done.

## Native projects

- `android/` and `ios/` are source code: edit them directly and commit them. Nothing regenerates them.
- After adding a library with native code, rebuild the app (`npm run android`) and, on macOS, run `pod install`.
- Fonts live in `assets/fonts/` and are linked with `npx react-native-asset`. Use the PostScript name as `fontFamily` (`Poppins-Regular`, `Poppins-Medium`, `Poppins-SemiBold`, `Poppins-Bold`).
- The splash screen is react-native-bootsplash. Regenerate it with `npx react-native-bootsplash generate assets/images/sfbatm-splash-logo.png --platforms=android,ios --background=85001F --logo-width=130 --assets-output=assets/bootsplash`.

## Release signing

- Android release builds are signed with the private key in `android/app/sfbatm-release.keystore`. Gradle reads it through `android/keystore.properties`. Neither file is in git, and a release build fails if either is missing.
- Never sign a release with `debug.keystore`: Play Protect flags those APKs as harmful.

## Environment

- Values in `.env` are read with `import { API_URL } from "@env"` (react-native-dotenv) and are inlined at build time. Declare new keys in `src/types/env.d.ts`.
- After changing `.env`, restart Metro with `npm start -- --reset-cache`.

## Navigation

- Navigation uses **React Navigation 7**. The app entry is `index.js` → `src/App.tsx`, which sets up `NavigationContainer`.
- Navigators live in `src/navigation/`. `root-navigator.tsx` picks `AuthStack`, `MemberTabs` or `AdminTabs` from the signed-in role, so signing in or out switches screens automatically, with no manual redirect. Param lists and navigation prop types are in `types.ts`, and deep links (`sfbatmmobile://…`) are in `linking.ts`.
- Screens live in `src/screens/{auth,member,admin}/`. To add one, add it to the param list in `types.ts`, register it in its navigator, and add its path to `linking.ts`.
- Navigate with `useNavigation<AuthNavigation | MemberNavigation>()` from `@react-navigation/native`.
- Docs: https://reactnavigation.org/docs/7.x/getting-started
