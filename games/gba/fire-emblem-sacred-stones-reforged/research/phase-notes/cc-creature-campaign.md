# Phase notes: Creature Campaign (cc01–cc37)

Written 2026-12-10, Stage 4.

## Sources (no new reads; all from settled research)
- Start and shops: chapters.md Creature Campaign section, RF-67 (recruits and item changes), RF-69 (Rausten secret shop boosters 3,000/4,000/5,000 G, unlimited Master Seals), RR-08, RR-13. Extras → Map start: base pack SYS-42 / STG-CC-01; Reforged keeps the code path (batch 17).
- Weapons unbreakable (RF-08), so Myrrh's Dragonstone doesn't wear out.
- Valni floors: chapters.md Valni table (RF-63, RF-64); floors 1–7 placement equals vanilla, so the base pack's floor layout notes (stairs, towers, east-column trigger) carry over. Floor 8: Dioltach (Glaistig, range ≤3, Black Gem), two random Lv 20 legendary heroes on turn 1, Cyclopes, Gorgon; the chest script wasn't decoded (author: rarely Glaistig or a Dark Seal).
- Lagdou floors: chapters.md Lagdou table (RF-65, RF-66 randomized chests, RF-B1 Skulvacht weapon description crash).
- Recruit conditions and 200-kill / 3-clear rules: vanilla, unchanged (RF-67; base pack STG-VAL-03, STG-LAG-02).
- Black screens: RF-B7, RF-B8, RF-28; copy-to-slot-3 workaround as e27.
- Handbook 15 and 17 written with these phases.

## Decisions
- Climb phases split at floors 4/5 (Valni) and 5/6 (Lagdou) as in the skeleton; each split is one run.
- No verify flags.

## cc14 and handbook 18 (Sound Room research, 2026-12-10)
- Sound Room table 0x19776A0: 16-byte entries {u32 song, u32 length, u32 ?, u32 name text}; 80 entries. New song IDs: Friendship and Adventure 0x3DF, Precious Things 0x3D8, Companions 0x3D7, Distant Travels 0x3D9, Inescapable Fate 0x3DE, Valley 0x58, Premonition 0x3E1, Fodlan Winds 0xA8, Rise to the Challenge 0x3DA, Softly with Grace 0x3DC, Everything into the Dark 0x3DD.
- Chapter data +0x16 (map music) places Companions (0x09 It's a Trap!, 0x0F/0x1C Scorched Sand), Inescapable Fate (0x12, 0x1F, 0x14, 0x21), Valley (0x24–0x2A), Premonition (0x2E–0x36), Friendship and Adventure (districts 0x3B, 0x3C, 0x4F, 0x50, 0x51), Distant Travels (0x52, 0x53).
- Event music opcode found as 0x1220 (common to known scene songs in vanilla). Hits for new songs: Companions and Inescapable Fate only.
- Boss-music table at 0x1FA8CA0 ({u32 character, u32 song}): Rise to the Challenge = Tirado, Binks, Pablo, Aias, Gheb, Beran; Softly with Grace = monster bosses 0x50, 0x56 (big Gorgon, Two Faces of Evil), 0x5C, 0x5D, 0x5E; Everything into the Dark = Morva, Skulvacht, Dioltach, 0xBD (Sacred Stone and Lagdou Dracozombies).
- Precious Things and Fodlan Winds: no hit; cc14 sound-room step carries verify; to-confirm entry added.
- Vanilla track contexts by title from the base pack's handbook (Link Arena Practice for Colosseum Defeat, Victory Songs from dungeon clears, death/game-over policy).
