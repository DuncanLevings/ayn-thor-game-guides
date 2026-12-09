// npm run validate — checks every content pack and theme family. Exit code 1 on any error.
import path from 'node:path';
import { compilePack, findPacks, validateThemes, ROOT } from './lib/pack.ts';

let errorCount = 0;
let warnCount = 0;

const themes = validateThemes();
for (const e of themes.errors) console.error(`✖ ${e}`);
errorCount += themes.errors.length;

const ids = new Map<string, string>();
// Versions of one game (variant.of) must agree on group title and platform, with distinct labels.
const groups = new Map<string, { ofTitle: string; platform: string; labels: Set<string> }>();
for (const dir of findPacks()) {
  const pack = compilePack(dir);
  const name = path.relative(ROOT, dir).replaceAll('\\', '/');
  const prev = ids.get(pack.manifest.id);
  if (prev) pack.errors.push(`game id "${pack.manifest.id}" also used by ${prev}`);
  ids.set(pack.manifest.id, name);
  const v = pack.manifest.variant;
  if (v?.of) {
    const grp = groups.get(v.of);
    if (!grp) groups.set(v.of, { ofTitle: v.ofTitle, platform: pack.manifest.platform, labels: new Set([v.label]) });
    else {
      if (grp.ofTitle !== v.ofTitle) pack.errors.push(`variant.ofTitle "${v.ofTitle}" differs from "${grp.ofTitle}" used by another version of "${v.of}"`);
      if (grp.platform !== pack.manifest.platform) pack.errors.push(`variant.of "${v.of}" spans platforms ${grp.platform} and ${pack.manifest.platform}`);
      if (grp.labels.has(v.label)) pack.errors.push(`variant.label "${v.label}" already used by another version of "${v.of}"`);
      grp.labels.add(v.label);
    }
  }

  const status = pack.errors.length ? '✖' : '✔';
  console.log(`${status} ${name}  (${Object.keys(pack.manifest.steps).length} steps, ${pack.manifest.phases.length} phases, ${pack.manifest.handbook.length} handbook topics)`);
  for (const e of pack.errors) console.error(`   ✖ ${e}`);
  for (const w of pack.warnings) console.warn(`   ⚠ ${w}`);
  errorCount += pack.errors.length;
  warnCount += pack.warnings.length;
}

console.log(`\n${errorCount} error(s), ${warnCount} warning(s)`);
process.exit(errorCount ? 1 : 0);
