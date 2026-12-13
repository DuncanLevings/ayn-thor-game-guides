# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Blaze and Thunder v2.3, Anarch16sync, itch.io build); no mods.
- **Steam Deck retarget (2026-12-13):** target is now the Steam Deck; Odin research kept in odin-compat.md (vanilla packs) or the device-compat.md history. 00-setup rewritten for RetroArch on Steam + mGBA DLC: Menu Toggle on L3, Reset Content on R3, new step 00-setup-keyboard-lockdown (keyboard keys cleared in retroarch.cfg), clean exit via Close Content + Quit RetroArch (never Exit Game), app-switching rewritten (verify; to-confirm.md). Shared findings SD-01 to SD-14 in ../../fire-emblem-sacred-stones/research/device-compat.md. game.json device filled, unverified.
- Current stage: **Stage 5 review complete (2026-12-11); game.json `status: complete`.** Next: owner play-testing (device checks in device-compat.md, the two open to-confirm items).
- Last updated: 2026-12-11
- Completed:
  - Stage 0 scaffold and intake (approved 2026-12-10).
  - Stage 2 delta research and research gate (passed 2026-12-11; gate.md).
  - Stage 3 skeleton (approved 2026-12-11; skeleton-coverage.md).
  - Stage 4: 16 handbook topics, 00-setup, l1-01…l1-07, eh-01…eh-32, l2-01…l2-07, hh-01…hh-33 (317 steps). One research pass per phase in `phase-notes/`. Every non-excluded coverage item is collected by at least one step (`collects=`); tracks 85, 97, 99, 100 and the support log are excluded. `npm run validate`: 0 errors, 0 warnings for this pack. game.json `status: in-progress`, `writtenThrough: hh-33-final-2`, permadeath zero-loss.
  - Stage 5 review (2026-12-11): six reviewers (Lyn, eh ×2, hh ×2, handbook) fixed help-ladder leaks, spoilers (incl. plain-text attributes), Hector ambush warnings that were one turn early, Silver Card and gem prices, EXP tallies counted from rejoin levels, track 79 collected once, Lyn–Hector support reminders, retry lines. Item types confirm crests, gems and cards are stealable from bosses. Preview: every route at 731×355 and 538×412 with the 28 px font, no horizontal overflow after narrowing three handbook tables. Reports: the session notes folder (`bt-review-*.md`).
- Current task: none.
- Relevant research files / claim IDs:
  - Vanilla research owns everything not in delta.md: ../../fire-emblem-blazing-blade/research/.
  - The ROM is the authority (BT-00). Private reads: source-notes/rom-code.md (BT-05), rom-enemies.md (BT-06), rom-events.md (BT-07), rom-data.md (BT-08); Stage 4 re-reads are cited per phase in phase-notes.
- Stage 4 findings that corrected earlier research (applied to chapters.md / to-confirm.md):
  - Lyn Hard Ch 6 has 10 enemies, not 17 (l1-03 notes). Wallace in Lyn Hard Ch 9 carries an Earth Seal.
  - 19x has no Kishuna timer in Eliwood mode; in Hector mode he leaves on turn 12 on Hard (eh-11, hh-12 notes).
  - Eliwood-mode 19xx uses its own army (eh-13 notes). Talons Alight's Eliwood waves keep coming after Sealen falls (eh-05).
  - Cog of Destiny waves arrive on the player phase in every mode. Lloyd (Cog's boss on both routes' Linus/Lloyd outcome) drops the Iron Rune.
  - Dragon Axe resolved: Hawkeye brings it (to-confirm.md Resolved).
  - No Karel–Karla talk exists: Karla comes only through Bartre's duel (New Resolve if eligible, Four-Fanged primary, 31x fallback).
  - Only Hector can hire Farina, in either tale. Vaida is recruited by the tale's own lord (Eliwood in Eliwood mode, Hector in Hector mode).
- Open gaps and consequences: to-confirm.md: Lyn's gem bands and chapter-card numbers (no step depends on them). No step carries `verify`. Passes on 2026-12-11 settled Emblem gifts (not in v2.3), stealing staves, Dread Isle/19xx fog, Farina, the New Resolve arena and Eliwood's sword rank.
- Sources or private captures unavailable: RetroAchievements search (B01 paste, open).
- Search/time budget and stopping condition: Stage 4 used the private ROM notes plus a few tool re-runs per map, the vanilla and Legacy phase notes, no web. Details the ROM reads didn't decode (some deploy counts, ballista tiles, a few boss stats) are handled in steps by the forecast and Select danger zone, and recorded in phase notes.
- Gate / owner checkpoint status: intake approved 2026-12-10; research gate passed 2026-12-11; Stage 3 skeleton approved 2026-12-11. Stage 5 waits for the owner.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
