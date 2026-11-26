# Turn on sync (same data on all devices)

GitHub Pages only hosts files, so the app uses a free Firebase database to share your data between devices. Setup takes about 10 minutes and the free plan is plenty for this app. You do this once.

## 1. Create a Firebase project
1. Go to https://console.firebase.google.com and sign in with a Google account.
2. Click **Create a project**, give it a name (for example `wedding-budget`), and turn Google Analytics off.

## 2. Create the database
1. In the left menu choose **Build > Firestore Database > Create database**.
2. Pick a location close to you (for example `asia-southeast1` in Singapore) and start in **production mode**.

## 3. Add the rules
1. Open the **Rules** tab in Firestore.
2. Delete what is there and paste the contents of `firestore.rules` from this folder.
3. Click **Publish**.

## 4. Get your app settings
1. Click the gear icon, then **Project settings > General**.
2. Under **Your apps**, click the web icon `</>`, give the app a nickname, and register it (skip hosting).
3. Copy the values `apiKey`, `authDomain`, `projectId` and `appId` into `firebase-config.js`, replacing the `PASTE_...` text.
4. Upload the changed `firebase-config.js` to your GitHub repo (commit over the old one).

## 5. Connect your devices
1. Open the app on the first device. At the bottom, tap **Create sync code**.
2. Tap **Copy code** and send it to your other devices, or to your partner.
3. On each other device, paste the code and tap **Connect**.

From now on, a change on one device appears on the others within seconds. It also works offline and syncs when you are back online.

## Good to know
- Anyone who has the sync code can see and edit your budget, so share it only with people you trust. The code is long and random, so it cannot be guessed.
- If two people edit at the same moment, the most recent change wins.
- The `apiKey` in `firebase-config.js` is not a password. The rules in step 3 are what protect your data.
