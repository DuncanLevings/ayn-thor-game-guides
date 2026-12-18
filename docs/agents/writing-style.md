# Writing style

The reader is playing **right now**, glancing down at a ~3.9" screen between actions. Every line must earn its place.

## The self-sufficiency rule (most important)

**A step must be executable without researching anything.** The owner should never have to look up what a step means, where something is, or how to do it. Linking to an earlier step, a handbook topic or a database entry is fine, because those are part of the guide. "Go find out how" is not.

Test every step against these questions. If any answer is "you'd have to look it up", the step isn't done:

1. **Where?** The exact location, map, menu path or NPC, including how to get there if it's not obvious.
2. **What exactly?** Item, unit and skill names; quantities; which options to pick.
3. **How?** The actual actions in order: setup, controls or menu inputs where they're non-obvious, the team or gear to use.
4. **How much / how long?** Numbers: levels, counts, costs, rates. The time estimate goes in the step's `est` attribute only; the app shows it, so never repeat it as a "budget" in the step text.
5. **Done when?** A concrete condition you can check in-game.
6. **What if it goes wrong?** For hard or risky steps, the likely failure and the fix.

### Too vague vs. self-sufficient

> ❌ **Grind levels in the Item World.** Get your team stronger before the next chapter.
> Done when: you feel ready.

> ✅ **Optional: Level the main team to 40 in the Item World**
> 1. Equip your main attacker's weapon, then talk to the **Item World** NPC (left of the Dimension Guide in the Pocket Netherworld) → **Enter** → pick that weapon.
> 2. On each floor, defeat only the enemies near the start and take the **Gatekeeper** exit panel. Don't clear full floors.
> 3. Every 10 floors, beat the **Item General** and leave via **Mr. Gency's Exit** to bank progress (see [Item World](hb:item-world#floors-and-exits)).
> 4. Rotate the deployed units so everyone shares EXP. Keep healers on [Heal](db:skills/heal) duty.
>
> Rate: about 2–3 levels per 10 floors at this point.
> Done when: all five main units are level 40+.

The demo pack (`games/demo/`) is a **feature test fixture with fictional, deliberately thin text**. It's not a style reference. Follow this file.

## Voice

- **Imperative, second person.** "Buy…", "Clear…", "Equip…". Not "You may want to consider…".
- **Concrete over vague.** Names, numbers, locations, menu paths. "Raise Item World floor to 30" not "go deeper".
- **Why in one line, at most.** If the reason for an order matters ("do this before X because Y is lost"), say it in one sentence. No essays.
- **Assume competence with genre basics**, explain game-specific mechanics only when a step needs them — and then link the database entry instead of re-explaining.
- **Plain English.** Define abbreviations once in `game.json` `glossary`.

## Step anatomy

```markdown
:::step{#id kind=... priority=...}
### <Verb-first title, ≤ 60 chars>
<Optional one-line why.>

1. <Action>
2. <Action>
   - <Sub-detail only if needed>
3. <Action>

Done when: <checkable condition>
:::
```

- **Title starts with a verb**: "Unlock the Cheat Shop", "Grind Item World to floor 100".
- **Numbered sub-actions** for anything with 2+ actions. Max ~8; split the step if longer.
- **One outcome per step.** If a step would get two checkboxes in your head, it's two steps.
- `Done when:` — required for grinds, encouraged for everything else.
- **Bold** in-game names of menus, NPCs, items on first mention in a step.

## Play order and areas

The player reads a step, switches to the game and plays until that step is done. So a phase is written **in the order things happen in play**, and a step ends where the next one begins.

- **Split by time, not by topic.** Don't write "Collect the loot", then "Get the skill", then "Beat the boss" when all three happen during the same map: a player who reads only the first can finish the map before reaching the others. Write stretches of play instead ("Turns 1–4: cross the river, steal the ring", "Turns 5–8: kill the boss and seize"), each with its own `at=`.
- Goals that happen at the same time are numbered moments **inside** one step, not separate steps.
- A goal with its own checklist item, `missable` deadline or skip consequence keeps its own step, placed where it happens in play.
- Group the steps of one map, town or dungeon under an `::area` with an `ends=` (`content-schema.md` → Areas). The app then lists everything still open before the area ends, so a missed step shows in the band's header. When the steps have no logical place in the game or a section of it (device setup, menu-only planning, a whole-game checklist), skip the area border; play order still applies.
- **The phase intro is 1–3 sentences**: the objective and, at most, the one thing that matters most. The player switches to the guide and lands on the current step, so an intro is read once at best. Map layout goes at the top of the prep step (`**The map:**` list); map-wide threats go in the prep step's threat list; anything tied to one stretch of play goes in that step's `:::threats` or plan. Don't repeat the zero-loss reset line in intros: 00-setup and the handbook cover it. The validator rejects intros over 3 sentences or 80 words, or with lists, tables or headings (HTML comments are ignored).
- Never let a step's last instruction end the area (seize, escape, leave town) while a later step in the same area still has work. Put the ending action in the area's last step.
- **Converting a published phase** to this style: reuse each existing step ID for the stretch of play where its main action happens (its `collects`/`achievement` and checklist meaning stay with it, and the step keeps that same meaning). A new stretch gets a new ID. An old step whose content is fully absorbed elsewhere is kept with `deprecated="merged into <id>"` (`content-schema.md` → Deprecating a step), never deleted or reused. Keep `missable=`, `risk=` and `ifSkipped=` on the step that now holds that action.

## Grinds

Every grind must answer, in this order:

1. **What you get** (`grants`) — in concrete terms.
2. **The loop** — exact setup (team, gear, map/location, settings) and the repeated actions.
3. **Rate** — approximate yield per run/minute if known ("≈ 2 levels per run at this stage").
4. **Done when** — a number.
5. **If skipped** (`ifSkipped`) — what gets harder and what to do instead.

Optional grinds title-prefix with `Optional:`.

## Handbook topics

The handbook teaches; steps instruct. A handbook topic explains a mechanic thoroughly enough that the player can make good decisions without the guide. It covers what it is, why it matters, how it works (with numbers), how to use it well, and common mistakes.

- **Assume the player has never played this game or this series (owner rule, 2026-12-10, every game).** This holds whatever intake records about prior experience, and for every version pack too: a hack's handbook teaches every system in full, and never relies on the player having played the base game or another version.
- **Version differences topic** (version packs and overhaul mods): it compares the version with the base game, but don't assume the player has played either: give enough context for each change to make sense on its own. Say what changed and what it means in play ("weapons never break, so there's no reason to save a Silver Lance for bosses"), not just the new number. Give old and new values side by side where both matter, and link to the topic that teaches the system in full.
- Explain attributes and stats by what they *do* in practice ("each point of X adds ~Y% damage to Z skills"), not just their names.
- Steps reference topics with `learn="hb:..."` or inline `[text](hb:...)`. They don't re-explain them.

## Boss & encounter steps

Boss steps use the **help ladder** (`content-schema.md` → Help ladder), so the owner can solve the fight themselves and only open more help when they want it. Write each layer so it stands alone and doesn't leak the next one:

- **Prep (the step body, always visible)**: what to have before you start: levels, team, gear, items, and which in-game save to make. Prep never mentions what the boss does. "Bring fire resistance" is fine; "because it breathes fire on turn 4" belongs in threats.
- **`:::threats`**: what can wipe you and roughly when: attacks, targeting rules, phase changes, gimmicks. Real-time bosses: the tells and what each one means. No solutions here, only the danger.
- **`:::plan`**: the solution: ordered actions per turn or phase, the correct response to each tell, safe damage windows, and the fallback (how to reset if it goes wrong). A `::video` goes here, *in addition to* the text, when precise movement or timing can't be captured in text.
- **Exact solutions are hidden, important notes never are (owner rule, 2026-12-17).** Any step, not only `kind=boss`, whose text spells out exactly how to clear its condition or challenge uses the ladder: a turn-by-turn or day-by-day solution, a move order, a puzzle answer, a scripted route through a map. The solution goes in `:::plan`, the enemy's dangers in `:::threats`. Everything the player must know before starting stays in the visible body: the win and loss conditions, limits and budgets (day limit, units you can afford to lose), required units, COs or items, missables and risks, when to save, and when to give up and retry (as plain checkpoints, without the moves that reach them). Steps that only describe a task (go here, buy this, check that) stay plain.
- **Permadeath games**: name which units are at risk and how to protect them (`risk=`), and when to make a manual in-game save to a separate slot.
- **Fallback = reset, not rewind.** When a fight can go wrong, say how to recover with the game's own tools only: "soft reset (L + R + Start + Select) and load the save from [step]" or "Restart Chapter". Link the handbook's reset section.

## Pokémon games: team suggestions

Owner rule (2026-12-13), every Pokémon guide and version pack. The player picks their own team; the guide never locks one in, so that every strong new catch can still matter.

- **No fixed team** before the endgame. Only the obvious is fixed: the starter.
- **A core by role, per stretch of play.** Before each gym, rival or major boss, a recommended `prep` step titled like "Check your team for Roark" lists the roles that stretch rewards (for example "your starter, a strong Water type, a strong Electric type") and fills the rest of the team with flexible roles ("anything with a Fighting or Grass move"). Its `Done when:` is checkable: "your party has two Pokémon with super-effective moves against Rock, within about 3 levels of the leader's strongest Pokémon".
- **Candidates, never one answer.** Each role names two to four species the player **can already have** at that point, with where they come from (a link to the catch step) and one line on why (type, ability, the level it evolves). Include the occasional surprising pick, not only the obvious one. A candidate only catchable later is left out until then. Gifts and legendaries not yet reached go in `:spoiler[]`.
- **Catch steps flag team candidates.** When a catch step lists a species worth using, add one line: what it becomes and which upcoming fights it helps ("Shinx: evolves at 15 and 30; a strong Electric attacker for the Water-type gym").
- **Boss plans by role.** `:::threats` names the boss's Pokémon, types and dangerous moves, so any team can adapt. `:::plan` is written by role ("lead with your Water type") with a note for the starter's line, never as a script for one exact party.
- **Walkthrough picks.** When a well-regarded walkthrough in the source library explicitly recommends a Pokémon or a team for a fight or a stretch of the game, mention it in the team check as one more candidate, in your own words, credited generically ("a popular walkthrough suggests…") and recorded in the phase notes. If it recommends a whole fixed team, ask the owner whether to follow it instead of adopting it.
- **Utility is not a team slot.** Field-move helpers (HM users) are suggested as a sixth slot or a box swap, never as a core member.
- **Endgame**: once most species are owned (post-game, the Battle Frontier), a full suggested core team is fine, still with alternatives per slot.

## Builds (replayable build-driven games)

Format and rules: `content-schema.md` → Characters, passes and builds. A build file is read in short glances between fights, like a step.

- **Shared or build?** Write it in the shared route if every character does it whatever their build (campaign, quests, faction unlocks, bosses). Write it in a build if only builds like this one want it, or want it at this point: a detour for a key item, extra farming, a reorder. Shared steps never mention skills, masteries or gear choices that only some builds use; build text never repeats a shared step's instructions, it links to the step.
- **Summary**: one or two lines on how the build plays and when it comes online ("Bleed melee in werewolf form; strong from the start, peaks with a crafted set"). `online` is the concrete point it becomes strong.
- **Brackets** are checklists, not prose. One list item per section, bold label first, about one line each:
  - **Skills:** what to put points into, in order, with targets ("Blade Spirit to 10, then Amarasta's Quick Cut to max").
  - **Devotion** (or talents, perks): which nodes, in order.
  - **Attributes:** where points go.
  - **Gear check:** what the character should be wearing by the end of the bracket, by slot or by stat.
  Use the game's exact names and link them to the databases. A respec is called out as its own item.
- **Brackets match the level bands the build guide uses**, about 5–15 levels each; the player ticks one off when they reach its top level.
- **Goal targets** read as a finished state: "Black Legion: Respected", "500 Aether Crystals", "[Bloodmane set](db:sets/bloodmane), upgraded". `unlocks` says what reaching it gives the build. Set `by` to the step or phase the build needs it before; leave it out when there is no deadline.
- **Gear tiers**: per slot, one tier per stage, each with where it comes from (`via`) and a `fallback` the player can get without luck. Never leave a slot whose only source is a rare drop without a fallback.
- **Detours** are ordinary steps and follow the step anatomy. A random-drop farm names the place and enemy, gives a time budget (`est`), and its `Done when` accepts the fallback: "Done when: the Scarab Shell drops, or after about 30 minutes, equip the fallback shield instead."
- **Suggested skips** give the reason in the build's terms ("No crafted gear before level 90").
- **Choice steps** explain what each option gives and what it locks out, in a few lines, without telling the player which to pick; the build's pick is shown on its button. Choice titles start with a verb: "Side with one of the witch gods".
- **Names**: a build is never named outside its own file or a `build:` condition (as with mods). Credit the build's author in `sources` only, never in the text.

## Spoilers

- Phase titles past the current phase show `spoilerTitle` — keep it neutral ("Chapter 6").
- **Phase titles read like plain English**, the way the game names things: "Chapters 3 to 5: Band of Mercenaries, In Occupation's Shadow, Beyond the Borders", "Prologue to Chapter 2", "Chapters 16 and 16x", "Final chapter, part 1". No abbreviations ("Ch", "HHM"), no dashes chaining numbers, no slashes between names. When a pack has several runs or modes, prefix the run with a middle dot: "Hector Hard · Chapter 24: Four-Fanged Offense". `spoilerTitle` is the same without the names.
- Wrap boss names, recruitable character names, plot reveals and late-game unlock names in `:spoiler[...]` **unless** the reader necessarily already knows them at that point.
- Mechanical info is not a spoiler. "This boss is weak to fire" is fine; *who* the boss is might not be.

## Things not to do

- No walls of prose. No "In this chapter we will…". No briefing in the phase intro (see Play order and areas).
- No tables wider than 2 columns in step bodies. Use lists or link a database.
- No "see the wiki". The guide must be self-sufficient; sources go in `sources.md`.
- No guessing dressed up as fact — use `verify=`.
- No emulator save states, load states or rewind, not even "if you use save states…". The owner plays with in-game saves only (`guide-authoring.md` → Save discipline).
- No copy-pasted or lightly reworded text from other guides (see `research-and-sourcing.md`).
