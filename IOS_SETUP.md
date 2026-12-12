# Diald for iPhone: build and ship

The website (GitHub Pages) and the iPhone app use the same `index.html`.
The iPhone app wraps it with Capacitor and adds Apple Health sync.

- App name: **Diald**
- Bundle ID: **io.github.daughertyj444.diald**
- Privacy policy: https://daughertyj444-commits.github.io/Diald/privacy.html

## One-time setup on your Mac

1. Install **Xcode** from the Mac App Store, open it once, and let it install its extra components.
2. Install **Node.js 22 or newer**: go to nodejs.org, download the **LTS** installer for macOS, and run it.
3. Install **GitHub Desktop** (desktop.github.com), sign in, then **File → Clone Repository → daughertyj444-commits/Diald**.
   Remember where it saves the folder (usually `Documents/GitHub/Diald`).
4. Open **Terminal** (press Cmd+Space, type Terminal, press Return) and run these lines one at a time:

```
cd ~/Documents/GitHub/Diald
npm install
npm run ios
```

`npm run ios` builds the app files, copies them into the Xcode project and opens Xcode.

## In Xcode (first time)

1. Wait until the bar at the top stops saying "Resolving packages" (1 to 3 minutes).
2. In the left sidebar, click the blue **App** icon at the very top.
3. Under **TARGETS**, click **App**, then the **Signing & Capabilities** tab.
4. Tick **Automatically manage signing**. Next to **Team**, choose your name: the one that does **not** say "Personal Team". It appears once Apple approves your developer membership.
5. Check that **HealthKit** is listed below. If it isn't: click **+ Capability**, type HealthKit, double-click it.
6. Plug in your iPhone with a cable, pick it at the top of Xcode (next to the ▶ button), then press ▶.
   - First time only: on the iPhone, open **Settings → Privacy & Security → Developer Mode**, turn it on and restart.

## Every time the app code changes

```
cd ~/Documents/GitHub/Diald
git pull            (or press "Fetch origin" then "Pull" in GitHub Desktop)
npm run ios
```

Then press ▶ in Xcode to run it, or upload a new build (below).

## Upload a build to TestFlight and the App Store

1. In Xcode, set the device at the top to **Any iOS Device (arm64)**.
2. Raise the build number: **App target → General → Build** (1, then 2, then 3...). Each upload needs a new number.
3. Menu bar: **Product → Archive**. When the Organizer window opens, click **Distribute App → App Store Connect → Distribute**.
4. In 10 to 30 minutes the build shows up in App Store Connect under **TestFlight**.
