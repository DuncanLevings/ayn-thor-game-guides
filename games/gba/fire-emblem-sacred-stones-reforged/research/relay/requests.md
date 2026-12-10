# Relay requests

Sources the agent couldn't read. Each request is a ready-made prompt for an assistant that can open the source (ChatGPT, or the owner's Codex with Discord access); see docs/research/relay-request-template.md.

| ID | Topic | Prompt file | Unblocks | Status |
|---|---|---|---|---|
| R01 | Reforged Discord: open questions (skills, Lunatic boss drops, Lunatic vs Hard, Valni/Lagdou, saves, bugs, missables, release status) | `relay/R01-discord-open-questions.prompt.md` | Skill holders (RF-11), Lunatic carriers, save behaviour (RF-15), missables, post-game scope | **Answered** 2026-12-09 (R-S05): partial access; no complete skill or Lunatic drop list exists |
| R02 | RetroAchievements: does a Sacred Stones Reforged set exist (full hub, both pages, plus site search) | `relay/R02-retroachievements-reforged.prompt.md` | Achievement coverage scope (rule 6); base pack R02 read only 50 hub rows | **Closed unsent** 2026-12-09: the owner checked the site directly, no Reforged set (delta RF-33) |

## Owner tasks (files ChatGPT can't open, e.g. a readme inside a download)

| # | File | Why | Status |
|---|---|---|---|
| T1 | Sacred Stones Reforged UPS patch (FEU thread Dropbox file `Sacred-Stones-Reforged-1.0.ups`, or a newer build from the Reforged Discord) plus any changelog/docs, saved to Downloads | Every ROM read (stats, maps, skills, Iron Mode) needs the patched ROM | Done 2026-12-09: `Sacred Stones Reforged (1.0.4).ups` in Downloads (source-manifest R-S02) |
| T2 | The Reforged guide document from the Reforged Discord (invite in the FEU thread first post; one user reported the link failing, #510). Download or export it to Downloads | Author's own reference for classes, promotions, recruits and secrets (R-S01 #433, #475); the Discord needs a login, so agents and relays can't read it | Partly done 2026-12-09: owner supplied the community loot/shops sheet (R-S03) and the NOTES tab of the "Skilldex + Unit Stats" sheet (R-S04). All six Skilldex tabs supplied later the same day (R-S04). **Done** unless the author's own guide document is a separate file |
| T3 | From the Reforged Discord: (a) the "Sacred Stones Reforged Skilldex + Unit Stats +Calc" Google Sheet (player spich, linked in #reforged-chat, May 2025), every tab downloaded as CSV (File → Download → .csv, one per tab: NOTES, FAQ, Unit Stats + Promo Gains, Unit Base Stats, Unit Growths, Promotion Bonus, Average Growths Calculator, Skilldex, Vanilla Stats+Comp, Vanilla Stat Growths+Comp, New Unit Supports + Affinities); (b) the `1.0.1 Reforged.txt` and `1.0.3 Reforged.txt` attachments in #changelogs. Save to Downloads | The sheet needs a Google sign-in, so agents can't read it; it's newer than the outdated R-S04 sheet and is the best skill-holder source while the ROM table is unfound. The changelog files are fuller than the forum post | **Closed** 2026-12-09: the owner couldn't download (download disabled), so the agent captured the sheet from its public HTML view (R-S06); it turned out older than R-S04. The changelog .txt files aren't needed: the forum first post has the 1.0.1–1.0.4 changelogs |
