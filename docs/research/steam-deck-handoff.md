# Steam Deck guide delivery handoff

**17 December 2026 · Ready for a hardware trial.** The app and switchers are in the repository. No physical Steam Deck result has been recorded. The main open question is whether a single action can raise and hide the same guide reliably during play in Gaming Mode.

## Start here

Open `C:\Users\Duncan Levings\Documents\Steam Deck Game Guides`. The old Ayn Thor project path no longer exists. Use [the repository](https://github.com/DuncanLevings/steam-deck-game-guides) and [the current Pages site](https://duncanlevings.github.io/steam-deck-game-guides/). Check the current checkout with `git status -sb` and `git log -3 --oneline` before editing.

At handoff, local main matched its origin/main reference at `92392d3` and was clean before this file was added. The earlier chat's “local only” status is obsolete. Commit `fc641a2` fixed delayed saves, `0f939e9` added the delivery kit, worker and renamed URL, and `09255a7` added optional cross-device sync. Check [Pages deployment history](https://github.com/DuncanLevings/steam-deck-game-guides/actions/workflows/deploy.yml) and the build time in Settings before attributing a device result to a commit.

Read the [kit instructions](../../deck/README.md), [delivery research and device checklist](steam-deck-delivery.md) and [app architecture](../agents/app-architecture.md). The research contains historical experiments. The current prototype switches to the existing Chrome window. An embedded Steam browser is only an alternative under investigation.

## Owner requirements

- Support both Desktop Mode and Gaming Mode on the same Deck. Show and hide the guide repeatedly during any game, ideally with one grip press each way. Keep the game and guide alive. Never assume a game pauses.
- Warm return must retain the current step, expansion and scroll position. The game must regain controls immediately with no input leakage. After a cold launch use **Continue**.
- The Pages tab and installed PWA must share changes and deletions automatically in both directions, even offline. Use the same SteamOS user, Chrome Flatpak profile and HTTPS project URL. Keep one guide window open to avoid competing writes.
- IndexedDB holds local progress. The service worker caches files. JSON export is for backup and recovery. [Optional Google and Firestore sync](../cloud-sync.md) is separate. Test the same-Deck round trip signed out, with networking disabled, so cloud sync cannot conceal different profiles.

## What is implemented

| Area | Where to look |
|---|---|
| Saves, failed-read protection, retry and export | [store.ts](../../app/src/lib/store.ts), [App.tsx](../../app/src/App.tsx), [Settings.tsx](../../app/src/views/Settings.tsx) |
| Local reading position and phase expansion | [reading.ts](../../app/src/lib/reading.ts), [PhaseView.tsx](../../app/src/views/PhaseView.tsx). Reading offsets depend on layout. |
| Offline files and switch diagnostics | [worker](../../app/sw.js), [device.ts](../../app/src/lib/device.ts). Cache checks compare revision keys. Browser frame timing excludes the Steam menu and return to game input. |
| Shared Chrome entry point | [game-guides.sh](../../deck/game-guides.sh). Configure with the actual profile folder from chrome://version and optionally the installed PWA ID. Name the Steam shortcut **Game Guides**. |
| Desktop focus toggle | [Plasma 6 script](../../deck/kwin/contents/code/main.js). Match one guide window, minimize it on return and restore the previous window. Test keyboard first, then both Steam Input layouts. |
| Gaming Mode | Stock Steam menu first. [Optional Decky plugin](https://github.com/DuncanLevings/decky-game-guides-switcher/blob/main/src/index.tsx) uses focus events and RaiseWindowForGame. Quick Access still takes menu actions. No global grip listener or independent save store. |

## Verification and rebuild

Prior Windows Chrome tests covered installed offline launch, map access, reading restoration, failed saves, blocked storage, missing cache entries and Settings at 28 px on 1280 × 712 and 1280 × 800. Focus and launcher tests used mocks. A previous live immediate-close test passed before the repository rename. These are historical results. Repeat on current main before making a release claim.

From the repository root, with Node, npm and Google Chrome installed, run the following as needed. Use Git Bash for the final command on Windows.

```sh
npm ci
npm run typecheck
npm run test:progress
npm run test:sync
npm run build
npm run test:offline
npm run build:deck
npm run test:deck
bash tests/launcher.sh
```

The production build includes validation and can update game ID lockfiles. Review the diff and keep unrelated work separate. The kit build produces `deck/dist/GameGuides-Deck.zip` separately from Pages. Rebuild before transferring the kit. The archive is generated and ignored by Git. The offline test uses a disposable Chrome profile and a loopback server. Earlier sandboxed runs prevented worker installation. If this recurs, request permission to run that test outside the sandbox.

### No-Deck checks, 17 December 2026

On current main every command above passed. The kit was rebuilt the same day. Running the offline test against the live Pages site (`GUIDE_TEST_URL=https://duncanlevings.github.io/steam-deck-game-guides/ npm run test:offline`) **failed**: the install stopped after about 175 of 1,620 files with "Offline installation failed". A sweep of every precached URL found one transient GitHub Pages 503. Workbox fails the whole install when any single file fails. `app/sw.js` now retries 429 and 5xx answers three times with a growing pause. The local offline test now answers one precache request with 503: it fails without the retry and passes with it. The fix was deployed on 17 December (commit `720ab53`). The live test then passed 5 of 6 runs. The single failure came after about 73 seconds, before the 90-second install limit, and its cause wasn't captured. If it recurs, save the full test output.

## Next session

1. **Without the Deck**, run the regression checks against current main. Verify the renamed live URL with a disposable profile. Install once, go offline, edit a note and clear a step, immediately close, then reopen online and confirm both changes. Check that updating from the previous worker preserves progress. Keep existing site data intact.
2. **With the Deck**, start with Demo Quest and a game title screen. Follow the kit instructions. Prime only Desktop Chrome, wait for **Settings → Offline files → Ready offline**, disconnect all networking and launch via Steam. Verify marks, pins, notes, mods and the last route. Clear a mark and replace the note in Gaming Mode. Verify those changes in Desktop Mode and after a normal offline reboot. Do not import a backup during the trial.
3. **Measure speed and focus** over 20 warm round trips per game and mode. Include a native Steam game, Proton, a non-Steam emulator, a separate launcher and sleep/wake. Proposed targets are under one second median each way and no warm switch over two seconds. Record actual action count, median, worst time, focus, inputs, audio and visible step. Test touch and the on-screen keyboard.
4. **Diagnose failures separately.** Missing progress calls for checking profile and URL first. Missing files call for worker and cache checks. For a failed Desktop grip, isolate the keyboard shortcut from Steam Input. For Gaming Mode, compare stock switching with the optional Decky action. CPU, memory pressure and client updates may affect results.
5. Record build versions, viewport, DPR, display mode, game-specific exceptions and measured results in the [device trial record](steam-deck-delivery.md#device-trial-and-decision-record). Keep universal one-button support marked unverified until demonstrated on hardware.
