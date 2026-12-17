# Data audit — Pokémon Platinum (US Rev 1)

2026-12-17. `source-notes/tools/audit.cjs` against the decoded ROM (data.md). Re-run after edits: `node gen.cjs && node link.cjs && node audit.cjs -v`.

## Counts

| Check | Checked | Match |
|---|---|---|
| Boss steps with a linked team card | 50 | — |
| Threat-list Pokémon present in the linked team | 235 | 235 |
| Threat-list levels | 223 | 223 |
| Threat-list moves | 699 | 698 (the miss is Abomasnow "summons Hail": its ability Snow Warning, correct) |
| Threat-list words that are neither move nor item | 5 | shorthand only ("Fire, Ice and Thunder Punch", "the three elemental Fangs") |
| "learns X at N" claims vs learnsets | 5 | 5 |
| "becomes / evolves into X at N" claims vs evolutions | 43 | 43 |
| Collected species with a wild slot, a pre-evolution or a stated method | 376 | 376 (Chimchar is the starter gift) |
| Team-check candidates catchable by that step | 242 | 229; the rest are opponents named in the description, plus the items below |
| "N trainers … levels X to Y" lines | 4 | 4 (Route 204 north counts the Twins as two people) |

## Linking pass

- 50 boss steps got one line linking their team card (rivals: the Piplup variant, since the route picks Chimchar). Not linked: Frontier Brain steps, Giratina, the League re-run step (no trainer data).
- 380 species links added in 200 collect steps, on the first mention of each collected species.
- Handbook: 10-moves, 08-catching, 09-evolution and 23-rematches each got one line pointing to the matching database.
- Checked by eye: s02 (rival, Roark, catches), s03 (tag battle, Mars), d12 (Battleground leaders), dx08 (stone evolutions), l01 (rematch run), s35 (League).

## Fixes made (data contradicts the text)

Team-check candidate lists named Pokémon this run can't obtain (coverage excludes them and no wild table holds them or a pre-evolution):

- s25-snowpoint-team-check, s28-mt-coronet-spear-pillar-team-check: removed **Honchkrow** (Murkrow has no Platinum wild slot).
- p08-stark-mountain-team-check: removed **Honchkrow** and **Spiritomb** (needs 32 Underground players).
- d12-battleground-1-team-check: removed **Honchkrow** and **Spiritomb**; removed **Empoleon** and **Torterra** (unchosen starter lines).
- l01-league-loop-1-run-a: removed **Spiritomb** from the Lucian candidates.

Each list keeps at least two candidates; nothing else in those steps changed.

## For the owner

- **d12-battleground-1-team-check** lists **Cresselia**, but the route catches Cresselia in p10, after d12. Either move the candidate or accept it as a later swap-in. Route order, so not changed.
- **s12-veilstone-team-check / s25-snowpoint-team-check** suggest **Lucario**, whose first collect step is the post-game happiness evolution (dx09). A Riolu hatched from the Iron Island Egg (s20) can reach Lucario by Snowpoint only with high friendship; the s12 mention is Maylene's own Lucario. No change.

No `verify` flag could be settled by game data: the open items in to-confirm.md are about emulator wireless, focus behaviour and an achievement's definition.
