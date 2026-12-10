# Sources — Fire Emblem: The Sacred Stones: Reforged

## References
- [R-S02] Reforged v1.0.4 patched ROM, owner-supplied patch on the US ROM. Checksums and private evidence locations: [source manifest](research/source-manifest.md). Used for RF-75's marked-enemy transfer and RF-76's chapter-end save, transition and Resume-menu logic.
- [R-S04] Community Skilldex + Unit Stats sheet. Capture/version limits: [source manifest](research/source-manifest.md). Its five-skill limit is superseded by RF-75's direct code trace.

## Conflicts & open questions
- Skill transfer and the five-skill question are resolved for 1.0.4: [RF-75](research/phase-notes/marked-skill-transfer.md). Enemy-phase kills count; full learned storage permits replacement. Riev's Ephraim-route opportunity is broken and excluded.
- Chapter-end Resume is resolved by [RF-76](research/phase-notes/chapter-end-resume.md): a completed slot save clears both Suspend copies, including on Lunatic. The earlier RF-B12 suspicion came from reversed writer/reader labels and is withdrawn.
