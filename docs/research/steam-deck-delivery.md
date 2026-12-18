# Steam Deck delivery research

**13 December 2026 · LCD and OLED · both modes required.** The owner requires automatic, two-way progress sharing between Desktop Mode and Gaming Mode on the same Deck, even offline. A [launcher, KWin script and optional Decky prototype](../../deck/README.md) are ready for a hardware trial. No physical Deck has been tested.

## Recommendation

**Use B and C together.** Launch the same installed Chrome PWA from the desktop and from a non-Steam shortcut. If the installed launcher is unavailable in Steam, open the same site in the same Chrome profile. The two modes can have different controls while reading and writing one IndexedDB database. There is no manual transfer, account or network step. JSON remains a recovery tool.

**Fast switching and shared progress are both required.** Treat B+C as a candidate. Opening and closing during play means showing and hiding one running guide window. Keep the game alive, return to the same expanded step and scroll position, and give control straight back to the game. Never re-launch the URL, fetch the page or wait for a save on each toggle. Steam menu navigation is a fallback until its speed is proven. A separate Decky browser view cannot share Chrome storage on its own.

| Trial | How to return to the guide | Main uncertainty | Cost to try |
|---|---|---|---|
| C · Gaming Mode, stock Steam | Steam button, select running browser, resume | Two running apps, focus, input and profile reuse | One shortcut |
| B · Desktop Mode | Paddle mapped to a KWin shortcut | Active Steam Input layout in **both** directions | PWA plus KWin configuration |
| A · Gaming Mode, Decky fallback | Quick Access → Show guide or return to a running game | Whether Steam exposes both windows and raises them reliably | Frontend-only plugin and client retesting |

C switches applications through Steam. B uses a Desktop window toggle. A is a fallback for the Gaming Mode half only. **None of these guarantees that the game pauses.**

### Fast switching in every game

Target one deliberate action each way, ideally the same grip. The installed PWA can preserve its own view. Raising it from a focused game and returning input are jobs for Steam or the desktop compositor. No reviewed evidence establishes a universal Gaming Mode binding. If stock Steam is too slow, prototype a focus toggle for the running Chrome window before building a second browser.

Test each supported game and launch path in both modes. Start with a native Steam game, Proton, a non-Steam emulator shortcut and a title with a separate launcher. Include fullscreen, a demanding scene with memory pressure, a note with the keyboard open and a return after sleep. Check that a single grip press never doubles as a game action, the next input reaches the correct window, and audio recovers. For games that keep running, pause first where possible. Record per-title exceptions. A single successful emulator trial cannot establish universal support.

### Evidence and version scope

- Valve's [3.8 notes](https://store.steampowered.com/news/posts/?enddate=1781741816&feed=steam_community_announcements) document the move to Wayland by default and an X11 option. [SteamOS 3.9.5](https://store.steampowered.com/news/posts/?enddate=1792793552&feed=steam_community_announcements) moved Desktop Mode to Plasma 6.7.3. [3.9.8](https://store.steampowered.com/news/app/1675200/view/687524796634759350) is the latest stable release found in this pass. Record the installed session and client build separately. Preview fixes and regressions may differ.
- Research covered upstream release notes, plugin code and issues, browser documentation and Chrome tests against Pages and a local production build. Deck timing, battery, suspend reliability and CEF storage remain unmeasured.
- The [display presets](../agents/ui-guidelines.md) are estimates. Use Settings → Device info, even for a fullscreen PWA. Browser chrome, scaling, panels and keyboard can all change usable space.

## Establish the baseline once

1. In Desktop Mode use Discover to install Chrome. Open the deployed Pages project root in a regular profile. Use the [Pages workflow](../../.github/workflows/) deployment URL with its trailing slash. The expected address from the Git remote is [Game Guides](https://duncanlevings.github.io/steam-deck-game-guides/). Confirm the build in Settings. [Valve's Desktop FAQ](https://help.steampowered.com/en/faqs/view/671A-4453-E8D2-323C) covers Discover and Flatpaks.
2. In Chrome use **More → Cast, save, and share → Install page as app** if available. Verify that it opens in its own window. A normal tab works as a control if the Flatpak launcher integration fails. [Chrome installation help](https://support.google.com/chrome/answer/9658361?hl=en-EN)
3. Stay online until Settings → Offline files reports **Ready offline**. The new worker includes all maps. If the site still shows the previous build, accept its update or close all guide windows and reopen online. Verify a cold launch offline.
4. Use the demo guide for disposable progress. Record a distinctive note and step status, export JSON and locate the file. Keep just one live writer. Close the Desktop window before changing modes. If real data already exists, export it before testing and use a separate test profile for recovery experiments.

## One profile for both launchers

- Use the same SteamOS user and Flatpak application ID (for Chrome, `com.google.Chrome`). [Flatpak scopes configuration by application ID](https://docs.flatpak.org/en/latest/conventions.html). Chrome and Chromium are separate installs. Do not use guest or incognito sessions.
- Open `chrome://version` in an ordinary tab in each launch context and compare **Profile Path** as described by [Chromium](https://chromium.googlesource.com/chromium/src/+/HEAD/docs/user_data_dir.md). For an app-only window, inspect the installed launcher's `Exec` entry and open a normal tab with that same profile to diagnose problems. Match the full path, including the profile directory. A matching account or display name is insufficient.
- Prefer the working Desktop PWA launcher. When configuring its Steam shortcut, preserve the Flatpak target and the launcher's actual `--profile-directory` and `--app-id` values where present. The web app ID differs from the Flatpak ID. Do not guess either profile or web app ID. [Flathub issue 347](https://github.com/flathub/com.google.Chrome/issues/347) shows a generated launcher and a historical quoting defect. If it fails, try the browser bookmark in that profile.
- Keep the same HTTPS Pages project URL as a top-level page in each mode. [Web storage follows the origin](https://web.dev/learn/pwa/offline-data). Use the same project path too, so both launches are within the same worker scope. Avoid a separate `--user-data-dir` for Gaming Mode.
- Use one guide window at a time. The [current store](../../app/src/lib/store.ts) loads a snapshot at startup and writes whole game records. An old window left running could overwrite newer changes. A wrapper that preserves a process across mode changes must refresh stale state before accepting edits.

## GitHub Pages and the installed PWA

Use the same top-level HTTPS URL and Chrome profile for both. The [Pages host](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) serves static files. The service worker supplies them offline after installation. IndexedDB stores progress locally whether connected or disconnected. Reconnecting requires no upload or merge. A separate device, profile, custom domain or localhost copy has its own storage. Keep the Pages origin stable and export before migration.

**Browser tests on 13 December 2026.** Chrome 158.0.8127.108 on Windows, isolated temporary profiles, demo guide only. No production user data changed.

| Build | Test | Result |
|---|---|---|
| [Live Pages](https://duncanlevings.github.io/steam-deck-game-guides/) | Save a note and check a step online. Wait for worker activation, reload under worker control, install, restart Chrome offline, launch via Chrome's PWA launch command, clear the step and replace the note. Wait one second, close and reopen online. | Both changes survived. An earlier immediate-close trial in a browser page lost the note edit. |
| Local production build with the save fix | Repeat the installed launch with the local server stopped and Chrome offline. Close immediately after editing, restart online and verify the note and cleared mark. | Passed. A second run also passed 20 consecutive offline edit, close and reopen cycles with no wait before closure. |

Chrome reported browser display mode even on the automated installed launch. Window behavior and controller switching still need the Deck. After [the save fix deployed](https://github.com/DuncanLevings/steam-deck-game-guides/actions/runs/49156089100), a fresh live profile passed the offline PWA launch, five immediate closures, reopening online and reading the final note and cleared step.

**Subsequent local development.** The [automated production test](../../tests/offline.test.mjs) exercises the new worker on a project subpath, including offline map access, scroll and expansion after Continue, an aborted write and retry, a blocked database read and detection of a missing cache entry. The launcher and integrations have simulated tests only.

Chrome reported **best-effort storage** before installation. [Persistence permission](https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist) can be denied even when writes work. Check Settings → Backup after installation. Keep JSON backups outside browser storage. Clearing site data can remove both the worker cache and progress. Closing a tab normally and interrupting power during a write have different guarantees.

## Required offline round trip

Run once with disposable demo progress before relying on any pair of launchers. Install and prime the guide **only in Desktop Mode**, disable Wi-Fi and unplug wired networking. Stay offline through the reboot. Do not export, import, copy data or reconfigure the profile during the trial.

1. **Desktop → Gaming.** Mark one step done, skip another, park a third for later, pin an item, reveal a help tier and write a unique note. Finish on a known phase route. Change modes normally. Launch through Steam and use **Continue**. Verify the game, route, each status, the resulting next step, pin, reveal and exact note.
2. **Gaming → Desktop.** Clear the completed step, change the parked step to done, unpin the item, replace the note and open a different phase. Switch back. Check the new route and next step, the removal of the old mark and pin, and exactly one copy of the edited note. Verify the skipped step is still skipped.
3. **Desktop → reboot → Gaming.** Edit again, restart normally while offline and check that Gaming Mode sees the latest edit and both removals. Repeat with a mod-enabled test guide to check active mods, reached phases and progress isolation between games.
4. **Timing control.** Repeat each direction with a change immediately before switching and again after waiting two seconds. Both must pass. If only the delayed change survives, investigate pending writes. If neither survives, compare profile, origin and storage availability. If the guide cannot open at all, diagnose the shortcut and offline cache before drawing conclusions about progress.

Warm window switching should preserve scroll and open panels. After a mode change that ends the browser session, apply the [cold-start rule](../agents/ui-guidelines.md) and check **Continue**. A marker that works in only one direction, a resurrected deletion or a required import fails the pair.

## C · Gaming Mode without a plugin

Valve documents [non-Steam shortcuts](https://help.steampowered.com/en/faqs/view/4B8B-9697-2338-40EC) and [switching windows in the overlay](https://store.steampowered.com/news/app/1675180?emclan=103582791470732252&emgid=3113681800616502472). Window selection within one app is weaker evidence than switching between two apps. A [Steam Deck beta regression report](https://steamcommunity.com/app/1675200/discussions/1/597400139015970051/) explicitly describes Chrome, a second non-Steam app and returning via Steam. The thread is marked fixed. Treat it as a reproduction recipe, with no guarantee for the current client.

1. In Desktop Steam, use **Games → Add a Non-Steam Game** to add the installed guide launcher if available. Otherwise add Chrome with the matching profile and bookmark the Pages URL. Leave one guide window open during play.
2. Return to Gaming Mode. Launch the browser shortcut, open the bookmark and look for the Desktop test note **before importing anything**. Start the game from the library while leaving Chrome running. If Steam asks to end the first app, cancel and record the failure. Try the opposite launch order at the title screen.
3. In the Steam menu select the other running app and resume it. Switch back the same way. Record whether both entries remain selectable, whether Chrome reloaded and whether the first game input works. Test the emulator shortcut as well as a Steam game. Two non-Steam apps are a particularly relevant pairing.
4. A second browser instance, a missing note, input loss or repeated reloads each require a different fix. Check profile and URL first. For an ordinary Chrome tab that gets discarded, retest with [Always keep these sites active](https://support.google.com/chrome/answer/12929150) for the guide. This cannot prevent process termination under memory pressure.

## B · Desktop Mode with one paddle

[KWin's scripting API](https://develop.kde.org/docs/plasma/kwin/api/) supports global shortcuts and active-window management. [Steam Input legacy bindings](https://partner.steamgames.com/doc/features/steam_controller/legacy_mode?language=english) can emit keyboard input. The remaining question is whether Steam selects the desired layout and KWin receives the shortcut while each window has focus.

First try the [included KWin script](../../deck/kwin/contents/code/main.js) and [setup instructions](../../deck/README.md). If the window title differs on the Deck, or title matching is ambiguous, the following alternative supports custom matching. Enable only one toggle at a time.

1. Keep Steam running. Open the installed guide and the game. Check ordinary window switching first. Then try [Special Workspace for Plasma 6](https://github.com/Qehbr/kde-special-workspace), whose documentation covers a window inspector, matching, minimization and a recovery shortcut.
2. In System Settings → Window Management → KWin Scripts, install and enable **Special Workspace**. Use its focused-window inspector under Shortcuts → KWin. Match the guide's observed unique class or name. If Chrome shares it across windows, try a title matcher using the observed caption (the [HTML title](../../app/index.html) is Game Guides). Open a second, unrelated Chrome window to catch an overly broad match.
3. Use minimize mode and a single slot. Reload the script after changing the matcher. Select a free shortcut after checking KDE, Steam, game and emulator bindings. Test with a physical keyboard first, from the game and from the guide. Check the restored size and previous focus. If fullscreen fails, try borderless or windowed once to isolate the cause.
4. Bind an unused grip to that shortcut in the game's Steam Input layout. Check which layout is active with the guide focused and bind the return action there too if different. Keep the binding free of extra game inputs, reset combinations and the [pack's reserved hotkeys](../../games/gba/fire-emblem-blazing-blade/phases/00-setup.md). Verify typing a note and opening and dismissing the on-screen keyboard.
5. If the keyboard works but the grip does nothing, inspect layout switching before replacing the KWin script. [Valve issue 13223](https://github.com/ValveSoftware/steam-for-linux/issues/13223) specifically reported RetroArch Flatpak retaining desktop controls on a 3.8.4 Wayland beta. It was closed into [8020](https://github.com/ValveSoftware/steam-for-linux/issues/8020), which remained open at review. [Issue 13794](https://github.com/ValveSoftware/steam-for-linux/issues/13794) separately reports Desktop keyboard chord trouble. These reports justify tests on stable. They do not establish current failure.

## A · Decky fallback for Gaming Mode

**First choice for the plugin trial.** The [compiled prototype source](https://github.com/DuncanLevings/decky-game-guides-switcher/blob/main/src/index.tsx) uses [focus change events](https://github.com/SteamDeckHomebrew/decky-frontend-lib/blob/main/src/globals/steam-client/system/UI.ts) to identify running windows, resolves shortcuts through the [app store](https://github.com/SteamDeckHomebrew/decky-frontend-lib/blob/main/src/globals/stores/appstore.ts) and calls [RaiseWindowForGame](https://github.com/SteamDeckHomebrew/decky-frontend-lib/blob/main/src/globals/steam-client/App.ts). These are community type declarations. They do not guarantee availability on the installed Steam client. Confirm both directions with the exact Steam shortcut name **Game Guides**. Quick Access is still a menu action. The prototype does not read raw controller devices or open a CEF view.

[Decky Loader v3.3.1](https://github.com/SteamDeckHomebrew/decky-loader/releases/tag/v3.3.1) was the latest stable release found. Start from the [plugin template](https://github.com/SteamDeckHomebrew/decky-plugin-template) in a separate project. It uses pnpm and Decky UI with an optional Python backend. For personal testing, Decky's developer settings support installation from a URL per [Deckcord's instructions](https://github.com/marios8543/Deckcord). Use a reviewed, versioned HTTPS release of your own build. Store submission is a separate [distribution path](https://github.com/SteamDeckHomebrew/decky-plugin-database).

**Alternative research only.** If the focus approach fails, consider an embedded view only with a plan for automatic sharing. These are separate experiments for that alternative.

1. **One persistent view.** Provide a Quick Access action to show a single top-level guide view on Pages. Hide it and return focus to the game. [Deckcord's view component](https://github.com/marios8543/Deckcord/blob/main/src/components/DiscordTab.tsx) changes visibility and focus on mount and cleanup. Its [backend](https://github.com/marios8543/Deckcord/blob/main/main.py) handles teardown separately. Verify a second opening keeps the same document and doesn't navigate back to the root. Test touch, keyboard, scrolling, closing and plugin unload.
2. **Storage and offline launch.** Run the full recovery trial below before adding shortcuts. Test a normal Steam restart as well as a reboot. Steam's embedded Chromium (CEF) may use a different request context from the Steam UI. [CEF documents memory-only contexts when the cache path is empty](https://cef-builds.spotifycdn.com/docs/116.0/structcef__request__context__settings__t.html). [Panel de Control PR 1096](https://github.com/Hooandee/panel-de-control/pull/1096) reports lost theme data in Steam UI browser storage. Neither that report nor Discord login persistence establishes how this tab handles IndexedDB, Cache Storage or service workers.
3. **Optional Steam menu entry.** Keep the Quick Access route available. DeckWebBrowser needed a [December 2025 loading fix](https://github.com/jessebofill/DeckWebBrowser/commit/74935db8a2cbb6794e1bc102f95b36c860dc609b). [Issue 40](https://github.com/jessebofill/DeckWebBrowser/issues/40) reports a working settings entry and missing main menu item. [PR 42](https://github.com/jessebofill/DeckWebBrowser/pull/42) identifies a changed focus property and closed unmerged. Retest both entries after Steam client changes.
4. **Optional paddle experiment.** Deckcord documents R5 for voice. [Decktation's listener](https://github.com/nukeador/decktation/blob/master/backend/src/controller_listener.py) demonstrates reading controller reports. Detecting a press, raising Steam over the game, focusing the view, preventing duplicate game input and returning focus are separate capabilities. No reviewed source proved the complete sequence or universal removal of a controller API. Test menu navigation independently before considering direct device access. Drop the paddle feature if it leaks input or requires unreliable focus changes.

### If a separate Steam view is unavoidable

A possible redesign would run one user-local service independently of Decky in both modes. Both clients would load the same versioned build locally, hydrate from one authoritative on-disk record and commit changes to it before handoff. Use revisions to reject stale writes, preserve deletions and surface service failures instead of silently starting a separate save. A common loopback URL alone still leaves Chrome and CEF with different IndexedDB databases. This would require an owner decision on the persistence architecture, a migration of existing progress and the same offline round trip. No service is implemented.

### If Pages fails inside Steam

| Observed failure | Smallest useful next test |
|---|---|
| Warm view works, offline cold launch fails | Verify the worker controls a reopened page. If CEF cannot retain the shell, serve the same production `dist/` from a plugin backend on a fixed loopback origin. Check startup with Wi-Fi off and backend restart. |
| Shell survives, progress disappears | Diagnose the shared store. A local bundle or an independent backup in each mode cannot provide automatic handoff. |
| File picker or download unavailable | Treat recovery as failed until a tested export and restore path exists. A local backup integration requires implementation and owner review. |

A bundled fallback trades Pages updates for versioned plugin assets. Keep a fixed host and port, bind only to loopback and verify the loaded build after upgrades. [Loopback can be a secure context](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Secure_Contexts). Serving the app and a backup endpoint together avoids a cross-origin write. Any such endpoint needs authenticated, origin-checked requests, schema and size checks, atomic replacement and a previous known-good copy. Never replace a backup with empty state after a failed read. Keep this integration generic and outside game packs.

A Pages-to-loopback bridge would also need cross-origin handling. [Chrome 142 introduced Local Network Access permission](https://developer.chrome.com/blog/local-network-access) and [Chrome 145 separated loopback permission](https://developer.chrome.com/release-notes/145). Steam's CEF version and permission UI need direct testing. Avoid depending on a prompt the player may never see.

## What the current app actually preserves

The earlier build at `7e59d9c` omitted game media from its precache. The new [build configuration](../../app/vite.config.ts) includes every file in the compiled content tree. The local build contained 963 entries, including the Chapter 15 desert map. Counts will change as content grows.

| Question | Finding and consequence |
|---|---|
| Will a warm switch preserve the exact spot? | An undisturbed document can retain scroll, expanded sections and panels. A reload recreates UI state. Compare a mid-step screenshot before and after switching. |
| What happens after a cold start? | The [manifest](../../app/vite.config.ts) opens the library. **Continue** opens the last game and its meaningful route. [Reading position](../../app/src/lib/reading.ts) restores scroll on phase, route index and handbook topic views, plus phase expansion and area choices, when the path matches. Transient sheets and searches are excluded. A changed layout can move a landmark even at the same pixel offset. |
| When does progress reach disk? | The [store](../../app/src/lib/store.ts) batches synchronous changes in a microtask. Writes remain asynchronous. A failed read blocks startup and failed writes offer retry and export. [IndexedDB durability](https://developer.mozilla.org/en-US/docs/Web/API/IDBDatabase/transaction) is separate from [eviction protection](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria). |
| Will everything work after one visit? | Allow the [worker](../../app/sw.js) to install and claim the page. The readiness check compares expected revision keys to cached keys, without network requests. It does not verify every byte. External videos still need connectivity. |
| Which modes share data? | [IndexedDB is origin-scoped](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Basic_Terminology). B and C may share data if both use the same Chrome profile, storage partition and origin. Confirm with a marker both ways. Treat Steam CEF, another browser profile and a new loopback origin as separate stores. Changing host, scheme or port matters. A different path alone does not isolate IndexedDB. |
| What does a backup restore? | [Settings](../../app/src/views/Settings.tsx) downloads a JSON blob and reads a selected file. [Merge logic](../../app/src/lib/store.ts) keeps current global settings, newer per-step timestamps, unions pins, phases and reveals, and can append different notes. Existing games retain their local route and chosen mods. Deleted statuses have no tombstones, so importing an older backup can bring a cleared mark back. The reading offset and cached files are local. JSON is a merge mechanism, not continuous sync. |

## Device trial and decision record

**Proposed speed targets**, pending device results. Use the same game, step, font, display settings and test note for each comparison. Time from the first press until the step is readable, then separately until the game accepts input. Include menu navigation. Aim for a median under one second each way and no warm switch over two seconds. Record action counts, worst time and any focus failure. Measure cold launch separately.

1. **Warm trial.** Run in both modes. Start at the title screen. Confirm the first game input after return, audio, focus and touch. Then use a safe, stationary turn or paused scene. Alternate 20 times with a long step scrolled midway, a help tier open and a visible landmark. Include a second window and a note edit. Check for duplicate windows, lost scroll, leaked buttons, stuck keys and unwanted resets. Check whether animation or a timer continues behind the guide. Follow the [existing safe-switch instructions](../../games/gba/fire-emblem-blazing-blade/phases/00-setup.md) regardless of pause behavior.
2. **Save and recovery.** Mark a demo step and switch immediately. Repeat with a different mark after waiting two seconds. Reopen, then close normally and relaunch. Check marks, note, last route after reopening the game and exact scroll separately. Export, find the JSON outside the app, import into an empty disposable profile and reopen it. A toast alone is insufficient. Keep the original intact. Never force a power cut or clear a live profile for this test.
3. **Offline trial.** Use a fresh test profile. Wait for Ready offline, disconnect Wi-Fi and wired networking, close the browser and reopen offline. Check the library, a previously unopened guide, search, handbook and the [Chapter 15 desert map](../../games/gba/fire-emblem-sacred-stones/phases/e19-ch15.md). Record the offline file count and whether the map actually rendered.
4. **Lifecycle.** Suspend and wake three times, including once with the guide visible and once with the game visible. Use an in-game save and allow it to finish before sleep. Quit the game cleanly, restart Steam, then perform a normal offline reboot. Record whether the shortcut launches, whether the shell loads and whether progress survives as three separate results.
5. **Update.** On the next real deployment, export first, reopen online, accept the update prompt and verify the Settings build time changes. Repeat the offline and recovery checks, including the map. Repeat the focus trial after Steam, Decky, browser or Plasma changes.
6. **Screen.** Record viewport, DPR and display mode at normal zoom, then test the largest font (28 px), keyboard and both orientations of the switch. Require zero horizontal scrolling and accessible controls. Replace provisional `deck` (1280 × 800) and `deck-browser` (1280 × 712) values only after measurement.

| Record per run | Result |
|---|---|
| Date, LCD/OLED, SteamOS/channel, Steam client build, Plasma/session or Decky/plugin version, browser version/profile, guide build | Pending |
| Trial, game, launch order, active layout each way, display mode, CSS viewport, DPR | Pending |
| Warm successes / 20, median and slowest time each way, pause, audio, input, exact position | Pending |
| Offline Desktop → Gaming → Desktop, reboot, cleared marks and pins, replaced note, Continue route | Pending |
| Immediate/delayed writes, cold route, export and restore, offline text/map, sleep, reboot, update | Pending |

**Decision rule.** Accept only a pair that switches quickly and reliably in both modes and passes both the Pages-to-installed and cross-mode offline round trips. Reject lost progress, unreliable recovery, input leakage, focus failures, reloading on warm switches or missing offline content. Record any slow or incompatible game as unresolved. If either launcher fails, fix that entry point and repeat the round trip.
