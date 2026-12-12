# Phase notes: 00-setup

Research pass 2026-12-11. The base is the Blaze and Thunder `00-setup` (device steps from vanilla DC-01 to DC-15) plus `device-compat.md` LT-DC1 to DC6.

- **ROM check:** clean US SHA-1 `C735FDBB…` (vanilla DC). The Lightning patch's source CRC32 `2a524221` is the same ROM (P01).
- **Patch:**
  - P01 archive. Use the `[LEM-HMB]` patch (intake).
  - Output SHA-1 `709B8F1E…`, CRC32 `c5d69bf1`, 22,278,900 bytes (LT-DC1, checked by applying it).
  - The plain patch gives `54519749` (wrong-file hint).
  - Download place: the FEU thread (P02). The build is the 2026-04-27 archive (source-manifest P01).
  - A newer build would change the checksum, so the step says what that means instead of flagging a verify.
- **ROM name:** chosen as `Fire Emblem 7 Lightning.gba`. The save is named after the ROM (vanilla DC).
- **Save:**
  - Empty save, not an unlock save: a fresh file opens every mode (LT-DC4).
  - Vanilla and other-hack saves are incompatible (LT-DC3).
  - Owner on-device check still open in device-compat (boot and title-menu test). The step's Done-when is that check.
- **Lockdown, R3, reset and exit, app switching:** unchanged from BT/vanilla (LT-DC2, DC6). The R3 step names the hack's Select (danger zone) and Hold-L uses (LT-DC5).
- **Save files:** file 1 = Lyn → Eliwood, file 2 = Lyn → Hector, file 3 spare (skeleton-coverage).
