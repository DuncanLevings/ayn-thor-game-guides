# Chapters — The Princess's Lament v1.17

Batches 1–2 (2026-12-10): order, numbers and recruit conditions. Flow read from each chapter's ending scripts in the patched ROM (delta LM-07, `source-notes/tools/flow.js`). Chapter numbers are the game's own (chapter data +0x80, delta LM-17, batch 2). Per-chapter reader dumps: private `source-notes/rom/ch-<id>.txt`. Per-chapter loot, objectives and reinforcements are written up in batch 3 (second source for Prologue–Ch 9: Serenes LP, L-S03).

| No. | ID | Title | Notes |
|---|---|---|---|
| Prologue | 0x00 | The Fall of Renais | Leads to Ch 1 directly |
| 1 | 0x01 | Escape! | Then the Castle Frelia interlude (0x38) |
| 2 | 0x02 | The Protected | |
| 3 | 0x03 | The Bandits of Borgo | |
| 4 | 0x04 | Ancient Horrors | |
| 5 | 0x06 | The Empire's Reach | Harold (PDF) |
| 5x | 0x05 | Unbroken Heart | Harriett, Elaine (PDF) |
| 6 | 0x07 | Victims of War | Unlock 6x (PDF) |
| 6x | 0x3B | Night Break | **New, optional.** Novala, Melville |
| 7 | 0x08 | Waterside Renvall | D'Erica escape (PDF) |
| 8 | 0x09 | Sacrifice | Renamed "It's a Trap!"; story changes begin |
| 9 | 0x0A | Distant Blade | Ephraim's side |
| 10 | 0x17 | Fort Rigwald | Seven Frelian recruits, Mia, Ramón (PDF) |
| 11 | 0x0B | Revolt at Carcino | Salvador or Klimt choice |
| 12 | 0x18 | Turning Traitor | L'Arachel, Dozla, Cormag |
| 13 | 0x3D | Creeping Darkness | Ewan |
| 14 | 0x3E | Phantom Ship | Afrira, Na'amah, Qastimon (all three must live) |
| 15 | 0x0C | Village of Silence | |
| 16 | 0x19 | Landing at Taizel | |
| 17 | 0x0D | Hamill Canyon | Saleh must survive (Dara, Ch 21) |
| 18 | 0x1A | Fluorspar's Oath | Myrrh; summoned dog must live (LM-B2) |
| 19 | 0x0E | Queen of White Dunes | |
| 20 | 0x1B | Father and Son | Rennac, Fado |
| 21 | 0x0F | Scorched Sand | Ismaire, Dara, Glen; unlock 21x |
| 21x | 0x3C | The Price of Betrayal | **New, optional.** Lorell or Avery |
| 22 | 0x10 | Ruled by Madness | |
| 23 | 0x11 | River of Regrets | Drau **or** the secret character (LM-18) |
| 24 | 0x12 | Two Faces of Evil | Secret character at start |
| 25 | 0x13 | Last Hope | |
| 26 | 0x39 | The Ghosts of Grado | **New, mandatory** (Melkaen Coast slot) |
| 27 | 0x4D | A Knight's Pride | **New, mandatory**; early-rout workaround (LM-B8) |
| 28 | 0x14 | Darkling Woods | |
| 29 | 0x15, 0x16 | Sacred Stone (parts 1 and 2) | Ends the game (0x16 → ending) |

Ephraim-route chapter IDs not in the flow (0x1C–0x23 Scorched Sand … Sacred Stone) remain in the ROM "mostly unmodified" but unused (author, L-S01 #161). Valni 0x24–0x2B and Lagdou 0x2E–0x37 remain in the table, but the post-game recruit table is wiped (LM-19); no post-game content is known.
