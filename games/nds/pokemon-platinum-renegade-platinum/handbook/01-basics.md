---
id: 01-basics
title: "Basics"
summary: "Controls on the Deck, the two screens, the core loop, saving, and how Renegade Platinum's difficulty works."
---

## Controls on the Steam Deck

The guide always names the **game's** buttons. RetroArch uses Nintendo button positions, so they sit on the Deck like this:

| Game button | Deck button |
|---|---|
| **A** | Right face button (labelled B) |
| **B** | Bottom face button (labelled A) |
| **X** | Top face button (labelled Y) |
| **Y** | Left face button (labelled X) |
| **L**, **R** | L1, R1 |
| **Start**, **Select** | The two small buttons beside the screen |

What they do in the game:

- **D-pad**: walk. Hold **B** while walking to run, once you have the Running Shoes.
- **A**: talk, read signs, pick up items, confirm.
- **B**: cancel, close menus.
- **X**: open the menu.
- **Y**: use the key item you've registered (Bag → a key item → **Register**), such as the Bicycle or a fishing rod.
- **Touch screen**: tap it with a finger. It's the lower DS screen, shown beside the upper one.

The Deck buttons outside the game, set up in [Setup](step:00-setup-controls):

- **L3** (click the left stick): RetroArch's menu.
- **R3** (click the right stick): reset the game.
- **L2**: closes the virtual DS lid and blanks the screens; press it again to open the lid.
- **R2**: taps the stylus where the pointer is, if the touchscreen ever fails.

## The two screens and the menus

The DS had two screens; the emulator shows them side by side. The **upper screen** shows the world, the battle and most text. The **lower screen** is a touch screen:

- Walking around, it shows the **Pokétch**, a watch with small apps ([The Pokétch](hb:14-poketch#getting-apps)).
- In battle, it shows big buttons: **FIGHT**, **BAG**, **POKéMON** and **RUN**. Tap one or select it with the D-pad and A.
- In the Bag, the Pokémon list and summaries, it shows extra controls you can tap.

The **menu** (X) holds:

- **Pokédex**: the species you've seen and caught.
- **Pokémon**: your party of up to six. Pick one for its **Summary** (stats, moves, nature), to give or take a held item, or to use a field move.
- **Bag**: items in pockets (Items, Medicine, Poké Balls, TMs & HMs, Berries, Mail, Battle Items, Key Items).
- **Your name**: the **Trainer Card**, with your ID number, money, badges and play time.
- **Save** and **Options**.

Some entries appear only once you have what they show (no Pokédex before you get it).

## The core loop

You travel across the Sinnoh region from town to town along **routes**.

- **Wild Pokémon** jump out in tall grass, caves and water. Beat them for experience, or weaken and catch them ([Catching](hb:11-catching#catch-rates-and-balls)).
- **Trainers** standing on routes challenge you when they see you. Each can be beaten once; they pay money.
- **Pokémon Centers** (red roof) heal your whole party for free: talk to the nurse at the counter. **Poké Marts** (blue roof) sell items.
- **Gyms**: eight Gym Leaders, each with a badge. Badges let you use field moves such as Surf outside battle. In this game, Pokémon you trade for or are given always obey, whatever your badges. After eight badges comes the **Pokémon League**.
- **Losing**: if every Pokémon in your party faints, you lose some money and wake up at the last Pokémon Center you used. Nothing else is lost; you just try again. The exception is a challenge or one-time battle: there the step says to reset to the save you made just before, so the attempt costs nothing.
- **The 100% goal** also covers all 493 Pokédex entries, the legendaries, the Battle Frontier, a Super Contest and the hack's own achievement set. [The playthrough plan](hb:03-playthrough-plan#the-shape-of-the-route) explains how the route fits it all in.

## Difficulty: Battle Style Set

Renegade Platinum has **no difficulty setting**: its difficulty is built in. Every trainer uses the smartest battle AI, Gym Leaders and other bosses bring six Pokémon with held items and strong moves, and the Elite Four and Champion pick one of four teams at random the first time ([How bosses fight](hb:05-boss-ai#what-changed-in-trainer-ai)). The one option that makes battles harder still is **Battle Style**:

- **Shift** (the default): when you knock out a trainer's Pokémon, the game tells you which Pokémon comes next and offers you a free switch before it arrives.
- **Set** (this guide): no warning and no free switch. You face the trainer's next Pokémon with whatever is out, and switching costs you a turn.

Double battles and the Battle Frontier always play as Set. The guide's level advice and boss plans assume Set. It adds no rules of its own: no level caps and no item bans in the main route. Some of the hack's optional achievements ask for a fight under a level cap, on Set, with no items; the boss steps say when, and [The playthrough plan](hb:03-playthrough-plan#level-caps-for-the-challenge-achievements) lists the caps.

## Saving, soft reset and the clock

- **Saving**: X → **Save**, almost anywhere outside battle. There is one save file. Save before every gym, before anything the guide marks as one-time, and before you stop playing.
- **Soft reset**: press **R3**, or hold **L + R + Start + Select**. The game restarts and **Continue** takes you back to your last save. Anything after that save is gone.
- **When to reset**: only in the optional steps that ask for it, to get a better nature on a one-time Pokémon such as your starter or a legendary, to hunt a shiny, or to retry a challenge or one-time battle that went wrong.
- **Quitting**: save in game, wait about 10 seconds, then **L3** → **Close Content** → **Quit RetroArch**. Never Steam's **Exit Game** while a game is loaded ([Setup](step:00-setup-reset-and-exit)).
- **The clock**: the game reads the Deck's date and time. The hour decides which wild Pokémon appear and some events:
  - Morning: 4:00 to 9:59
  - Day: 10:00 to 16:59
  - Evening: 17:00 to 19:59
  - Night: 20:00 to 3:59
- A few events and shops also depend on the time or weekday. **Never change the Deck's clock or time zone** to skip ahead: the guide treats it as an exploit, and the game punishes a moved clock by blocking time-based events for 24 hours.

## Key stats at a glance

Each Pokémon has a **level** (1 to 100), one or two **types**, up to four **moves**, an **ability** and six stats:

- **HP**: how much damage it can take before it faints.
- **Attack** and **Defense**: used by physical moves (Scratch, Tackle) and against them.
- **Sp. Atk** and **Sp. Def**: used by special moves (Ember, Bubble) and against them.
- **Speed**: the faster Pokémon usually moves first.

Two hidden things make two Pokémon of the same species and level differ:

- **Nature** (shown on the Summary): most of the 25 natures raise one stat by 10 percent and lower another by 10 percent; five change nothing. Natures that cut the stat a Pokémon attacks with are the ones to avoid. In this game the Summary marks the raised and lowered stat, so you can read a nature at a glance.
- **Individual values** and **effort values**: hidden bonuses per stat. Bosses in this game have high individual values, but yours only start to matter for the post-game, and the guide covers them there ([Stats, natures and IVs](hb:07-stats-natures-ivs#ivs-and-the-judge)).

Fighting earns **experience**: enough of it raises the level and every stat, and at certain levels a Pokémon learns moves or **evolves** into a stronger form.
