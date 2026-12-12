# To confirm — Fire Emblem: Blaze and Thunder

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

"Open" holds questions from the research gate. Each names the step that carries it, or says no step depends on it.

## Open

### Tactician Emblem gifts
- **Step**: `eh-01-ch11-ch12-check-eliwood` (`verify`; info only, no step relies on the gifts).
- **Question**: does a tactician profile give Eliwood the Emblem weapons in Ch 11 and Serra the Emblem Seal in Ch 12, and do those items have the buffs the author describes (+2 Mt / +5 crit; the Seal blocking crits)? The author described this in an older build (P02 post 27).
- **Tried**: a whole-ROM scan for give commands with those item ids (none in either ROM); the Ch 11–12 scripts and join inventories (unchanged apart from a Slim Sword for Eliwood); the item table (Emblem entries unchanged); the changed code blocks (no hook traced to them).
- **Unchecked**: new code hooks at 0x0808xxxx in the stat-screen/UI area.
- **Blocked**: none.

### Farina's Eliwood-mode fix
- **Step**: `eh-20-ch25-recruit-farina` (`verify`).
- **Question**: in Eliwood mode Crazed Beast, does Farina join as the step describes, and does refusing her first offer still leave the second talk (author, P02 post 23)?
- **Tried**: her event scripts and gold-check routines are byte-identical to clean (rom-events.md §2). The talk list has no Eliwood talker: Farina → Hector (any mode) is the first offer, Hector → Farina the second; a second refusal or short gold moves her off the map (eh-20 phase notes). The step deploys Hector, holds 20,000 G by turn 5 and accepts the first offer.
- **Unchecked**: any new code; whether a first refusal still allows the second talk.

### Arena in New Resolve
- **Step**: none in Eliwood's tale (eh-15 only says not to fight in an arena). No Hector step relies on an arena either (hh-16 phase notes).
- **Question**: does New Resolve (Ch 21) have an arena? The author's post about Karla suggests it, and a village there still has the vanilla "arena in town" hint text (eh-15 phase notes).
- **Tried**: events only. Map tiles weren't decoded.

### Fog in Dread Isle and 19xx
- **Steps**: `eh-10-ch19-prepare-dread-isle` (assumes vision 3), `eh-13-ch19xx-prepare-a-glimpse-in-time` (assumes vision 2), `hh-11-ch19-prepare-the-dread-isle` (vision 3), `hh-14-ch19xx-prepare-a-glimpse-in-time` (vision 2).
- **Question**: the vision actually in play. The chapter table says 5 and 4, but each opening sets vision itself (3 and 2 in both ROMs).
- **Tried**: chapter-table bytes and opening scripts (`VCWF`).
- **Unchecked**: the maps weren't played.

### Lyn's-tale gem bands and asset values
- **Step**: `l1-07-ch10-end-of-lyns-tale`, also shown in `l2-07-ch10-end-of-lyns-tale` (info only; no step depends on it, because the plan uses the Robe, Ring and Earth Seal anyway).
- **Question**: the White/Blue/Red gem thresholds, and how item worth counts, now that prices changed.
- **Tried**: not traced (vanilla rule, Legacy LR-02 method available).

### Eliwood's starting sword rank
- **Step**: `eh-01-ch11-ch12-check-eliwood` (`verify`; the route assumes E).
- **Question**: E (character table) or D (the author's post 33, an older build)? It decides which swords he can use before promotion (he starts with Torm Hast, a lance, and a Slim Sword).
- **Tried**: character and class tables (both say E, with Lance D/C).

### Stealing staves
- **Step**: none yet; the handbook (`10-map-commands#steal`) says the code read allows it but it is untried. The first step whose plan steals a staff carries the `verify`.
- **Question**: can a thief steal a staff in v2.3, and without a Skill check?
- **Tried**: rom-code.md §5 says staves pass with no check; rom-data.md's IsItemStealable summary says "no staves". delta.md BT-05 follows rom-code.
- **Unchecked**: a re-read of the steal hook to settle the two notes; a steal attempt in play.

### Chapter-card numbers in Eliwood's tale
- **Step**: none (handbook `12-tales-and-modes#the-three-tales` tells the player to go by the chapter name).
- **Question**: with 15H and 25H added, do Eliwood's tale's title cards show Hector-style numbers (16 for Noble Lady) or the original Eliwood numbers?
- **Tried**: nothing (chapter-title graphics not read).

## Resolved

### Dragon Axe availability
- **Answer**: Hawkeye joins in Living Legend carrying a Killer Axe **and a Dragon Axe** in BT (clean ROM: only the Killer Axe). Step `eh-17-ch23-recruit-hawkeye` says to keep it. Source: ROM army groups, Eliwood Hard chapter 0x1D (eh-17 phase notes). Settled 2026-12-11.
