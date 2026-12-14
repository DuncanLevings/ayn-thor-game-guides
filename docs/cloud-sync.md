# Optional progress sync

The public app still works offline without an account. Use a trusted, single-user Chrome profile and one guide window per device. In Settings, sign in with Google on both devices using the same account. The first sign-in displays the Firebase UID before sync is enabled.

## Owner setup

1. In Firebase Authentication enable Google and authorize `duncanlevings.github.io`. Start Cloud Firestore in production mode. Leave access denied until sign-in works.
2. In the deployed guide, choose Settings → Cloud sync → Sign in with Google. Compare the displayed UID with Authentication → Users.
3. Copy [the rules template](../firestore.rules.example) into Firestore → Rules. Replace YOUR_FIREBASE_UID with that exact UID, keep the quotes and publish. The recursive match covers both the user document and game documents under rules version 2. Never deploy the emulator test rules.
4. Enable sync first on the device holding your most complete progress. Wait for Synced, then enable the other device. Check the merged results. Sign out to disconnect while keeping the local data.

## What happens on reconnect

Each game has a local IndexedDB save and a last acknowledged version. Differences are the persistent outgoing queue. Each Firestore transaction reads the account revision and any changed game documents before writing. A simultaneous change forces a fresh transaction. The account listener pulls newer revisions while visible. Local progress batches for four seconds and reading-only changes for up to 30 seconds. Hiding the guide requests a pending upload. Returning after a minute or reconnecting requests a server check. Failed requests retry with backoff and on return. Closing or suspending can interrupt the upload. Wait for Synced before changing devices.

The account document tracks the last game and device revisions. Each game document holds one JSON save plus its revision. The app refuses payloads over 1,000,000 bytes. Game saves and display preferences stay on the device. Guide progress, notes, mods and semantic reading position sync. A returning device can follow a newer live cloud cursor while retaining offline accomplishments. If both cursors changed without a clear handoff, choose a position. A reset or restore starts a new generation. Older queued edits cannot resurrect the old playthrough.

Recovery history is local to each profile. Up to 20 snapshots are kept, trimming older snapshots above two million JSON characters. The newest snapshot is always retained. Export remains available for independent backup.

## Verification

Run npm run test:sync and npm run test:progress. Run npm run build before npm run test:offline. With Chrome and a Java runtime for the Firebase emulator, run the following from the project root.

```sh
npm exec --yes --package=firebase-tools -- firebase emulators:exec --config tests/firebase.json --only firestore --project demo-guides "node --test tests/sync-browser.test.mjs"
```

The browser test uses a test-only Vite transform and simulated identity. It exercises the Firestore SDK and local security rules. Verify actual Google login separately on the deployed origin.
