// Make the portable Deck kit: launcher, KWin toggle and instructions, independent of the Pages build.
// The Decky switcher lives in its own repo: github.com/DuncanLevings/decky-game-guides-switcher.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { zipSync } from 'fflate';

const root = fileURLToPath(new URL('./', import.meta.url));
const read = name => readFileSync(root + name);
const kwin = zipSync({
  'metadata.json': read('kwin/metadata.json'),
  'contents/code/main.js': read('kwin/contents/code/main.js'),
});
mkdirSync(root + 'dist', { recursive: true });
writeFileSync(root + 'dist/GameGuides.kwinscript', kwin);
writeFileSync(root + 'dist/GameGuides-Deck.zip', zipSync({
  'GameGuides.kwinscript': kwin,
  'game-guides.sh': [read('game-guides.sh'), { os: 3, attrs: 0o100755 << 16 }],
  'README.md': read('README.md'),
}));
