# Diald: setup guide

This folder is your whole app. You'll set up two free accounts:

- **Firebase** (by Google) stores your workouts and handles sign-in.
- **GitHub Pages** hosts the app at its own web address.

It takes about 15 minutes, and you don't write any code.

---


**iPhone app:** see [IOS_SETUP.md](IOS_SETUP.md). The website and the App Store app share this same code.

## Part 1: Firebase (your database)

### Step 1: Create a project
1. Go to **console.firebase.google.com** and sign in with a Google account.
2. Click **Create a project** (or **Add project**) and name it `training-log`.
3. When it asks about Google Analytics, turn it **off**. Click **Create project**, then **Continue**.

### Step 2: Register the web app and copy its settings
1. On the project's home screen, click the **web icon `</>`** ("Add app" → Web).
2. Nickname it `Training Log`. Leave "Firebase Hosting" **unticked**. Click **Register app**.
3. Firebase shows a block of code containing `const firebaseConfig = { apiKey: "...", ... }`. Keep that page open, because you'll paste these values into `config.js` in Part 2.
   (Lost it? It's under ⚙️ **Project settings** → **General** → scroll to "Your apps".)

### Step 3: Turn on email sign-in
1. In the left menu: **Build → Authentication → Get started**.
2. Under **Sign-in method**, click **Email/Password**, switch on the first toggle (**Enable**), and click **Save**.

### Step 4: Create the database and lock it to you
1. Left menu: **Build → Firestore Database → Create database**.
2. Choose a location near you (any **us-east** or **nam5** option is fine). Click **Next**.
3. Choose **Start in production mode**. Click **Create**.
4. Open the **Rules** tab. Delete everything there and paste the contents of the `firestore.rules` file from this folder. Click **Publish**.

These rules mean each account can only see its own workouts.

---

## Part 2: GitHub Pages (your app's web address)

### Step 5: Upload the app
1. Make a free account at **github.com**.
2. Click **+** (top right) → **New repository**. Name it `training-log`, set it to **Public**, and click **Create repository**.
3. On the new page, click **uploading an existing file**.
4. Open this folder in Finder, select **everything inside it** (including the `icons` folder), and drag it all into the upload box.
5. Click **Commit changes**.

### Step 6: Firebase settings
Already done: your settings are filled into `config.js`.

### Step 7: Turn on GitHub Pages
1. In your repository: **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**. Set the branch to **main**, keep the folder as **/ (root)**, and click **Save**.
3. Wait 1–2 minutes and refresh. Your address appears at the top. It looks like `https://YOUR-USERNAME.github.io/diald/`.

---

## Part 3: Start using it

### Step 8: Create your account and bring your data over
1. Open your new address on your Mac. Enter your email and a password, then tap **Create account**.
2. In the **Claude** version of the app, tap **Export backup** (bottom of the Day view) to save a backup file.
3. In the new app, open **Account and backup** (bottom of the Day view) and choose **Restore from backup file**. Pick that file.

### Step 9: Install it on your phone
1. Open your address in **Safari** on your iPhone.
2. Tap **Share** → **Add to Home Screen** → **Add**.
3. Open the app from the new icon and **sign in once**. Apps added to the home screen keep their own sign-in, separate from Safari.

On Android: open the address in Chrome, then **⋮ → Install app** (or **Add to Home screen**).

---

## Good to know

- **Offline:** the app opens and logs workouts with no signal. Your changes sync once you're back online.
- **Backups:** use **Download backup** now and then to keep your own copy.
- **Updating the app later:** if Claude gives you a new `index.html`, upload it to your repository (**Add file → Upload files**) and commit. Your phone gets the new version the next time it opens the app online. Don't overwrite `config.js` with a blank copy.
- **Cost:** Firebase's free (Spark) plan and GitHub Pages are free and don't need a credit card. A personal workout log is far below Firebase's free limits.
- **Problems signing in:** the app explains most errors on screen and points to the setup step to check.
