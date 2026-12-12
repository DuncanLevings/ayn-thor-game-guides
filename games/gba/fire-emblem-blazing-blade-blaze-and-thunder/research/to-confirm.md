# To confirm — Fire Emblem: Blaze and Thunder

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

"Open" holds questions from the research gate that no single step depends on yet. Stage 4 attaches each one to a step ID.

## Open

### Tactician Emblem gifts
- **Question**: does a tactician profile give Eliwood the Emblem weapons in Ch 11 and Serra the Emblem Seal in Ch 12, and do those items have the buffs the author describes (+2 Mt / +5 crit; the Seal blocking crits)? The author described this in an older build (P02 post 27).
- **Tried**: a whole-ROM scan for give commands with those item ids (none in either ROM); the Ch 11–12 scripts and join inventories (unchanged apart from a Slim Sword for Eliwood); the item table (Emblem entries unchanged); the changed code blocks (no hook traced to them).
- **Unchecked**: new code hooks at 0x0808xxxx in the stat-screen/UI area.
- **Blocked**: none.

### Farina's Eliwood-mode fix
- **Question**: in Eliwood mode Crazed Beast, does Farina join through Eliwood's talk, and does she leave if the first offer is refused (author, P02 post 23)?
- **Tried**: her event scripts and gold-check routines are byte-identical to clean (rom-events.md §2).
- **Unchecked**: talk-list fields for an Eliwood talker, and any new code.

### Arena in New Resolve
- **Question**: does New Resolve (Ch 21) have an arena? The author's post about Karla suggests it.
- **Tried**: events only. Map tiles weren't decoded.

### Fog in Dread Isle and 19xx
- **Question**: the vision actually in play. The chapter table says 5 and 4, but each opening sets vision itself (3 and 2 in both ROMs).
- **Tried**: chapter-table bytes and opening scripts.

### Lyn's-tale gem bands and asset values
- **Question**: the White/Blue/Red gem thresholds, and how item worth counts, now that prices changed.
- **Tried**: not traced (vanilla rule, Legacy LR-02 method available).

### Eliwood's starting sword rank
- **Question**: E (character table) or D (the author's post 33, an older build)? It decides which swords he can use before promotion (he starts with Torm Hast, a lance, and a Slim Sword).
- **Tried**: character and class tables (both say E, with Lance D/C).

### Dragon Axe availability
- **Question**: where the one Dragon Axe per run comes from (author, P02 post 40).
- **Tried**: events and chests in both ROMs (no Dragon Axe give).

## Resolved

<!-- Move entries here when settled: answer, source, date. -->
