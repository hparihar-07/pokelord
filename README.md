# Pokelord

Pokelord is a small, modern React Native app built with Expo and the Expo Router. It showcases a simple, fast UI for browsing Pokémon-style data and demonstrates an up-to-date Expo setup (Expo SDK ~54) with typed routes and common React Navigation patterns.

## Highlights

- Built with Expo (~54) and React 19
- Uses `expo-router` and typed routes for a clean file-based navigation experience
- Fast dev loop with `expo start` and easy device previews (Android / iOS / web)
- Example screens in `app/` including `PokemonDetail.tsx` and a root layout

## Screenshot

Add screenshots to `assets/images/` and reference them here. Example:

![App screenshot](./assets/images/poke1.jpg)
![App screenshot](./assets/images/poke2.jpg)


## Quickstart

Prerequisites

- Node.js (recommended: active LTS — v18+)
- npm or Yarn
- (Optional) Expo CLI installed globally: `npm install -g expo-cli`

Install dependencies

```powershell
npm install
```

Start the dev server (Metro / Expo)

```powershell
npm run start
```

Run on a device or emulator

- Android: `npm run android` (will open Expo dev tools and attempt to run on an Android device/emulator)
- iOS: `npm run ios` (macOS only; opens the iOS simulator)
- Web: `npm run web`

Available scripts (from `package.json`)

- `start` — starts Expo Dev Tools (`expo start`)
- `android` — starts and opens Android (`expo start --android`)
- `ios` — starts and opens iOS (`expo start --ios`)
- `web` — starts web preview (`expo start --web`)
- `lint` — run ESLint via `expo lint`
- `reset-project` — custom project reset helper: `node ./scripts/reset-project.js`

## Project structure

Key files and folders:

- `app/` — app routes and screens (uses `expo-router` file-based routing)
  - `_layout.tsx` — shared layout and navigation wrapper
  - `index.tsx` — home / list screen
  - `PokemonDetail.tsx` — detail screen for a selected Pokémon
- `assets/` — images and icons (app icon, splash images)
- `app.json` — Expo configuration (icons, splash, plugins)
- `package.json` — scripts and dependencies



