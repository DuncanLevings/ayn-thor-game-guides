# To confirm — Fire Emblem (The Blazing Blade)

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

### 00-setup-app-switching (device test only)
- **Question**: In Gaming Mode on the Steam Deck, does bringing up the Steam menu or a guide tab over RetroArch pause the game (`pause_nonactive`), and does the game come back with picture, sound and buttons after that and after sleep?
- **Tried**: RetroArch source (`pause_nonactive` defaults to true on every platform); Steam and libretro forum threads. See the Sacred Stones pack's research/device-compat.md SD-12. No report covers the Steam overlay or a Decky tab over RetroArch.
- **Blocked**: none. Only a run on the device can answer this.

### h1-16-final-1-final-2-check-the-sound-room, hh-32-final-2-check-the-sound-room-including-the-exten, e1-15-final-1-final-2-check-the-sound-room
- **Question**: whether the lord's fall in the safe Game Over attempt also unlocks Sound Room track 90, Within Sadness (the Sound Room table lists it as "Character dies"), or whether another unit's death is needed.
- **Tried**: sf Sound Room table (90 = character dies; 91 = Game Over music); decomp message constants (name only) and include/constants/songs.h (song IDs unnamed); phase notes hh-32 and e1-15.
- **Blocked**: none. No local source says which song a lord's defeat plays.
- **Unchecked**: in play, after the Game Over attempt, whether track 90 shows its name. To be confirmed while playing.

### l2-04-ch8-ch9-ch10-finish-lyns-tale-on-hard-with-an-s-rank
- **Question**: whether Lyn's tale Hard appears in Extras → Battle History as soon as Lyn's tale ends on a file that continues into Hector's tale, or only after that file's main tale is cleared; and which screen "view her battle history" reads (Battle History or Lyn's own record).
- **Tried**: V21 (badge text: S rank on Hard, then view her battle history), S001 Rankings (six rank sets, one per tale and difficulty), S002 part 44 (Battle History after a full clear), e1-15 notes. No source shows the menu right after Lyn's tale. The step checks right away and again after the next tale.
- **Blocked**: none. RA trigger logic not available locally.


## For the owner (data audit, 2026-12-17)

Found by checking the text against the decoded ROM (`audit.md`). Not changed, because they touch strategy or the data couldn't settle them.

### eh-09-ch23-ch24-kill-vaida-and-clear, hh-21-ch26-clear-unfulfilled-heart (FE7 Plus)
- **Question**: the Plus ROM doesn't raise Vaida's stats, so she doubles attack speed 18 or less on Eliwood Hard, not 21. The plans were written for the stronger figures; should they be relaxed? (Numbers already corrected.)

### hh-29-ch32 (Limstella, Hector Hard)
- **Question**: FEW shows Limstella in Hector Hard with no bonus levels (HP 68, Str 24); the ROM model gives HP 69–71, Mag 25–27. Which is right?
- **Unchecked**: her stats in play on Hector Hard. To be confirmed while playing.

### hh-23-ch28-clear-battle-before-dawn (FE7 Plus)
- **Question**: Maxime's "Spd 19–22" under FE7 Plus. He is raised in the Plus ROM but has no boss flag and promoted enemies' hidden level bonus isn't modelled, so the range wasn't checked.
- **Unchecked**: his Spd in play. To be confirmed while playing.

### App limitation (database reveal)
- A database entry's `firstSeen` can't vary by mod, so under FE7 Plus a few cards first seen in l1, e1 or h1 open earlier than the Plus route reaches them. Needs an app change if it matters.
