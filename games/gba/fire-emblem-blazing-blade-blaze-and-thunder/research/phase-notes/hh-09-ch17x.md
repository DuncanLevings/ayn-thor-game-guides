# Phase notes: hh-09-ch17x

Research pass 2026-12-11. Sources: `../chapters.md`, `../source-notes/rom-enemies.md` (0x15), ROM event read this pass (`rom-events.cjs ... 15`) and `bt-groups.json` (HH army group 0x08CCBDC0, 21 units; Damian group 0x08CCBF90); placement group (Hard) 0x08CCBA10 (6 tiles); `eh-08-ch17x.md` notes; Legacy `phases/hh-09-ch17x.md`; vanilla `research/phase-notes/hh-09-ch17x.md`. Chapter 0x15.

## Step evidence

- Goal "Speak to Fargus" (talk entry any unit → Fargus). Deploy 6.
- Villages (mode-independent scripts): (17,6) Canas (Shaman L8; Flux, Secret Book); (15,9) Devil Axe; (12,4) Short Bow; (8,5) Sleep; (3,1) Lancereaver. Vendor (4,4) Heal, Mend, Fire, Thunder, Lightning, Shine, Flux.
- Crew HH (21): Fargus Berserker L18 promoted and Dart Pirate L8 (AI 6: never act); level 17 Pirates: Killer Axe (9,8), Devil Axe (9,7), Hammer (8,7) (all AI 0/3, wait), **Swordslayer (11,13)** and **Halberd (12,14)** (AI 0/0: come from turn 1); Archer L17 Killer Bow (8,8); Mage L15 Elfire (9,6); Shaman L17 **Nosferatu** (9,9); L7 Iron/Hand Axe Pirates ×10 (one at (22,3) by the start, AI 0/0). HMB +6.
- Provoke: misc area (0,5)–(14,14), flag 0xD.
- Damian squad: turn 2 **enemy phase** (mode 0) at (2,14): Damian Paladin L5 promoted **Steel Sword + Steel Lance**, Cavalier L7 Iron Lance, Troubadour L7 Heal, **Nomad** L7 Iron Bow. Hector Hard has a Nomad where Eliwood Hard has a second Cavalier, and no Killing Edge.
- Canas is on the caster side of the Pale Flower check (rom-events §1), so he takes kills here.
- Swordslayer targets sword units (vanilla note e1-12, S002); Halberd triple vs mounted.

## Route decisions

- Team for magic-heavy routing (pirates have almost no Res): Erk + Canas; Marcus and Priscilla mounted, kept from the Halberd.
- Tally note at the talk step (lords' total and caster/Bartre levels), checked again in hh-14.

## Gaps

- Damian's squad's exact path not traced (AI 0/0, rides at you).
