# Wedding Budget Planner / ផែនការថវិកាអាពាហ៍ពិពាហ៍

An installable web app (PWA) in Khmer and English. Compare options for each wedding category (event place, decoration, make-up, praying team and more), pick the ones you want, and the app totals the cost and shows which items cost the most. A separate To-do tab with due dates keeps track of what is left to do, and a Settings tab holds backup and restore, sync, and install. Data is saved on your device, and with optional sync it is the same on all your devices.

## Files

- `index.html`, `style.css`, `app.js` - the app
- `sync.js`, `firebase-config.js`, `firestore.rules` - optional sync between devices
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` - make it installable and work offline
- `.nojekyll` - tells GitHub Pages to serve the files as they are
- `SYNC-SETUP.md` - how to turn on sync

## Launch on GitHub Pages

1. Create a new public repository on GitHub (for example `wedding-budget-planner`).
2. Click **Add file > Upload files**, drag in all files from this folder (including `.nojekyll`), then **Commit changes**.
3. Open **Settings > Pages**, set Source to **Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
4. After a minute or two the app is live at `https://YOUR-USERNAME.github.io/wedding-budget-planner/`.

## Install on your devices

Open your app link on each device, then:

- **Android (Chrome):** tap **Install app** at the bottom of the page, or the browser menu > Install app.
- **iPhone and iPad (Safari):** tap the Share button > **Add to Home Screen**.
- **Windows and Mac (Chrome or Edge):** click the install icon in the address bar.

## Same data on all devices

Follow `SYNC-SETUP.md` once, then connect each device with the same sync code.

## Updating the app

After you change any file, change `wbp-v1` to `wbp-v2` in `sw.js` so devices pick up the new version.

## Backup and restore

In the Settings tab, **Download backup file** saves all your data as a `.json` file. Keep a copy somewhere safe (Google Drive, email to yourself). **Restore from file** brings it back on any device. The app also keeps automatic safety copies on each device, taken before anything risky (restore, clear, or data arriving from another device), and you can restore from them with one tap.
