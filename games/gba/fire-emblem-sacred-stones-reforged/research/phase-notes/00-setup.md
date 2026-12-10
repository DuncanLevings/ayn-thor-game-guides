# Phase research pass — 00-setup and handbook 01, 03, 04 (2026-12-10)

Budget: local evidence only (base pack phase notes and device-compat DC-01 to DC-14, this pack's device-compat RF-DC1 to RF-DC5, delta RF-04, RF-10, RF-14, RF-27, RF-46, RF-B7, RF-B8, RF-B12, ROM text dump). No web reads.

## Carried over unchanged (delta.md area table: emulator, lockdown, reset, clean exit = unchanged)

- Install, lockdown, Reset Content on R3, clean exit, app switching: base pack 00-setup and its phase notes (DC-01 to DC-14), adapted text.
- Soft reset combo: RF-10 (byte-identical routine).
- UPS soft-patching by base name: base DC-13/DC-14 (RetroArch builds the patch path from the content name; mGBA core loads content into memory). Reforged's patch output is 33,409,172 bytes (RF-04); mGBA accepts oversized ROMs. Not tested on the device: the step carries a fallback (pre-patched ROM, SHA-1 from source-manifest R-S02).

## Reforged-specific

- Step `00-setup-reforged-save-rules`: RF-76 corrects RF-27/RF-B12 (slot saves clear both Suspend copies, including on Lunatic), RF-DC3 (dungeon copy routine), RF-14 (dungeons open late on Lunatic).
- Handbook 01: Select shows every enemy's range (RF-01 credits "Map Danger Zone (Select)" plus ROM help text 0x612); Lunatic bonus levels per RF-46 and chapters.md bonuses (Ch 6 +3, Ch 7–15 +4, Ch 16 Beyond Escape +5); EXP ×0.85 (RF-26); Lunatic-only units (RF-17); skill carriers (RF-25); Iron Mode text 0x1122/0x1123 (RF-15).
- Options menu labels from ROM text 0x90–0x9F (Animation, Growth Display, Unit, Combat, Assist Anims, Autocursor, Text Speed, Game Speed, …): used by `e01-prologue-ch1-options`.
- Handbook 04 death-locks table from chapters.md talk lists (Ross→Garcia, Neimi→Colm, Natasha→Joshua, Ch 6 civilians→Master Seal (RF-52), Gerik→Marisa (E), Ewan→Marisa (P), L'Arachel→Dozla, Dozla→Groth, Neimi→Scylla, Cormag→Kinship (RF-42), Tana/Innes/Vanessa→Syrene).

## Device checks left for the owner (not `verify`; device.verified stays false)

- Patched ROM boots via soft-patching (RF-DC1) — fallback in the step.
- In-game save survives close and reopen; Suspend doesn't lag (RF-DC1, RF-DC4): checked in e01 after the first chapter save.
- RF-B12 withdrawn by RF-76; no title-menu uncertainty remains. The e01 device persistence and Suspend-latency checks remain, without a save-rule `verify` flag.
