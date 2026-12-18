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
- **Question**: Does the game survive the Deck sleeping and waking with RetroArch running, and does RetroArch resume cleanly after the Game Guides Switcher freezes it while the guide is up?
- **Settled 2026-12-17**: R4 brings the guide up and returns, with the game frozen and resumed by the plugin in Gaming Mode (owner check on the Deck with Disgaea 5 Complete; not yet with RetroArch).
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

### eh-09-ch23-ch24-kill-vaida-and-clear, hh-21-ch26-clear-unfulfilled-heart (FE7 Plus) - settled 2026-12-17
- **Settled**: the ROM tables show Vaida identical in the Plus ROM and the vanilla one (Spd 13-15 + 9 from her Spear = 22-24 on Hard), so she is weaker than the first plans assumed. Both plans never attack her and only keep units out of her reach, so they stay valid and need no variant; the only wrong figure was hh-21's doubling threshold ("under about 21"), now "18 to 20 or less" (doubling needs 4 attack speed more than the target).

### hh-29-ch32 (Limstella, Hector Hard) - settled 2026-12-17
- **Settled**: the ROM model (chapter hard bonus 5 levels) gives HP 69-71, Mag 25-27, Spd 18-19, and the Victory or Death wiki's Hector Hard table agrees; only the FEW infobox shows the Normal figures (no bonus). Two sources agree against one that looks unmodified, so the steps' figures stand. Optional glance in play.

### hh-23-ch28-clear-battle-before-dawn (FE7 Plus) - narrowed 2026-12-17
- **Narrowed**: the ROM model (without his hidden promoted-enemy bonus) gives Maxime Spd 13-17 vanilla and 16-20 Plus on Hector Hard. The wiki's vanilla figure is 16-19, so the hidden bonus is about +3 low / +2 high; applying it to Plus gives 19-22, exactly the step's range. Inferred, not read in play.
- **Unchecked**: his Spd in play under Plus. To be confirmed while playing.

### App limitation (database reveal)
- Resolved 2026-12-17: the app now takes `firstSeen` from mod variants, and gen-data.cjs gives each card first seen in l1, e1 or h1 a Plus `firstSeen` at the first Plus-run phase covering the same chapters (188 entries).
