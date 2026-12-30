# StreamZap for iOS (Capacitor wrapper)

Native iPhone app shell for the hosted web app **https://streamzapio.netlify.app/**.
The app loads the live site in a `WKWebView`, so web deploys go live in the app
instantly and no website rebuild is needed to ship an app update.

- **App name:** StreamZap
- **Bundle ID:** `com.streamzap.app` (change in `capacitor.config.ts` before you sign/submit — must be unique to your Apple account)
- **Server URL:** `server.url` in `capacitor.config.ts`

> Why no IPA is attached yet: iOS apps can only be *compiled and signed* on macOS
> with Xcode. This project was scaffolded on Windows; the GitHub Actions workflow
> below builds the IPA on a hosted Mac for you.

## Option A — GitHub Actions unsigned IPA (no Mac, no $99 fee)

1. Push this folder to a **public or private GitHub repo** (this folder is its own
   repo root — `.github/workflows/ios.yml` is already in place). Commit & push to `main`.
2. Go to the repo's **Actions** tab → *Build unsigned iOS IPA* → it runs automatically
   on push to `main`, or click **Run workflow** to start it manually.
3. When it finishes (~5–15 min), download the **`StreamZap-unsigned-ipa`** artifact
   (bottom of the run page). Inside is `StreamZap-unsigned.ipa`.

### Install the unsigned IPA on your iPhone (sideloading)

An unsigned IPA won't install directly — sign it with your free Apple ID / cert first:

- **AltStore** (Windows/Mac + AltServer) or **Sideloadly** (Windows/Mac):
  drag the `.ipa` in, sign in with your Apple ID, plug in your iPhone.
- Free Apple ID signing works, but apps **expire after 7 days** — re-sideload to renew.
- Paid Apple Developer Program ($99/yr) signing: valid 1 year, up to 100 devices,
  and eligible for TestFlight/App Store.

## Option B — Build on your own Mac (Xcode)

Requires macOS + Xcode 16+ and Node 22+.

```bash
cd streamzap-ios
npm install
npx cap sync ios
npx cap open ios        # opens Xcode — select your team, connect iPhone, Run
```

## Making changes

| Change | How |
|---|---|
| Point app at a different deploy | Edit `server.url` in `capacitor.config.ts`, then `npx cap sync ios` |
| App name / bundle ID | `appName` / `appId` in `capacitor.config.ts`, then `npx cap sync ios` |
| Icon / splash | Replace `assets/icon.png` (1024×1024) & `assets/splash.png`, run `npx capacitor-assets generate --ios` |
| Native plugins (camera, notifications…) | `npm i @capacitor/<plugin>` then `npx cap sync ios` |

## Going to the App Store later

1. Enrol in the Apple Developer Program ($99/yr).
2. Set your Team in Xcode (`ios/App/App.xcodeproj` → Signing & Capabilities),
   set a production bundle ID you own in `capacitor.config.ts`, re-sync.
3. Product → Archive in Xcode → distribute via TestFlight/App Store Connect.

Note: Apple may reject a pure web-wrapper under Guideline 4.2 ("minimum
functionality") — the splash screen, icons, status bar and any native plugins
help, and a bundled-offline fallback (`www/index.html`) is included.
