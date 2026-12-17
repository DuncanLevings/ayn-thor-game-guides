---
id: s13-redux
title: "Veilstone · Maylene"
spoilerTitle: "Stage 13"
summary: "Collect Looker's Choice items and TM82 in Veilstone, catch the hidden-grass group and beat Maylene's level 40 Fighting team for the Cobble Badge."
est: 1h35m
recommendedLevel: "40"
---

Veilstone City sits at the east end of Route 215. Looker hands out Choice items on the Department Store roof, and Rowan stands in the south-west. Maylene's Gym is in the west of the city, with six Fighting Pokémon at level 40.

::area[Veilstone City]{ends="you enter the Gym"}

:::step{#s13-redux-supplies at="On arrival" kind=collect priority=recommended est=20m grants="Choice Scarf, Choice Band, Choice Specs, Leftovers, TM82 Draconic Slam, a Star Piece, Rowan's TM refills and one random level 37 Pokémon" ifSkipped="You fight Maylene without the Choice items or Leftovers, which makes the fight harder. Everything stays in the city." affects="s13-redux-battle" learn="hb:15-moves#choose-a-held-item"}
### Visit Looker, Rowan and Palmer in Veilstone
1. Your level cap is now **40**. Walk out of the gate into Veilstone City.
2. From the gate, walk east, then **north** up the open ground on the west side of the big warehouse. The item ball at the top is a **Star Piece**. Sell it.
3. Walk round to the plaza in front of the warehouse. A short lane runs **north** from the plaza, just west of the three Galactic building doors. The item ball at its top is **TM82 Draconic Slam**: a 100-power Dragon physical attack, 80% accurate, that lowers the target's Speed.
4. Enter the **Department Store**, the large building south of the plaza, and take the lift to the **rooftop**. Say **Yes** to **Looker**: he gives a **Choice Scarf**, **Choice Band**, **Choice Specs** and **Leftovers**. Ask again whenever you need more.
5. Heal at the **Pokémon Center** in the east of the city. Enter the **house just north of it**. Talk to **Palmer** and say **Yes** to battle one random level 37 Pokémon from the [Pool 9 list](hb:12-encounters#pool-9). Catch it.
6. Walk to the south-west of the city. **Rowan** stands outside, west of the south-west house. He offers fresh copies of **Flame Charge, U-turn, Ominous Wind, Silver Wind, AncientPower, Volt Switch and Rest**, as often as you ask.
7. The item ball on the rock ledge north of Rowan needs Rock Climb. Leave it.

Done when: Looker's four items and TM82 are in your Bag and you have caught Palmer's Pokémon.
:::

:::step{#s13-redux-catch-36 at="North of the south-west clown" kind=collect priority=recommended est=23m collects="dex-024-arbok,dex-128-tauros,dex-205-forretress,dex-335-zangoose,dex-367-hakamoo,dex-470-leafeon" grants="Six Pokédex entries, including Hakamo-o, Arbok and Leafeon" ifSkipped="The six entries stay open. This grass never goes away, so you can come back at any point." affects="s13-redux-team" learn="hb:04-catching#start-each-area"}
### Catch the Veilstone City group
1. A **clown** stands in the open south-west part of the city. He hints at hidden grass to the north.
2. Walk north from him into the **small walled pocket** below the south-west house. The two rows inside, seven tiles wide, are **hidden grass**. It looks like plain ground.
3. Turn off Repel and walk back and forth. Encounters in hidden grass are rare, so expect long gaps.
4. Catch all six, all level 37:

- **[Arbok](db:pokemon/slot-024)** · 15%
- **[Tauros](db:pokemon/slot-128)** · 20%
- **[Forretress](db:pokemon/slot-205)** · 15%
- **[Zangoose](db:pokemon/slot-335)** · 20%
- **[Hakamo-o](db:pokemon/slot-367)** · 15%
- **[Leafeon](db:pokemon/slot-470)** · 15%

**Team candidates:** Arbok (Poison/Dragon) has **Poison Fang** and learns **Draconic Slam** at 39. Tauros (Normal/Dragon) learns **Wild Charge** at 28.

Done when: all six show the caught icon.
:::

:::step{#s13-redux-team at="Before you enter the Gym" kind=prep priority=recommended est=10m grants="A team that covers all twelve Pokémon Maylene can bring" ifSkipped="Her Fighting types hit hard and several strike first, so an unprepared team loses quickly. Each loss sends you back to the Veilstone Pokémon Center." affects="s13-redux-battle" learn="hb:07-battles#identify-the-team"}
### Check your team for Maylene
Maylene brings six Pokémon at level 40 from a pool of twelve. Nine are part Fighting; the other three are Fire types. Cover each job below. Check what you already own first.

1. **A Ghost.** Ghost moves hit every Fighting type super effectively, and Gallade takes four times damage. A Ghost also takes half damage from Fighting and Normal moves. Watch out for Psychic and Dark moves: Gallade, Lucario, Mightyena and Heracross carry them.
   - [Noctowl](step:s11-redux-catch-33): Ghost/Flying with Ominous Wind, and Nightmare (110 power) at 35.
   - [Haunter](step:s11-redux-catch-31) with Ominous Wind at 31, or [Lampent](step:s11-redux-catch-31) with Shadow Ball at 37.
   - Teach **TM16 Shadow Punch**, **TM62 Ominous Wind** or **TM65 Shadow Claw** to a strong attacker.
2. **A Flying attacker** for Heracross (4× weak), Gallade, Machoke, Infernape, Poliwrath, Staraptor and Hakamo-o.
   - [Noctowl](step:s11-redux-catch-33) with Air Slash at 32: it covers job 1 as well.
   - [Togetic](step:s11-redux-catch-30) with Chilly Tempest (85 power) at 32, or [Pidgeotto](step:s09-redux-catch-29) with Drill Peck at 32.
   - [Corvisqire](step:s11-redux-catch-30) with Reckless Peck at 28.
   - **HM05 Heavy Storm** (115 power) on a special attacker that can learn it.
3. **A Psychic attacker** for the same Fighting types, except Gallade.
   - [Claydol](step:s11-redux-catch-33) with Psyray: its Ground moves cover job 4 as well.
   - [Kadabra](step:s08-redux-catch-26) or [Kirlia](step:s06-redux-catch-23) with Psyray.
4. **A Water, Ground or Rock attacker** for the Fire types. Coalossal is 4× weak to Water, Rapidash to Ground and Talonflame to Rock.
   - [Claydol](step:s11-redux-catch-33) or [Gliscor](step:s11-redux-catch-33) for Ground.
   - [Croconaw](step:s12-redux-catch-35) or [Lombre](step:s11-redux-catch-34) for Water.
   - [Rhydon](step:s11-redux-catch-30) or [Pupitar](step:s11-redux-catch-34) for Rock, but keep them away from her Fighting moves.
5. **An Electric attacker** for Talonflame, Staraptor and Poliwrath. [Electabuzz](step:s09-redux-catch-27) with ThunderPunch, or [Charjabug](step:s12-redux-catch-35).
6. Use Rare Candies to bring all six to **level 40** and check each Summary after any evolution.
7. Give out held items: a **Choice Scarf** on your fastest attacker so it moves before Staraptor and Talonflame, a **Lum Berry** on your lead and **Leftovers** on your Ghost.

Done when: six level 40 Pokémon cover at least the first three jobs and each holds an item.
:::

::area[Veilstone Gym]{ends="you leave the Gym with the badge"}

:::step{#s13-redux-move-1 at="Inside the Gym" kind=story priority=required est=30m learn="hb:02-hardcore#items-and-switching"}
### Push the punching bags to reach Maylene
The Gym is in the west of the city, north of Rowan. If **Crasher Wake** stands in the doorway, talk to him: a short scene plays and he steps aside.

Tyre stacks and four grey boulders (you can't move these yet) block the way. Walk into a **punching bag** and it swings along its track until the track ends, knocking over any tyre stack in its way. Twelve pushes open the route; "push north" means stand south of the bag and walk into it. If a push goes wrong, leave the Gym and come back in: the bags and tyres reset.

1. Talk to the **clown** just inside the door: level 40. Walk 3 steps north, 2 east and 1 north. **Push the bag east.** It knocks over the tyre stack closing the east lane.
2. Walk to the east wall and **north** up the east lane. **[Black Belt Colby](db:teams/team-309)** challenges you: Combusken (37), Hitmonchan (38), Charmeleon (37) and Ledian (38); Charmeleon's **Combustion** hits for 100. At the top of the lane go west along the corridor to the middle of the room. **[Black Belt Darren](db:teams/team-310)** (Hariyama and Flareon, 38; Hariyama's **Mach Punch** strikes first) stands just south of it and **[Black Belt Rafael](db:teams/team-311)** (Hakamo-o and Monferno, 37; Monferno opens with **Fake Out**) a little north. Both challenge you here.
3. Go 2 steps north, then west across the middle to the west side and north up it to the top-left corner. **[Black Belt Jeffery](db:teams/team-312)** stands beside the corner: Heracross, Magcargo (38) and Gallade (39); Magcargo's **Drought** brings sun. From the corner go 2 east and 1 south. **Push the bag south.** Walk 4 south down its track, 1 west and 1 south, and **push it east**: it topples a tyre stack.
4. Walk 6 south, 2 east, 1 south and 4 east. **Push the bag north.** Go round its west side (3 north, 1 west, 2 north, 2 east, 1 south) and **push it west**. Then 1 north and 6 west, and **push it south**: it topples the tyre stack on the west side.
5. Walk 3 south, 1 west, 2 south, 1 east (where that tyre stood), 2 south and 1 east. **Push the bag north.** Follow it up: 10 north, 1 west and 1 north, and **push it east**: another tyre stack falls.
6. Walk 4 south, east across the middle (8 east, 1 south, 2 east, 1 south, 7 east) to the bottom of the east-centre lane. **Push the bag north**: it topples a tyre stack.
7. Walk 5 north, 1 west, 2 north, 2 east, 2 north, 3 west, 1 south and 1 west. **Push the bag west**, then follow it 3 west and **push it west** again. Each push knocks over a tyre stack.
8. Walk 1 north, 7 east, 2 south, 2 west, 3 south, 8 west, 1 south and 3 west, then 7 north up the column the tyres used to block, 1 west and 1 north. **Push the bag east** along the top lane: it knocks over the last tyre stack, in front of Maylene's doorway. Go back down 1 and round to the east (1 east, 7 south, 2 east, 1 north, 9 east, 3 north, 2 east, 2 north, 2 west, 2 north), then 7 west along the top lane and 2 north to Maylene.

Use POKé VIAL after each fight.

Done when: you are standing in front of Maylene.
:::

::::step{#s13-redux-battle at="At the top of the Gym" kind=boss priority=required est=20m learn="hb:07-battles#pick-a-switch"}
### Defeat Maylene for the Cobble Badge
**Prep:** use POKé VIAL, then talk to Maylene. The fight starts straight away, with no question. The Bag is closed for the whole fight. If you lose, you wake up in the Veilstone Pokémon Center and walk back.

:::threats
- **Her first two Pokémon tell you the team.** **Hakamo-o** leads two teams: [one](db:teams/team-317) with Rapidash second, then Staraptor, Mightyena, Heracross and Lucario, and [another](db:teams/team-672) with Staraptor second, then Mightyena, Rapidash, Gallade and Infernape. **Coalossal** leads two teams: [one](db:teams/team-633) with Machoke second, then Infernape, Gallade, Poliwrath and Talonflame, and [another](db:teams/team-673) with Poliwrath second, then Heracross, Machoke, Talonflame and Lucario.
- **Hakamo-o** (Dragon/Fighting): **Draconic Slam** (100 power) lowers your Speed, plus **Drain Punch** or **Power-Up Punch**, and **Iron Head** or **Shadow Punch**.
- **Coalossal** (Rock/Fire): **Stealth Rock** first, then **Eruption** or **Lava Plume** and **Scorching Sands**, which can burn. **Solid Rock** softens super-effective hits.
- **Staraptor** (Fighting/Flying): **ExtremeSpeed** strikes first, and **Close Combat** and **Brave Bird** (110 power each) are boosted by **Reckless**.
- **Talonflame** (Fire/Flying): **Flare Blitz**, **Brave Bird**, **Wild Charge** and **Drill Run**, all boosted by Reckless.
- **Machoke** and **Heracross**: **No Guard** means none of their moves miss. Machoke has **Stone Edge** (110 power) and **Knock Off**; Heracross has **Night Slash**, **Drill Run** and **Drain Punch**.
- **Lucario** (Fighting/Steel): **Adaptability** with **Aura Sphere**, which never misses, plus **Dark Pulse** and **Psychic** or **Chakra Push**.
- **Infernape** (Fire/Fighting): **Fake Out** on its first turn, then **Close Combat**, **Fire Punch** and **Shadow Punch**.
- **Gallade** (Psychic/Fighting): **Mach Punch** strikes first, plus **Psycho Cut** and **Shadow Punch**. One set raises its stats with **Bulk Up**.
- **Poliwrath** (Water/Fighting): **Bulk Up**, then **Drain Punch** and **Waterfall**.
- **Rapidash** (Fire/Electric) and **Mightyena** (Dark/Fire): **Lightning Rush** doubles her side's Speed for three turns, and one Rapidash has **Volt Tackle** (125 power). Mightyena's **Adaptability** powers up **Crunch**.
:::

:::plan
1. Name the team from her first two Pokémon.
2. Against **Hakamo-o**, hit it with Flying, Psychic or Ghost.
3. Against **Coalossal**, hit it with Water straight away. It usually sets Stealth Rock first.
4. Bring your Ghost in on predicted Fighting moves, then hit back with a Ghost move. Switch it out when Gallade, Lucario, Mightyena or Heracross could use a Psychic or Dark move.
5. Use **Flying** on Heracross. Use **Ghost** on Gallade.
6. Use **Ground** on Rapidash, **Rock** or **Electric** on Talonflame and **Water** or **Ground** on Infernape and Mightyena.
7. Staraptor's ExtremeSpeed and Gallade's Mach Punch move before you. Finish them before they get free hits on a weakened Pokémon.
8. If you lose, note which Pokémon beat you, add the matching job from [the team check](step:s13-redux-team) and try again.
:::

Done when: the Cobble Badge is in your Trainer Case. The level cap rises to 42.
::::

:::step{#s13-redux-reward at="After the fight" kind=collect priority=required est=3m learn="hb:15-moves#teach-a-machine"}
### Take TM60 and leave the Gym
1. Maylene gives you **TM60 Drain Punch** with the badge: a 60-power Fighting physical attack that heals you by half the damage dealt.
2. The Cobble Badge lets you use the HM move **Fly** outside battle. You find that HM in Veilstone in the next stage.
3. Walk back out of the Gym.

Done when: TM60 is in your Bag.
:::
