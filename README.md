# PayDemo — Dark-Mode Payment UI Clone (Expo / React Native)

A standalone, **UI-only** mobile application inspired by the supplied dark-mode payment screenshots. Built with **React Native + Expo (SDK 58) + TypeScript + React Navigation + Lucide React Native**, tuned for entry-level Android devices (**Redmi A2, Android 13 Go Edition, 720×1600 / 360×800 dp, 4GB RAM**).

> **DEMO DISCLAIMER**: PayDemo uses 100% synthetic data and original demo branding. Every balance, PIN screen, and receipt carries a visible **DEMO** label. No real UPI, bank, card, or payment integrations exist.

## Screens Included (24)

- **Main Tabs**: `Home`, `Search`, `Alerts` (Notifications), `History`, plus floating center **`Scan any QR`** button
- **Banking & PIN Simulation**: `Check Balance`, `Add new bank account`, `Set Demo PIN Method`, `Enter Demo PIN` (light sheet), `Balance Result`
- **Payments & Chat**: `Send Money`, `To Mobile Number`, `To Bank & Self A/c`, `Contact Chat` (payment bubbles), `Pay Amount`, `Transaction Details` (demo receipt with copy/share), `History Filters` (split-pane), `My Categories`, `Split Expenses`
- **Bills & Account**: `Recharge & Bills Hub`, `Mobile Recharge`, `Electricity Bill`, `Profile`, `Settings` (with Low-RAM Mode toggle), `Offers & Rewards` (interactive scratch cards), `Splash`

## Run Locally

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go on Android, or run `npx expo start --android`.

## Build & Install Standalone Android APK (Expo EAS)

```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

### Installing the APK on Redmi A2 (Android 13 Go Edition)

1. Download the `.apk` file from the EAS build link (or local build output) onto your phone.
2. Open **Files** → **Downloads** and tap the `.apk`.
3. If prompted, tap **Settings** → enable **Allow from this source** for Files/Chrome.
4. Tap **Install**, then **Open** to launch **PayDemo**.