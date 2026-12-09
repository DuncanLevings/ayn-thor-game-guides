---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game running on the Odin 3 Portal with save states locked out and a one-button reset."
est: 30m
deathRisk: low
---

RetroArch with the mGBA core, every save-state and rewind shortcut removed, the reset on R3, and a clean way to quit. Do this once before the first file.

<!-- Stage 3 stub: planned steps (title — planned id · kind / priority · coverage · notes). Steps are written in Stage 4. -->

- Check the ROM is the unpatched US release — `00-setup-rom-check` · prep / required · checksum from versions.md (DC-01)
- Patch the US ROM (mod setup only) — `00-setup-patch-rom` · prep / required · when=mod:sacred-stones-plus; soft-patch or one-time patch (DC-13)
- Install RetroArch and the mGBA core — `00-setup-install` · prep / required · DC-01, controller profile check DC-02
- Lock out save states and rewind — `00-setup-save-lockdown` · prep / required · DC-06 to DC-08; menu combo stays None (DC-03)
- Bind Reset Content to R3 — `00-setup-reset-button` · prep / required · DC-05; optional Hotkey Enable guard
- Learn the reset and the clean exit — `00-setup-reset-and-exit` · prep / required · soft reset A+B+Start+Select (DC-04), Close Content (DC-11)
- Set battery to Unrestricted and test app switching — `00-setup-app-switching` · prep / recommended · DC-12
- Set the game options — `00-setup-settings` · prep / recommended · text speed, animations; defaults per setup checked in phase research (MOD-02)
- Tick the Sound Room as unlocked — `00-setup-sound-room-unlocked` · collect / optional · covers: sound-room-unlocked · when=mod:sacred-stones-plus (MOD-02)
