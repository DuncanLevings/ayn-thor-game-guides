# Relay requests

Sources the agent couldn't read. Each request is a ready-made prompt for ChatGPT; see docs/research/relay-request-template.md.

| ID | Topic | Prompt file | Unblocks | Status |
|---|---|---|---|---|
| R01 | Emulator reports on Steam Deck | `R01-emulator-reports.prompt.md` | `device-compat.md` emulator choice and settings; `00-setup` | partial (2026-12-17): Reddit and YouTube read and folded in; the Ryubing tracker URL was 404, gap accepted unless Ryubing becomes the main emulator |
| R02 | War Room per-map plans, opponents and layouts | `R02-war-room-plans.prompt.md` | `warroom.md` per-map plans; the 60 `wr-*` phases (moved after both Challenge campaigns, owner decision 2026-12-17) | answered, thin (2026-12-17): WWN per-map pages gone (URL 404, index lists only the overview and speed limits); GameFAQs URL rendered an unrelated game; one Reddit thread gives general advice (Max for most AW1 maps, Sami HQ snipes) and one map tip (Grit plus Battleships on Bounty River). No per-map plans, opponents or map availability. Folded into `warroom.md` section 9 |
