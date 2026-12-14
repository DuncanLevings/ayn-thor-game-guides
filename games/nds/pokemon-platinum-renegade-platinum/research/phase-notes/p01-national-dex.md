# Phase notes — p01-national-dex

Research pass 2026-12-14. ROM: lab script 1064 (the GetSetNationalDexEnabled set call sits right after the Pokédex is handed over, text 565 t13-14: "also includes the National Mode"), so the National Pokédex is on from s01. Vanilla's Oak upgrade scene (t35-37) is still in the script but not needed. Foreign Building (script 122, text 130): t24-30 describe the Type Master challenge, the sixteen Plates, then the diploma requirement and the Azure Flute (matches SE:551-575). Oak lives in ETERNA_CITY_SOUTH_HOUSE (script 90, text 103). Oak's Letter (t40) is gated on flag 0xA12, which only the Route 224 script (485) sets, so it comes after Dawn/Lucas on Route 224. That step moves to p02. The wings come from the Quests menu (t30-38, p12). Oak's Kanto-starter lines (t11-17) weren't traced; s01 already gives all three.

- Phase retitled "Type Masters and Oak". The planned `p01-national-dex-national-dex` step was dropped: it was never published, and the hack makes it unnecessary.
- The swarm and Trophy Garden steps from vanilla don't apply (delta SY-13 and SY-16).
