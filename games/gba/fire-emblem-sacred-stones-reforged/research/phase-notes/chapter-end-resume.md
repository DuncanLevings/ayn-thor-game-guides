# RF-76 — Chapter-end Resume, settled from 1.0.4

Date: 2026-12-10. Scope: RF-B12, including the Prologue → Chapter 1 check. Budget: one focused trace of the slot-save caller, transition, chapter opening, first phase checkpoint and title menu, plus isolated save/header/menu execution. Primary source: R-S02, the checksummed 1.0.4 ROM; S014 supplies vanilla names and procedure semantics. No device test or existing save file was used.

## Answer

**After a completed chapter-end slot save on Lunatic, the title menu does not offer Resume for the finished map.** The save unconditionally invalidates both Suspend copies. During Chapter 1's opening, Resume is absent. The first new phase checkpoint writes Chapter 1's Suspend; after that Resume is offered for **Chapter 1**, not the Prologue.

**RF-B12 is withdrawn as a false positive.** RF-27 and RF-73 had reversed the ordinary save writer and reader. The conditional Lunatic test they examined belongs to **reading a slot**, not saving it. This corrects the premise rather than relying on a later transition to clear a surviving old record.

## Caller → writer → both invalid headers

ROM file offsets are used below; CPU addresses add `0x08000000`.

1. The confirmed-save branch in **`SaveMenuSelectSlot` at `0xA9424`** calls **`0xA5010` at `0xA942E`**. This is the `MAIN_MENU_OPTION_INVALID` branch used by the chapter-end save screen; the name means a save-screen mode, not a failed save.
2. **`WriteGameSave = 0xA5010`**, redirected to **`0xE966C0`**. It obtains the destination slot address, then at **`0xE966CE–0xE966D0` unconditionally calls `InvalidateSuspendSave(3)`**, before serializing the ordinary slot. There is no difficulty or Iron Mode branch around that call.
3. **`InvalidateSuspendSave = 0xA5A20`**, unchanged from vanilla. It writes invalid block metadata for slot **3**, and because the argument is 3, writes invalid metadata for slot **4** as well. This defeats the alternating-copy fallback used by `IsValidSuspendSave`.
4. The modular writer walks **`0xE9629C`**, invoking each record's **write callback at offset `+4`**. The PlaySt writer at **`0xE95950`** copies RAM to SRAM. It then writes the ordinary slot's valid block header and updates the last-used slot. None of that restores either invalid Suspend header.

### The earlier mistaken identity

**`ReadGameSave = 0xA5128`**, redirected to **`0xE96738`**. The save menu's Extras slot-load branch calls it at `0xA9370`, agreeing with S014 `savemenu.c`'s `ReadGameSave` call there. It walks the same modular table using **read callbacks at `+8`**, including `0xE95980`, which copies SRAM into RAM. At `0xE96742–0xE96752`, it conditionally clears Suspend based on **pre-load RAM** `gPlaySt.chapterStateBits & 0x40`. That is the code RF-27 mistook for the writer. The retained vanilla instructions after the entry trampoline at `0xA513A–0xA5148` also belong to the reader.

This distinction is verified by executing both entry points: writing invalidates Suspend for either flag value; reading preserves an existing Suspend only in the `0x40` control case. It provides no stale-Suspend exception to a completed slot save.

## Transition and opening scenes

- The Prologue's active ending script is **`0x10E31F8`**. At **`0x10E3260`**, it uses **MNC2 Chapter 1**. `Event2A_MoveToChapter` sets the next chapter, `save_menu_type = 2`, and the game-control return action.
- Game control reaches the chapter-switch replacement via procedure entry **`0x59191C`**. The short procedure at **`0xE958EC`** clears skill RAM through `0xE95904`, calls the original chapter switch **`0x9D98`**, then rejoins at **`0x591924`** for the post-chapter save menu. The old Suspend is cleared **by the confirmed save described above**.
- After saving, game control loops to the chapter-start entry. **`GameCtrl_CheckNewGameAndBranch`** routes `save_menu_type == 2` to the direct battle-map path. Thus **the Prologue → Chapter 1 transition bypasses the world-map wrapper**. Ordinary world-map paths are reached after the same slot writer has already invalidated the old Suspend; loading ordinary slot/world-map data cannot make those old headers valid again.
- **`StartBattleMap = 0x30E04`** initializes the new map and starts **`gProc_BMapMain` at `0x59A1F0`**. Its patched tail at `0x30F30` goes through `0xE94480`/`0xE9393C`, which builds a chapter-indexed unit list in RAM (`0x02027200`), not save metadata.
- The map procedure calls the chapter title intro, then **`CallBeginningEvents` at `0x153D4`** (procedure entry `0x59A248`). Chapter 1's active opening script is **`0x19C4210`**. The reused branch-aware event reader follows its called scenes; this opening has **no ASMC callbacks**, and no explicit save operation. It contains dialogue, unit/camera/map operations and common scene helpers. There is no old-Suspend read in that path.
- Only after the opening event returns does the procedure pass `UndeployEveryone`, clear the intro event flag, run **`BmMain_ChangePhase = 0x15410`** (including first-phase events), and then call **`BmMain_SuspendBeforePhase = 0x154F4`** at procedure entry **`0x59A278`**. That checkpoint sets the suspend-point type and calls **`WriteSuspendSave(3)`**. Its patched writer at **`0xE96798`** serializes the **current** PlaySt and writes fresh Suspend metadata. From this point Resume refers to Chapter 1.

## Title-menu decision

- `SaveMenu_InitScreen` initializes its Suspend sentinel (`unk_44`) to `0x100` and its current Suspend slot to `0xFF`; it then calls **`SaveMenuInitSaveSlotData = 0xABC14`** for slots 0–3.
- For the Suspend slot, **`0xABD56` calls `IsValidSuspendSave(3)` at `0xA5DA8`**. That function checks both alternating Suspend copies using **`ReadSaveBlockInfo = 0xA2EF8`**, which verifies magic and checksum. With both invalid, slot initialization changes the sentinel to `0xF0` and leaves `sus_slot_cur = 0xFF`.
- **`InitSaveMenuChoice = 0xAB89C`** adds the **Resume bit `0x01`** only when the sentinel is still `0x100`. After a slot save it is `0xF0`, so the bit is absent. After the new phase checkpoint it is `0x100`, and the bit is present.
- The inserted Iron Mode menu hooks at **`0xBC21EC`**, `0xBC2234` and `0xBC227C` govern Restart/New Game/Copy availability using saved Iron Mode flags. They do not add Resume in the absence of a valid Suspend. The fixture uses Iron Mode off, matching intake.
- The menu exit handler loads **`ReadSuspendSave(3)`** when the selected option has the Resume bit; selecting the ordinary file uses `ReadGameSave`. There is no title-menu chapter comparison that can turn an invalid old Suspend into a valid one.

## Reproducible private checks

- **`source-notes/tools/check-resume.py` → `source-notes/rom/resume-cases.json`: 14 asserted cases.** Twelve save/reset/menu sequences cover all three ordinary slots and flags `0`, `0x04`, `0x40`, `0x44` (including both states of the old misleading bit). Each starts with a valid Prologue Suspend, executes the actual slot writer for Chapter 1, then uses a fresh CPU/RAM instance with only SRAM retained to execute the actual validity reader, Suspend-slot initializer and menu builder. Each confirms Resume disappears. Executing the actual first-phase Suspend writer then makes Resume appear again, and reading that record's PlaySt confirms chapter ID 1. Two reader controls verify the conditional routine was the reader.
- The writer, serialization callbacks, invalidator, block metadata/checksums, slot reader, Suspend writer, validity selection and menu builder execute **unmodified ROM instructions**. The fixture simulates low-level SRAM read/copy/verify and BIOS division/CpuSet/CpuFastSet. Empty-unit payloads are synthetic, ordinary menu-slot display data is initialized as one occupied slot, and no UI rendering or full game boot runs. The decision logic and real save metadata are not stubbed. SRAM exists only in process memory; no ROM or user save is written.
- **`source-notes/tools/resume-evidence.js` → `source-notes/rom/resume-transition.txt`:** chapter opening/ending roots and transitive ASMC inventory for the Prologue, Chapter 1 and Frelia; map-procedure entries; direct save/read/invalidation call sites. `trace-skill.py` supplies ARM/Thumb disassembly of the named hooks.
- Added private S014 captures for the named missing sections: `bm.c`, `bmphase.c`, `bmsave.c`, `savemenu_data.c`, `savemenu.h` under the base pack's `source-notes/cap/decomp/`. Reused existing `gamecontrol.c`, `savemenu.c`, `bmio.c`, `worldmap_main.c`, `bmsave-lib.c` and event handlers. Capture URLs are the matching paths in https://github.com/FireEmblemUniverse/fireemblem8u . The guessed `src/savemenu2.c` URL did not exist; the repository index supplied the real file list. No access-control block or relay request.

Physical SRAM persistence, Suspend lag and dungeon black-screen reports remain separate device checks. They do not keep RF-B12 open.
