# Delta map — FE7 Legacy v1.1 vs vanilla

Every area of the base pack (`../../fire-emblem-blazing-blade/research/`, "V:" below) is listed as **unchanged**, **changed**, **new**, **removed** or **open**, with Legacy's own evidence. "Not in the doc" is never evidence of unchanged (`research-and-sourcing.md` → Version groups).

Sources (`source-manifest.md`): **P02** the team's design doc (v1.0 text, pages "p."), **P03** the v1.1 changelog (wins over P02), **P04** FEU thread, **P05** the patched ROM read in place. Claim IDs `LG-*`. Per-chapter detail is in `chapters.md`.

**Version note (LG-03).** The only full doc available (P02) describes **v1.0**; the v1.1 changelog (P03) lists what changed since. Where they disagree, P03 wins and the row says "v1.1". The live Google Doc was updated for v1.1 but needs sign-in to export (owner task T1). Anything the changelog doesn't list is taken from P02 and is checked against the ROM (P05) where it decides a route step.

## Build and method

- **LG-01 Patch.** BPS patch on the clean US ROM; output checksum matches the patch's own target CRC (`63f7b4d6`), 19,477,044 bytes, header unchanged (P01, P05). Built with FEBuilderGBA patches: Casual Mode, Map Danger Zone (Select), Display Growths, HP bars and warnings, Staff Range Fix, Anti-Huffman, L-toggles-animations, a fix that makes rankings work properly in Hector's tale, dancer-ring expansion, an EXP change for dance and steal, a weapon-effectiveness coefficient patch, an enemy HP limit patch (P02 credits).
- **LG-02 Soft reset unchanged.** The decomp's `SoftResetIfKeyCombo` and its helpers (ROM 0x2C8C–0x2D48, literal 0x0303 at 0x2D20) are byte-identical in the patched ROM (P05). Base DC-04 holds.
- **LG-03 Doc version.** P02's PDF was last committed 2025-10-09 (v1.0). Its text shows v1.0 values that P03 changed (e.g. Prologue HMB +3, now +1; Wo Dao D rank 40 uses, now B rank 35 uses; Lucius joins Lyn's tale at Lv 3, now 5).
- **LG-04 Sound Room unchanged.** The Sound Room table (decomp `gSoundRoomTable`, ROM 0xCE4D28, 100 entries of 16 bytes: song, length, display condition, name) is byte-identical and still referenced from the same 12 code sites (P05). 100 tracks, same unlock conditions; V:SYS-17 holds (tracks 99–100 still need the GameCube link, excluded). Whether Legacy also starts with every track heard, as FE7 Plus does (V:MOD-01), wasn't traced: the conditions are unchanged, so the coverage list stays per-track.
- **LG-05 Code changes are hooks.** 61 of 208 4 KB code blocks below 0xD0000 differ (P05), consistent with the patch list in LG-01. Battle and growth formulas are therefore not assumed unchanged: the rows below take them from P02/P03.
- **LG-06 Enemy armies read from the ROM.** Every chapter id (0x00–0x2F) was decoded per mode by walking the event scripts in the patched ROM and the clean ROM; the method was checked on the clean ROM against the decomp (private `source-notes/rom-enemies.md`). Levels there are base levels; HMB comes on top. Route-relevant results:
  - Lyn's tale has Hard-only reinforcement events (Ch 6, 8, 10), so Lyn Hard is a real mode in Legacy, not only HMB.
  - Lyn-tale generics stay at levels 1–3, matching P02.
  - Boss changes: Bauker (16E/17H Noble Lady of Caelin) Lv 8 → 18 with an Axereaver; Georg (28E Valorous Roland) Lv 10 → 15; **Battle Before Dawn has a new boss, Maxime** (Paladin with Silver lance, sword and axe); Sealen Lv 16; Lloyd carries a Light Brand in the Lloyd chapter; Denning a Brave Bow; Lundgren a Hand Axe and Silver Lance; Zoldam Nosferatu.
  - Generic levels: about the same as vanilla through Living Legend, then up 2–5 levels from Pale Flower on (e.g. 28xH unpromoted average 13 → 17.5; Victory or Death unpromoted 16 → 20), with more promoted units at lower promoted levels.
  - Reinforcements: Unfulfilled Heart 14 → 23 (Eliwood) and 26 → 35 (Hector); Pale Flower's merged map 12 → 24; Light part 1 18 → 23/30. Victory or Death has fewer (51 → 39, 61 → 48).
  - Pale Flower: the Jerme map (id 0x24) holds both bosses, as P02 describes. Whether the Kenneth map (0x23) is still reachable: LG-07.
  - 19xx A Glimpse in Time: Teodor is no longer a boss unit; the win condition: LG-07.
  - Sonia's last item (droppable) is named Emblem Seal where vanilla had the Fell Contract: a different item (LG-07).
- **LG-07 Event scripts read from the ROM** (private `source-notes/rom-events.md`, tool `rom-events.cjs`, both ROMs disassembled and compared):
  - **Pale Flower:** Unfulfilled Heart's ending sends every route to the Jerme map (0x24); nothing jumps to the Kenneth map any more. Win: seize the throne. Karel arrives turn 10 player phase in every mode, no condition; Jerme's death sets a flag that brings Harken on the next player phase. **Both are recruitable in one run.** Vanilla chose one by a turn-10 check.
  - **19x Kishuna:** arrives turn 3 enemy phase (or when Aion dies); leaves after his first combat, or at turn 12 enemy phase on Hector Hard (15 on Normal; none once Aion is dead; Eliwood Hard has no turn limit). Unchanged. **19xx unlock:** Hector mode, Kishuna killed, then Yes to the side-quest prompt; the Nils level check is gone. 19xx's win is still seizing the throne.
  - **Four-Fanged Offense:** the same lords'-level test as vanilla (living Eliwood + Hector + Lyn, 50+), but 50+ now shows a Yes/No prompt: Yes = Linus, No = Lloyd. Under 50: Lloyd, no prompt. The prompt comes after the Athos scene, at the end of Living Legend or of Genesis.
  - **Heaven Seals:** the Athos scene before Four-Fanged Offense now gives one with no condition (new). Unfulfilled Heart's give is unchanged (same flag check as vanilla). Vanilla's give to Eliwood in Battle Before Dawn is **removed**. The doc's third seal wasn't found in events; the main lord's auto-promotion at Battle Before Dawn is the doc's claim (not traced).
  - **Karla (31xH):** she only **appears** on turn 1 if **Bartre is deployed as a Warrior of level 2+** (turn-1 check `sub_0807D9E4`; Legacy changes vanilla's `level > 4` to `level > 1`, ROM 0x7DA04). Without that she never shows up, so neither talk is possible. Once she is there, Bartre's talk is unchanged (a real fight, she joins if both survive; the talk itself has no class or level check). **New: Karel talking to her recruits her at once.** (Corrected 2026-12-11, hh-29 notes and fixes-2026-12-11.md.)
  - **Pent:** his death in Living Legend still ends the game (the doc says otherwise; ROM wins). Genesis adds a non-fatal death quote.
  - **Dragon's Gate:** unchanged. Legault turn 2 / Member Card Thief turn 7 (Eliwood), turn 1 / turn 2 (Hector); on Hard a second Thief without the card (turn 6 / turn 3).
  - **Gold:** Eliwood's tale starts with 10,000 G (turn-1 event, unchanged). Lyn and Hector start gold comes from new-game code, not read.
  - **Emblem Seal:** a different item from the Fell Contract (vanilla's unused dummy id). Unbreakable, no use effect, 10,000 G; its description claims +10 Hit/Avoid while carried (whether that works: play check). The old Fell Contract id is renamed **Lord seal** (a promotion item for lords Lv 10+, 20,000 G; where it's sold or given: not traced).

## Area table

| Area | Status | Legacy | Evidence |
|---|---|---|---|
| Tales, modes and unlocks (V:DF-01–DF-03, stages "How the tales fit together") | **changed** | Every tale and difficulty is open from the first game (like FE7 Plus, V:DF-04). **Casual Mode** added (fallen units return next chapter): never used under zero-loss. | P02 p.4 |
| Lyn Hard (V:DF-05) | **changed** | Rebuilt as a "medium" mode: enemy levels stay 1–3 (to keep EXP low) but every enemy gets a hidden Hard Mode Bonus (HMB) of +1 to +7 levels' worth of stats. Per-map HMB in chapters.md. v1.1: Prologue HMB +1 (was +3). | P02 p.57, P03 |
| Eliwood Hard (V:DF-06) | **changed** | Gets HMB like Hector Hard: 11E +3, 12E +3, 13xE +4, everything else +5; Light part 2's dragon +8. Promoted enemies on Hard use stats as if promoted at Lv 16 (Normal: Lv 12). | P02 pp.4, 97–98, 236 |
| Hector Hard (V:DF-07) | **changed** | HMB lowered on the first maps: 11H +3, 12H +3, 13xH +4, everything else +5 (vanilla +5 everywhere). Enemy growths raised; more promoted enemies and better weapons through the mid and late game; the team calls Victory or Death the hardest map. | P02 pp.4, 239–240 |
| Hard deployment slots | **changed** | Most maps that had fewer slots on Hard than Normal got at least +2; usually one fewer than Normal. | P02 p.4 |
| Hard Mode bonuses on recruits | **changed** | Dart and Karel now get Hard Mode bonuses (vanilla: no). Dorcas got one in Lyn Hard in v1.0; v1.1 removed it. | P02 p.4, P03 |
| Lyn Hard reinforcements | **new** | Hard-only reinforcement events in Ch 6, 8 and 10 (LG-06). | P05 |
| Lyn's tale carry-over (V:MS-01–03) | **changed** | Units now join the main story at about the level they'd reach in an even Lyn's tale, so skipping it no longer leaves them weak; Dorcas is set lower and Rath joins at Lv 13. Ninian copies Nils's end-of-Lyn's-tale stats if Lyn's tale was played. Lyn's gem rule (assets): open (doc silent; Lyn's no-Lyn inventory lists "Blue Gem or the Lyn's-tale gem"). | P02 pp.9, 28, 57 |
| 19xxH condition (V:MS-02) | **changed** | Nils's level requirement removed; Kishuna must be killed in 19x (he leaves at turn 12 enemy phase on Hard or after his first combat), then accept the side-quest prompt. | P02 p.4, P05 LG-07 |
| Four-Fanged Offense branch (V:stages Branches) | **changed** | Lloyd is the default. With the living lords' total level at 50 or more, a Yes/No prompt **offers** the Linus chapter. | P02 p.4, P05 LG-07 |
| Pale Flower of Darkness (V:stages Branches) | **changed** | One large map with both bosses and both recruits; win by seizing Kenneth's throne; Jerme's side is optional. Karel arrives turn 10 (green); Harken arrives after Jerme falls. The Kenneth/Jerme EXP split no longer picks a map. **Karel and Harken both join in one run** (vanilla: one). | P02 pp.4, 187–190, P05 LG-07 |
| Lord-specific recruits | **changed** | Either lord, in either tale, can recruit Legault, Hawkeye, Karel, Nino and Vaida, and can trigger the Living Legend talk with Pent. | P02 p.4 |
| Lord promotion (V:SYS-26) | **changed** | Heaven Seals by event: one in the Athos scene before Four-Fanged Offense (new) and one at Unfulfilled Heart (as vanilla); vanilla's Battle Before Dawn seal is removed. The main lord auto-promotes at the end of Battle Before Dawn per the doc (vanilla: after Cog of Destiny). No third seal: the main lord's automatic promotion at the end of Battle Before Dawn replaces vanilla's gift (ROM, eh-16 notes). A new "Lord seal" item also promotes lords. Two seals plus the auto-promotion cover all three lords. | P02 pp.6, 55, P05 LG-07 |
| Weapon effectiveness | **changed** | 3× for almost all effective weapons (JP value); 2× stays on dragon-effective weapons, Short Bow and Wind Edge. | P02 p.5 |
| Weapons (V:SYS-22–24) | **changed** | Uses raised on most weapons, worth raised with them; many stat tweaks. Notable: Wind Edge now a physical 1–2 range sword for Myrmidon/Swordmaster/Lyn (v1.1: 40 uses; changelog says 3,600 G, ROM D01 says 85 G a use = 3,400 G); Wo Dao 1–2 range (v1.1: B rank, 35 uses, 25 crit); Short Bow 1–2 range; Short Spear a light javelin; Light Brand and Runesword gain uses; Luna 20 uses; Nosferatu buffed. S-rank rule untouched (doc silent): open. | P02 pp.38–50, P03 |
| Shop prices | **changed** | Follow the new worth (price per use kept, more uses), e.g. Iron Sword 600, Javelin 800, Vulnerary 500. Affects funds and the Lyn's-tale asset total. | P02 pp.39–52 |
| Items (V:systems Items and shops) | **changed** | Earth Seal replaces Wallace's Knight Crest (Lyn Ch 9) and the Elysian Whip village in 25H; Fell Contract removed and Ocean Seal renamed: item 0x96 is the Knave's Seal, 10,000 G, promoting Pirate and Thief (ROM promotion list, fixes-2026-12-11); Mine fixed (no glitch); new Blue Gem in Living Legend; Body Ring in the new Dread Isle ruins; Energy Ring steal in 17H; Sonia drops the Emblem Seal: not usable, claimed +10 Hit/Avoid while carried (LG-07). | P02 pp.52–55, 57 |
| Classes and caps | **changed** | Promotion weapon ranks raised (at least D, swords mostly C, staves D); Blade Lord C bows and 7 move (v1.1 +1 con); female Sage B staves; Snipers +15 crit; Assassins Canto and +1 move; Bishops +1 skill cap; unpromoted lord caps raised (Lyn Spd/Skl +4, Hector Def/Str +4, Eliwood +2 all). | P02 pp.5–6, P03 |
| Playable units | **changed** | Most units' bases and growths changed; Eliwood gains lances, Hector swords; Farina joins promoted; Jaffar gains Steal and Canto. Per-unit table in P02 pp.8–37 (used in the phases, not copied here). | P02 pp.8–37, P03 |
| Supports (V:SYS-11–15) | **changed** | Faster: slowest pairs about +4 per turn (vanilla +1), about 8–10 turns to a rank; Bartre and Dorcas reach C in 3–4 turns. Light affinity gives Attack, Defence, **Avoid** and Crit (vanilla Hit). Partner lists, the 5-level cap and the Lyn's-tale exclusion: doc silent, open (ROM check). | P02 p.5 |
| Enemies | **changed** | Enemy growths raised (promoted classes more); Lyn's-tale generic slots split so reinforcements differ from starting armies (P04 #57). Per-map changes in chapters.md. ROM read (LG-06) below. | P02 p.239, P04, P05 |
| Rankings (V:SYS-06–10) | **changed** | A patch makes rankings work properly in Hector's tale (vanilla bug). Scoring otherwise: open. | P02 credits |
| Tactician (V:SYS-01–05) | open | Doc silent. Afa's Drops still exists (item table). | P02 p.52 |
| Arenas (V:SYS-30) | open | Doc silent. | — |
| Sound Room (V:SYS-17) | **unchanged** | LG-04. | P05 |
| Soft reset, saves (V:DC-04, DC-15) | **unchanged** (reset) / assumed (saves) | LG-02; no save-expansion patch in the credits. | P05, P02 credits |
| Fog, weather (V:SYS-33–34) | **changed** | Lyn Ch 10 rain removed; Pale Flower's merged map has snow on a schedule; other maps per chapters.md. | P02, P04 |
| Endings, extended epilogue (V:SYS-18, MS-04) | open | Doc silent. | — |
| Battle-animation toggle, danger zone, growth display, HP bars, boss "won't move" marker | **new** | QoL from FE7 Plus and other patches. | P02 p.4 |
| Dance/steal EXP | **changed** | Patch named "EXP value in dance, steal, etc. EXP+10". Exact value: open. | P02 credits |

## Bugs and fixes

- **LG-B1 Light part 1 warp bug** (team's note): killing the last enemy of the six lower rooms on enemy phase can make a top-room enemy appear on that tile. Kill it on player phase. P02 p.234.
- **LG-B2 Mine glitch removed** (vanilla Mine could be abused). P02 p.53.
