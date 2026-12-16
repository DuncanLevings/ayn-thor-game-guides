// Library platform names keyed by content pack folder slug.
const PLATFORM_LABELS = {
  pc: 'PC',
  switch: 'Switch',
  'switch-2': 'Switch 2',
  '3ds': '3DS',
  nds: 'DS',
  gba: 'Game Boy Advance',
  gbc: 'Game Boy Color',
  psp: 'PSP',
  vita: 'PS Vita',
  ps1: 'PlayStation',
  ps2: 'PlayStation 2',
  ps3: 'PlayStation 3',
  ps4: 'PlayStation 4',
  xbox: 'Xbox',
  'xbox-360': 'Xbox 360',
  gc: 'GameCube',
  wii: 'Wii',
  wiiu: 'Wii U',
  n64: 'Nintendo 64',
  snes: 'SNES',
  dreamcast: 'Dreamcast',
  saturn: 'Saturn',
  android: 'Android',
  demo: 'Demo',
};

export type Platform = keyof typeof PLATFORM_LABELS;

export function isPlatform(slug: string): slug is Platform {
  return Object.hasOwn(PLATFORM_LABELS, slug);
}

export function platformLabel(slug: string): string {
  return isPlatform(slug) ? PLATFORM_LABELS[slug] : slug.toUpperCase();
}
