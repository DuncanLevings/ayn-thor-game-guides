# Phase notes: l1-02-ch3-ch4-ch5

Research pass 2026-12-11. Sources: `../chapters.md`, `../source-notes/doc-lyn.md` (pp.68–76), `../source-notes/rom-enemies.md`, ROM event reads (`tools/rom-events.cjs`, chapters 0x03–0x05, this pass), P03 (v1.1 notes via chapters.md); vanilla `phase-notes/l1-02`, `l2-02`.

## Step evidence

- gold-village: **ROM (v1.1) resolves the to-confirm item**: the north-west village (2,2) runs `MONE 2000` and gives no item; no Ch 3 enemy carries a Red Gem. The doc's "Red Gem from the NW house" is v1.0 text. So the village gives 2,000 G only. Raider: Brigand with village AI from the north-east (vanilla; ROM AI byte). Archers ×3 vs fliers (P02 p.5).
- recruit-wil: village (3,6) loads Wil for any visitor; Lyn gets different lines (ROM script `IFUA` Lyn check). No turn event adds Wil in either ROM, so no "joins on turn 3" claim.
- Chapter 3 clear: nine enemies (ROM); south Archer drops a Vulnerary (ROM drop, P02); v1.1: Lyn one tile closer to the Archer, one Mercenary slower so Florina doubles (P03). Migal Steel Axe, static.
- recruit-dorcas: ROM opening loads Dorcas green then `CHANGE_FACTION` to red (enemy), talk Lyn → Dorcas (talk list). So vanilla behaviour stands. rom-enemies.md counted him as green, which is why "initial enemies 14 → 13" appeared; the generic army is unchanged. v1.1 removed his Hard bonus (P03).
- Chapter 4 clear: reinforcements turn 2 (east middle, Brigand), turns 3–7 NE Mercenary + SW Brigand (ROM, P02 p.72); NE Brigand drops the Iron Axe (P02 p.72; ROM drop). HMB +1 (P02).
- recruit-serra/erk: green on turn 1 (ROM); one Lyn talk recruits both (vanilla).
- Chapter 5 clear: two Mercenaries at battle start (ROM); Red Gem drop from a Brigand (ROM, P02 north-west); Bug Iron Axe, redesigned high Def/low Res (P02 p.75); armoury at (14,3), east edge near the top (ROM), stock and prices P02 p.75.

## Gaps

- Lyn start gold (to-confirm): steps only spend Chapter 3's 2,000 G.
- Bug's exact stats (image only): plan is forecast-based.
