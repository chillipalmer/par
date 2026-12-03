# Par
A minimalist multi-currency converter with editable amounts, cross rates, historical charts and opt-in local currency suggestions.

## Run locally
Mobile: install Node.js 22.13 or newer, run `npm install`, then `npx expo start` and scan the QR code with the Expo Go app.
Web: serve `web/` using a static HTTPS host (localhost is suitable for development).

To build an installable Android app from GitHub, see Option 3 in the same guide. See [Try Par on a phone](docs/BUILD-ANDROID.md) and [mobile notes](docs/MOBILE.md). No credentials are included.

Development snapshot 0.5.1 on Expo SDK 58. The app bundles cleanly but has not yet been compiled natively or tested on a device. Reference rates are periodic, historical coverage varies, and alerts only run while open.
