# Changelog
- Unreleased: compact one-line currency rows; drag-to-reorder now moves rows live as you drag (touch, mouse, or arrow keys) and replaces the "Move up" button. "Build Android app" GitHub Action (manual run, needs an EXPO_TOKEN secret); app version numbers now kept by EAS and raised on each build. Charts: moved to the Frankfurter v2 API, which has history for about 200 currencies (AED, VND, TWD and more) instead of 30; a "Charts" button and a chart icon on each row; currencies without history are hidden from the chart pickers. Amounts use each currency's own decimals (JPY 0, KWD 3) and your device's number format. A warning shows when rates are more than 36 hours old. The top menu fits on one row on phones (shorter labels on narrow screens). When Par runs inside a preview frame that blocks outside data, charts show clearly labelled sample data instead of an error. Charts now have a dated time axis ending at "Today", place points by their real dates, and mark the latest rate with a labelled ring.
- 0.5.1: upgraded to Expo SDK 58 (React Native 0.88) so the current Expo Go app can run Par; added lockfile and .gitignore; rewrote phone setup guide.
- 0.5.0: Expo shell, native location, storage, haptics and local notifications; consolidated web and mobile source package.
- 0.4: rate alerts while open, drag ordering, expanded country mapping.
- 0.3: historical charts and PWA packaging.
- 0.2: rate fetching, saved preferences, offline cache and location suggestions.
- 0.1: interactive multi-currency prototype.
