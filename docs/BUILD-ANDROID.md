# Build Par for Android

Install Node.js 22, extract this project, and open a terminal in par-mobile.

```sh
npm install
npx expo install --fix
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build --platform android --profile preview
```

Create a free Expo account if needed. Accept Android signing key generation if prompted. The preview profile requests an APK rather than an AAB. Download the APK from the completed build page, open it on Android and approve installation from that source if prompted.

Optional GitHub workflow: first complete an interactive EAS build to link the project and configure signing. Commit the resulting app configuration and lockfile. Push the contents of par-mobile to the repository root, add an EXPO_TOKEN repository secret, then run Build Par Android APK from Actions. Do not commit credentials.

## Device acceptance checks
- Edit each currency and check equivalent amounts and inverse rates.
- Add, remove, reorder currencies; restart and verify persistence.
- Refresh rates online; reopen offline and verify timestamp and cached rates.
- Grant and deny location access; verify confirmation before adding a currency.
- Open historical charts, including unsupported pairs and offline states.
- Create a rate alert and check notification permissions and delivery while open.
- Check dark mode, keyboard, safe areas and touch gestures.

Background alerts are not implemented. This project has not been compiled or device-tested in the current environment: npm registry access failed and Android SDK/Gradle are unavailable. The workflow is untested and requires Expo credentials and initial project setup.
