// Platform labels and library icons. Folder slugs come from AGENTS.md; an unknown slug falls back to its upper-case name.
type PlatformIcon = 'monitor' | 'handheld' | 'gamepad' | 'phone' | 'play';

const PLATFORMS: Record<string, { label: string; icon: PlatformIcon }> = {
  pc: { label: 'PC', icon: 'monitor' },
  switch: { label: 'Switch', icon: 'handheld' },
  '3ds': { label: '3DS', icon: 'handheld' },
  nds: { label: 'DS', icon: 'handheld' },
  gba: { label: 'Game Boy Advance', icon: 'handheld' },
  gbc: { label: 'Game Boy Color', icon: 'handheld' },
  psp: { label: 'PSP', icon: 'handheld' },
  vita: { label: 'PS Vita', icon: 'handheld' },
  ps1: { label: 'PlayStation', icon: 'gamepad' },
  ps2: { label: 'PlayStation 2', icon: 'gamepad' },
  gc: { label: 'GameCube', icon: 'gamepad' },
  wii: { label: 'Wii', icon: 'gamepad' },
  wiiu: { label: 'Wii U', icon: 'gamepad' },
  n64: { label: 'Nintendo 64', icon: 'gamepad' },
  snes: { label: 'SNES', icon: 'gamepad' },
  dreamcast: { label: 'Dreamcast', icon: 'gamepad' },
  saturn: { label: 'Saturn', icon: 'gamepad' },
  android: { label: 'Android', icon: 'phone' },
  demo: { label: 'Demo', icon: 'play' },
};

export function platformInfo(slug: string): { label: string; icon: PlatformIcon } {
  return PLATFORMS[slug] ?? { label: slug.toUpperCase(), icon: 'gamepad' };
}
