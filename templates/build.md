---
# Copy to games/<platform>/<slug>/builds/<build-id>.md and add <build-id> to game.json characters.builds.
# Format: docs/agents/content-schema.md → Characters, passes and builds. Style: docs/agents/writing-style.md → Builds.
# Every ID below (goals, brackets, steps) starts with "<build-id>-" and is permanent once published.
id: REPLACE-build-id
title: "REPLACE Build Name"
summary: "REPLACE one or two lines: how it plays and when it comes online."
masteries: []                       # entries in the pack's masteries or classes database
sources:
  - { title: "REPLACE guide title", url: "https://REPLACE", patch: "REPLACE" }
online: "REPLACE the concrete point the build becomes strong"
order: []                           # phase IDs to move, in order; leave empty for the default order
picks: {}                           # { choice: option } or { choice: { pass: option } }
skip: []                            # - { step: <shared step ID>, why: "reason in the build's terms" }
stages:
  - { id: levelling, title: "Levelling", from: "level 1" }
goals: []
#  - id: REPLACE-build-id-goal-slug
#    kind: rep                       # rep | item | currency | other
#    target: "Faction: Respected"
#    by: "<step or phase ID>"        # optional deadline
#    unlocks: "what it gives the build"
gear: []
#  - slot: Weapon
#    tiers:
#      - { stage: levelling, item: "db:items/…", via: "step:…", fallback: "something obtainable without luck" }
---

::::bracket{#REPLACE-build-id-l-01-10 stage=levelling levels="1–10"}
- **Skills:** …
- **Attributes:** …
- **Gear check:** …
::::
