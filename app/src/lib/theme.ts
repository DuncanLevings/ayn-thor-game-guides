// Applies a theme family (+ optional accent override) as CSS custom properties.
// Only the tokens listed in docs/agents/ui-guidelines.md → Themes are themable.
import type { ThemeFamily, ThemeRef } from '../content-types';

const families = import.meta.glob<ThemeFamily>('../themes/families/*.json', { eager: true, import: 'default' });

export function getFamily(id: string): ThemeFamily {
  return families[`../themes/families/${id}.json`] ?? families['../themes/families/default.json'];
}

export function applyTheme(ref?: ThemeRef) {
  const t = getFamily(ref?.family ?? 'default');
  const s = document.documentElement.style;
  s.setProperty('--accent', ref?.accent ?? t.accent);
  s.setProperty('--accent-alt', t.accentAlt);
  s.setProperty('--surface', t.surface);
  s.setProperty('--surface-alt', t.surfaceAlt);
  s.setProperty('--heading-font', t.headingFont ?? 'inherit');
  s.setProperty('--radius', t.radius === 'sharp' ? '4px' : '12px');
}

export function tileStyle(ref?: ThemeRef): string {
  return getFamily(ref?.family ?? 'default').libraryTile ?? 'var(--surface-alt)';
}

export function ornament(ref?: ThemeRef): string | undefined {
  return getFamily(ref?.family ?? 'default').ornament;
}
