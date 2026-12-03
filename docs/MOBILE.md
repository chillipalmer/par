# Par v0.5 mobile development project
Expo SDK 54 React Native shell embedding the existing v0.4 web UI. Not a fully native UI rewrite. Native foreground location/reverse geocoding, AsyncStorage mirror, haptic button feedback and local notifications for alerts evaluated while open. No background monitoring or remote push service.

Install Node.js and run `npm install`, then `npx expo install --fix` and `npx expo start`. For device builds use `npx expo run:android` or `npx expo run:ios` (macOS/Xcode required for local iOS builds), or configure EAS with `npx eas-cli build:configure` and `npx eas-cli build --profile preview --platform android`. Set unique application identifiers before distribution. Native development builds are recommended for notification testing.

Not compiled or device-tested here. Verify dependency compatibility, API CORS/network access, storage restoration, location denial, notification permissions, drag gestures, charts and offline operation on both platforms. Rates are periodically refreshed reference rates; historical coverage is limited by Frankfurter. Alerts do not run when closed. No credentials or signing keys included.
