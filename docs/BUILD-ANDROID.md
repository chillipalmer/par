# Try Par on a phone

There are two ways. Start with Expo Go: it needs no accounts and takes a few minutes.

## Option 1: Expo Go (quickest, Android or iPhone)

Expo Go is a free app that runs Par straight from your computer while you develop it.

1. On your phone, install **Expo Go** from Google Play or the App Store. It must be the current version, because this project uses Expo SDK 58 and Expo Go only runs the latest SDK.
2. On your computer, install [Node.js](https://nodejs.org) 22.13 or newer (the "LTS" download is fine).
3. In a terminal, in this project's folder (the one with `package.json`):

   ```sh
   npm install
   npx expo start
   ```

4. A QR code appears. On Android, scan it from inside Expo Go. On iPhone, scan it with the Camera app.

Your phone and computer must be on the same Wi-Fi. If they can't see each other (office or hotel Wi-Fi), stop it and run `npx expo start --tunnel` instead.

Notes for Expo Go: rate alerts appear as local notifications, which Expo Go supports. Par stops when you close Expo Go or the terminal.

## Option 2: an installable Android app (APK)

This builds a real app on Expo's servers that you can keep on the phone without a computer running. It needs a free Expo account.

```sh
npm install
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```

The first time, EAS asks to link the project to your account and to create an Android signing key: accept both, and let EAS store the key (don't commit it to this repository). When the build finishes, open its link on your Android phone, download the APK, and allow installing from that source if asked.

There is no GitHub Actions build yet. One can be added later; it would need an `EXPO_TOKEN` repository secret.

## Device acceptance checks
- Edit each currency and check equivalent amounts and inverse rates.
- Add, remove, reorder currencies; restart and verify persistence.
- Refresh rates online; reopen offline and verify timestamp and cached rates.
- Grant and deny location access; verify confirmation before adding a currency.
- Open historical charts, including unsupported pairs and offline states.
- Create a rate alert and check notification permissions and delivery while open.
- Check dark mode, keyboard, safe areas and touch gestures.

Background alerts are not implemented.

## What has been checked
On 2026-12-03, in a cloud environment: dependencies install cleanly on Expo SDK 58, `npx expo install --check` reports them aligned, the JavaScript bundles for Android and iOS build without errors, and `npx expo prebuild --platform android` generates the native project. A full native Android compile and on-device testing have not been done yet: the Android SDK download was blocked in that environment.
