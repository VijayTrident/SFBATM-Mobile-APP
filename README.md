# SFBATM Mobile

The San Francisco Bay Area Tamil Manram mobile app, built with React Native 0.88.

## Requirements

- Node.js 22.11 or later
- Android: Android Studio with the Android SDK, and JDK 17
- iOS (macOS only): Xcode, Ruby and CocoaPods

## Get started

```bash
npm install
npm start            # Metro dev server; keep it running
npm run android      # in a second terminal
```

For iOS, on a Mac:

```bash
bundle install
cd ios && bundle exec pod install && cd ..
npm run ios
```

## Configuration

`.env` holds build-time settings:

```bash
API_URL=https://www.sfbatmkalyanam.com
# IS_ANNOUNCEMENT_TAB_VISIBLE=true
```

After changing it, restart Metro with `npm start -- --reset-cache`.

## Release builds

Android release builds are signed with a private key that is not in git:

- `android/app/sfbatm-release.keystore`
- `android/keystore.properties`

Keep backups of both somewhere safe. Without them you can't ship updates that install over the existing app.

```bash
npm run apk          # APK: android/app/build/outputs/apk/release/app-release.apk
npm run aab          # App Bundle for Google Play: android/app/build/outputs/bundle/release/
npm run apk:http     # APK that may call a plain-HTTP API (local testing only)
```

## Project structure

```text
index.js              App entry
src/App.tsx           Providers and navigation container
src/navigation/       Navigators, route types and deep links
src/screens/          Screens, grouped by auth / member / admin
src/components/       UI components
src/services/         API clients (RTK Query)
src/store/            Redux store
assets/fonts/         Poppins, linked into the native projects
android/, ios/        Native projects (committed; edit directly)
```
