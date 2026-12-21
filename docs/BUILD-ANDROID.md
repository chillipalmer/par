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

## Option 3: build from GitHub (no computer needed)

This does the same build as Option 2, started from GitHub. You can do it all from a phone browser.

One-time setup:
1. Sign in at [expo.dev](https://expo.dev), open your account settings, go to **Access tokens**, and create a token. Copy it.
2. On GitHub, open this repository, then **Settings → Secrets and variables → Actions → New repository secret**. Name it `EXPO_TOKEN` and paste the token.

Each build:
1. Open the **Actions** tab, choose **Build Android app**, then **Run workflow**.
2. When the run finishes (about two minutes), open it. Its summary has a link to the build on expo.dev.
3. Open that link on your Android phone. When the build is done, tap **Install** and allow installing from that source if asked.

The first run creates the Expo project and the Android signing key in your Expo account. Expo keeps the key, so later builds install as updates over the earlier one.

## Option 4: build from Expo's website (free, no GitHub minutes)

Uses Expo's free plan (up to 15 Android builds a month) and doesn't use GitHub Actions at all.

One-time setup, on expo.dev:
1. Open your project, **par-currency**, then **GitHub** in the project menu (Project settings). Tap **Install GitHub app** (or **Connect**), allow it, and choose the **par** repository.
2. If asked, also connect your GitHub account under your Expo account settings → **Connections**.

Each build:
1. On the project's **Builds** page, tap **Build from GitHub**.
2. Choose branch **main**, platform **Android**, profile **preview**, and start it.
3. When it finishes, open the build and tap **Install**.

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
