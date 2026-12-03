# Par
A minimalist multi-currency converter with editable amounts, cross rates, historical charts and opt-in local currency suggestions.

## Run locally
Mobile: install Node.js, run `npm install`, `npx expo install --fix`, then `npx expo start`.
Web: serve `web/` using a static HTTPS host (localhost is suitable for development).

See [mobile notes](docs/MOBILE.md) and [Android build instructions](docs/BUILD-ANDROID.md). The manual Android workflow requires an Expo project configured with EAS and an EXPO_TOKEN repository secret. No credentials are included.

Development snapshot 0.5.0; not compiled or device-tested. Reference rates are periodic, historical coverage varies, and alerts only run while open.
