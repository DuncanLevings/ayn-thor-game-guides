# Guide authoring workflow

How to create (or extend) a game guide. Follow the stages in order. **Stages 1 and 3 end with an owner checkpoint: stop and wait for approval.**

## Owner defaults (assume unless intake says otherwise)

- **Goal: full 100%.** Every grind, collectible, boss, achievement and the strongest possible state. Every *optional* grind stays skippable, and skipping adapts later steps.
- **Max difficulty.** The hardest available setting, so grinds and optional unlocks actually matter. All recommended levels, targets and strategies are calibrated for it.
- **Progressive spoiler reveal.**
- **Permadeath games: zero-loss.** Every death means reset or rewind, because a dead unit usually locks out recruits, supports or endings.

## Stage 0 — Scaffold

1. Copy `templates/game-pack/` to `games/<platform>/<slug>/`.
2. Fill the obvious `game.json` fields (`id`, `title`, `series`, `platform`, `edition`, `theme.family`). Set `status: "draft"`.
3. If no theme family exists for the series, add one to the app (see `ui-guidelines.md` → Themes). Same series = same family.

## Stage 1 — Intake interview ⛔ checkpoint

Ask the owner (batch the questions, offer defaults) and record answers in `intake.md`:

- **Exact version/edition**, DLC owned, patches, region/language.
- **Mods**: does the game have a mod scene? List the notable mods with a one-line summary each and their known Thor compatibility, then ask which the owner plans to use. The guide supports *those* (the owner toggles them in the app); don't research every mod in existence.
- **How it runs on the Thor**: don't ask the owner to know this. Research it in Stage 2 and present the findings. Ask only whether they've already tested it.
- **Difficulty**: confirm max. If the game has no difficulty menu, propose what "max" means (in-game levers, self-imposed rules) based on research.
- **Permadeath** (if the game has it): confirm the zero-loss policy.
- **Skip tolerance**: grind types the owner already knows they dislike.
- **Exploit policy**: fastest methods including exploits, or legitimate only?
- **Prior experience** with this game or series (sets handbook depth).
- **Starting point**: new game, or already partway (where)?

Don't proceed until the answers are in `intake.md`.

## Stage 2 — Research & system map

Follow `research-and-sourcing.md`: start from `docs/research/source-registry.md`, and add any new useful sites to it when done. Produce, in `research/` (not shipped):

- `thor-compat.md`: how the game (and each chosen mod) runs on the Ayn Thor, or failing that on same-chip handhelds. Covers the runtime/emulator, recommended settings, known issues and the source of each claim. This feeds `game.json` `thor` and the `00-setup` phase. Leave `verified: false` until the owner confirms on device.
- `systems.md`: every system that matters for 100% and for playing well: how it unlocks and when it becomes efficient. This becomes the **handbook outline**.
- `difficulty.md`: what max difficulty means here and how it shifts the route (higher level targets, mandatory prep, harder bosses).
- `missables.md`: everything permanently missable and its deadline. For permadeath games, also every character whose death locks content.
- `endgame.md`: what "strongest possible state" concretely means (stat caps, gear targets, key unlocks) and the known efficient routes to it.
- `mods.md`: for each chosen mod, what it adds, removes or changes relative to vanilla, mapped to the systems and phases it affects.
- Fill `coverage.json` with the **full** achievement list for the platform and the collectible lists. Steps can be empty for now.

## Stage 3 — Route skeleton ⛔ checkpoint

Write `phases` and `handbook` in `game.json`, plus a stub for each:
- **Phase stubs**: frontmatter, a 2–4 line summary, and a bullet list of planned step titles with `kind`/`priority`.
- **Handbook stubs**: frontmatter and the planned `##` sections.

Present to the owner:
- The handbook topic list
- The phase list with time estimates
- Where the big grinds sit and which are optional
- Where missables (and, for permadeath games, high-risk maps) are handled
- How the chosen mods change the route
- Thor compatibility findings and the planned `00-setup`
- Any coverage items you intend to exclude, and why

Get explicit approval. Adjust and re-present if asked.

### Routing principles

- **Order by efficiency, not by the game's menu order.** Unlock power multipliers before grinding anything they'd speed up.
- **Never let a missable pass silently.** Handle each missable in the phase before its deadline, with `missable=` set.
- **Front-load setup that compounds** (permanent bonuses, unlocks that affect every later grind).
- **Interleave.** Don't stack 6 hours of grind in one phase. Break it into commute-sized phases.
- **Post-game is phases too**, ordered by power curve and ending with the hardest content and the final "strongest state" targets.
- **Every optional grind is skippable** without breaking the route; later steps carry `::skipnote` advice.
- **Teach before you test.** A mechanic gets its handbook topic (`firstSeen`) and a `learn=` chip on the first step that needs it.

## Stage 4 — Write the handbook, then the phases

1. Write the handbook topics that early phases need first (`01-basics` at least), then the rest alongside the phases that introduce them.
2. Write phases in order, **one or a few per session**. Update `writtenThrough` and set `status: "in-progress"`.
3. Follow `writing-style.md` and `content-schema.md` exactly.
4. Fill the `coverage.json` step mappings as you go.
5. Add database entries only when something links to them.
6. Add a `::video` only for real-time or precision content where text can't carry the strategy alone. Add images only where the media rules allow.
7. Run `npm run validate` after each phase. Fix all errors.

## Stage 5 — Review pass

Before setting `status: "complete"`:

- [ ] Every coverage item is mapped, or excluded with a reason, for vanilla **and** each supported mod setup
- [ ] Every `grind` has `est`, `grants` and `Done when:`
- [ ] Every skippable step that affects others has `ifSkipped` and `affects`
- [ ] Every missable has `missable=` and sits before its deadline
- [ ] Permadeath games: every phase has `deathRisk`; recruit dependencies on survival are linked
- [ ] Every mechanic referenced in a step has a handbook topic or a database entry
- [ ] `verify` flags are listed in a summary for the owner
- [ ] Media is within budget; every video has a text strategy alongside it
- [ ] No spoiler text outside `:spoiler[]` in unreached content
- [ ] Previewed at every Thor preset in the app's preview mode; nothing scrolls horizontally

## Extending or correcting a guide later

- Owner feedback from play ("step X was wrong") → fix the text, remove `verify` if now confirmed, keep the ID.
- Owner confirms Thor performance → update `thor.compat` and `thor.verified`, then adjust `00-setup`.
- New DLC/patch/mod → append phases or add steps with new IDs. Never renumber existing IDs.
