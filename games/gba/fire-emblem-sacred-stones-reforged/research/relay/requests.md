# Relay requests

Sources the agent couldn't read. Each request is a ready-made prompt for an assistant that can open the source (ChatGPT, or the owner's Codex with Discord access); see docs/research/relay-request-template.md.

| ID | Topic | Prompt file | Unblocks | Status |
|---|---|---|---|---|
| R01 | Reforged Discord: open questions (skills, Lunatic boss drops, Lunatic vs Hard, Valni/Lagdou, saves, bugs, missables, release status) | `relay/R01-discord-open-questions.prompt.md` | Skill holders (RF-11), Lunatic carriers, save behaviour (RF-15), missables, post-game scope | Sent to owner 2026-12-09 |

## Owner tasks (files ChatGPT can't open, e.g. a readme inside a download)

| # | File | Why | Status |
|---|---|---|---|
| T1 | Sacred Stones Reforged UPS patch (FEU thread Dropbox file `Sacred-Stones-Reforged-1.0.ups`, or a newer build from the Reforged Discord) plus any changelog/docs, saved to Downloads | Every ROM read (stats, maps, skills, Iron Mode) needs the patched ROM | Done 2026-12-09: `Sacred Stones Reforged (1.0.4).ups` in Downloads (source-manifest R-S02) |
| T2 | The Reforged guide document from the Reforged Discord (invite in the FEU thread first post; one user reported the link failing, #510). Download or export it to Downloads | Author's own reference for classes, promotions, recruits and secrets (R-S01 #433, #475); the Discord needs a login, so agents and relays can't read it | Partly done 2026-12-09: owner supplied the community loot/shops sheet (R-S03) and the NOTES tab of the "Skilldex + Unit Stats" sheet (R-S04). All six Skilldex tabs supplied later the same day (R-S04). **Done** unless the author's own guide document is a separate file |
