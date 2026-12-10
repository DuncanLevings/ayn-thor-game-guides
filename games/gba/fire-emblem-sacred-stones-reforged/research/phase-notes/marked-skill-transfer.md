# RF-75 — Marked-enemy skill transfer, settled from 1.0.4

Date: 2026-12-10. Scope: RF-45's enemy-phase and full-slot questions; follow the pending skill's writer to its active chapter event. Budget: one focused follow-up trace, including isolated execution of the relevant ROM routines. Source: R-S02, the checksummed 1.0.4 ROM. No device test or save file was used. This supersedes RF-45 and the open conclusion in RF-74.

## Answers for the route

- **Enemy-phase counter-kills count.** The active grant events call a helper that chooses the surviving battle participant, whether attacker or defender. It never checks whose phase it is. Give the intended unit the kill on whichever phase is safe.
- **Five displayed skills do not prevent learning.** The actual storage limit is **four learned skills**, separate from personal and class skills. With an empty learned slot, the drop is appended. With all four occupied, the incoming skill is queued and the game opens the forget-skill menu; replace one learned skill to take it. The menu has separate personal/class entries and four learned entries; its learned-entry callback writes the replacement. The incoming skill also has its own menu entry. Do not describe five as a universal cap.
- **Aias gives the Avoid version of Frontline:** +10 Avoid when the foe initiates. Both ordinary and Dozla-specific grant paths use runtime skill ID `0x71`.
- **Exception confirmed: Riev on Ephraim's route cannot newly grant Soulbound in 1.0.4.** Its pre-grant branch is inverted relative to the useful condition: it skips the grant when the survivor lacks the skill. If the survivor already has a learned copy, the learner rejects that duplicate. Exclude this broken opportunity from 100% coverage under the no-bugs policy; do not route a workaround. Eirika's grant works on either phase.

## The complete connection to the kill

Offsets below are ROM file offsets; CPU code addresses add `0x08000000`.

1. The death-quote lookup at `0x846E4` redirects to `0x15D970`. It selects the dead character's row from the table at `0x1FA1FA0`, matching chapter and optional killer. The defeat-event flow sets that row's flag (`eventinfo.c`, `DisplayDefeatTalkForPid` / `CheckBattleDefeatTalk`). Examples: Bone's row `0x1FA1FB8` sets flag 2 in chapter ID `0x02`; Zonta's `0x1FA1FF4` sets flag 2 in `0x05`; Riev's `0x1FA21B0`/`0x1FA21BC` set flag `0x27` in `0x14`/`0x21`. Aias has a Dozla-specific row at `0x1FA20A8` (flag `0x10`) before the general row at `0x1FA20B4` (flag 2).
2. The chapter's **active miscellaneous-event list** contains an AFEV entry for that death flag. `EvCheck01_AFEV` checks the flag; `RunWaitEvents` dispatches it after the action. These are independent of the carrier's visual state marker. The earlier hunt for a consumer of `0x20000000` was therefore not the route to the grant.
3. The grant script checks Lunatic, then calls **`0x15D830`**. This helper reads `gBattleActor` (`0x0203A4EC`) and `gBattleTarget` (`0x0203A56C`), checks their current HP at offset `0x13`, and writes the surviving participant's character ID to **event slot C**. Dead attacker + live defender selects the defender; live attacker + dead defender selects the attacker; neither or both dead produces `-1`.
4. `SADD` copies slot C into slot 2. `CUSA -3` selects the unit from slot 2 (`GetUnitStructFromEventParameter`, `0xBC50`; `Event38_ChangeActiveUnit`, `0x10618`). `CHECK_ACTIVE` and another slot copy preserve that recipient, and `SVAL slot1,<skill>` sets the skill to grant. No turn-side check occurs.
5. The script calls **`0xB63F38`**, which resolves the unit from slot 2 and calls **`0xB63FEC`** with unit, skill and event parent. That wrapper first writes the skill ID to **`0x0202BCDE` at `0xB63FF4`**, then calls **`0xB4A8D4`**.
6. The learner indexes `0x0203E884 + characterId * 16 + 1`, scans **four** learned bytes, and appends into an empty slot at `0xB4A8F4`. If full, **`0xB4A908` writes `0x8000 | skillId` to `0x0202BCDE`**. Thus these are the two pending-value writers on the actual marked-kill path, rather than merely plausible unrelated learner calls.
7. The wrapper starts blocking procedure **`0xB64034`**, storing the recipient at proc offset `0x2C`. Its callbacks **`0xB64074`** (skill popup) and **`0xB64068` → `0xB640E0`** then handle the queued value. The latter tests bit 15; full storage reaches **`0xB64104`**, the forget-skill menu. This **event-parent procedure** is the connection that the earlier combat-procedure trace lacked.
8. Choosing a learned entry executes **`0xB64354`**. It shifts the following learned entries left and appends the queued skill at `0xB6437E`. Personal/class entries use a different selection callback; do not tell the player to replace an innate skill.

## Active grant scripts checked

All use the survivor helper and event learner above. The two Aias scripts are alternative ordinary/Dozla paths. Duplicate end-scene fallbacks also exist for Bone, Selena and the Gorgon; the active death-flag entries below fire first and set their completion flags. For example, Bone's death entry sets `0x18`, which the old end-scene fallback explicitly checks before attempting another grant.

| Carrier | Chapter ID(s); AFEV list entry | Grant script; runtime skill ID |
|---|---|---|
| Bone | `02`; `1262F74` | `16B9474`; `22` Wrath |
| Zonta | `05`; `15F47BC` | `1262FE8`; `1E` Precision |
| Novala | `07`; `1A63198` | `1353CF0`; `64` Natural Cover |
| Tirado | `09`; `15F55CC` | `1357008`; `59` Cleave |
| Pablo | `0B`; `183BB28` | `135E2B8`; `65` Soul Shackle |
| Aias | `0D`; `15F55E4` / `15F55F0` | `139F0EC` / `184A25C`; `71` Frontline |
| Beran | `18`; `15F5674` | `15F56A4`; `99` Hawkeye |
| Selena | `1A`; `15F61C8` | `15F6234`; `55` Stormcall |
| Caellach | `0F` / `1C`; `1807988` / `15FE764` | `13E13A8` / `159C258`; `73` Ambition |
| Gorgon | `12` / `1F`; `15F5614` / `10614DC` | `15EA12C`; `6A` Dark Binding |
| Riev (Eirika) | `14`; `166B570` | `16B97BC`; `9F` Soulbound |
| Riev (Ephraim) | `21`; `166B394` | `16B982C`; `9F`, broken branch |

**Runtime IDs correction:** RF-25's old numbers were indices relative to the earlier description-table base `0xB2B3A8`, offset by `0x3C` from runtime IDs. The actual menu reads descriptions at **`0xB2B420 + skillId * 2`** (see `0xB643F8`); e.g. `0x22` → text `0xE42`, Wrath. Personal skills are bytes at **`0xB2AF20 + characterId`**, class skills at **`0xB2AE20 + classId`**. The checked boss bytes match the grant IDs. This resolves the carrier assignments without inventing a marker consumer. It does not claim a full review of every other unit/class assignment.

## RF-B9 branch evidence

Both Riev scripts first call the survivor helper, put `0x9F` in slot 1, then call the skill tester wrapper **`0xB63F64`**, which returns ownership in slot C.

- Eirika, **`0x16B97F0`**: `BNE label 9001, slot0, slot0`. Both slots are zero, so this branch never skips the grant.
- Ephraim, **`0x16B9860`**: `BEQ label 9001, slotC, slot0`. If the skill is missing, slot C is zero and the grant is skipped. If already learned, execution reaches the duplicate-rejecting learner and adds nothing.

This explains the prior player report without a phase or slot-capacity hypothesis. The scripts' visually identical carrier markers were never sufficient evidence that their grant logic matched.

## Validation and reproducible private evidence

- `source-notes/tools/skill-events.js` → `source-notes/rom/skill-events.txt`: active chapter misc lists, script bodies through their first END, and carrier personal bytes. Success labels can occur after that first END; the executable-case reader includes those labels.
- `source-notes/tools/trace-skill.py`: Capstone disassembly. Standalone Thumb BL suffixes (`0xF800`, used with a manually loaded LR by this hack) are explicitly identified rather than silently dropping the rest of the function.
- `source-notes/tools/check-skill-transfer.py` → `source-notes/rom/skill-transfer-cases.json`: **42 asserted cases**. It executes actual ROM instructions with Unicorn for the survivor helper, unit resolver wrapper, learner, skill ownership test, overflow gate and replacement write. The small event reader interprets the decoded grant commands. Engine unit lookup and proc creation are stubbed; UI rendering is not run. The architectural effect of standalone BL suffixes is handled explicitly. No ROM or in-game save is modified.
- Cases cover attacker/defender kills for every active grant path, both Aias alternatives and both Caellach scripts; three learned-slot occupancies with two innate-skill configurations, including five displayed skills with an empty learned slot and five with full learned storage; replacement of an occupied learned entry; both Riev routes with and without an existing learned Soulbound. Assertions verify recipient memory, pending-value writers, overflow entry and replacement contents. General phase/capacity cases use Bone's active script; the other grants use the same wrapper/learner.
- Limits: this is a code result with isolated execution, not a full game boot, rendering test or device observation. The two requested transfer rules and RF-B9's branch follow from the traced code. RF-B12 was not retested in this pass; the later [RF-76 trace](chapter-end-resume.md) resolves it separately.
