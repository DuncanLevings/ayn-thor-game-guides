// Minimal hash router built on a signal.
import { signal, computed } from '@preact/signals';

function readHash(): string {
  const h = location.hash.replace(/^#/, '');
  return h || '/';
}

export const routePath = signal(readHash());

/** Depth counter so "back" knows whether there is in-app history to go back to. */
let depth = 0;
try { depth = Number(sessionStorage.getItem('navDepth')) || 0; } catch { /* storage may be blocked */ }

/** Set by navigate(): a new page starts at the top. Back and forward keep the browser's own scroll handling. */
let freshPage = false;

window.addEventListener('hashchange', () => {
  // Scrolled before the re-render (which is a microtask away), so the old page never paints at the top first.
  // Views that open at an anchor or a step scroll there themselves once they've rendered.
  if (freshPage) window.scrollTo(0, 0);
  freshPage = false;
  routePath.value = readHash();
});

export function navigate(path: string, opts: { replace?: boolean } = {}) {
  const target = '#' + path;
  if (opts.replace) {
    history.replaceState(null, '', target);
    routePath.value = path;
  } else if (location.hash !== target) {
    depth++;
    freshPage = true;
    try { sessionStorage.setItem('navDepth', String(depth)); } catch { /* ignore */ }
    location.hash = path;
  }
}

export function goBack(fallback: string) {
  if (depth > 0) {
    depth--;
    try { sessionStorage.setItem('navDepth', String(depth)); } catch { /* ignore */ }
    history.back();
  } else {
    navigate(fallback, { replace: true });
  }
}

export interface Route {
  name: string;
  params: Record<string, string>;
  query: URLSearchParams;
  path: string;
}

const patterns: [string, RegExp][] = [
  ['library', /^\/$/],
  ['platform', /^\/platform\/([^/]+)$/],
  ['series', /^\/platform\/([^/]+)\/series\/([^/]+)$/],
  ['versions', /^\/platform\/([^/]+)\/v\/([^/]+)$/],
  ['settings', /^\/settings$/],
  ['help', /^\/help$/],
  ['game', /^\/g\/([^/]+)$/],
  ['route', /^\/g\/([^/]+)\/route$/],
  ['phase', /^\/g\/([^/]+)\/p\/([^/]+)(?:\/s\/([^/]+))?$/],
  ['step', /^\/g\/([^/]+)\/s\/([^/]+)$/],
  ['hbIndex', /^\/g\/([^/]+)\/hb$/],
  ['hbTopic', /^\/g\/([^/]+)\/hb\/([^/]+)(?:\/([^/]+))?$/],
  ['dbIndex', /^\/g\/([^/]+)\/db$/],
  ['dbList', /^\/g\/([^/]+)\/db\/([^/]+)$/],
  ['dbEntry', /^\/g\/([^/]+)\/db\/([^/]+)\/([^/]+)$/],
  ['search', /^\/g\/([^/]+)\/search$/],
  ['progress', /^\/g\/([^/]+)\/progress$/],
  ['notes', /^\/g\/([^/]+)\/notes$/],
  ['gameSettings', /^\/g\/([^/]+)\/settings$/],
  ['more', /^\/g\/([^/]+)\/more$/],
  ['characters', /^\/g\/([^/]+)\/characters$/],
  ['build', /^\/g\/([^/]+)\/build$/],
];

const paramNames: Record<string, string[]> = {
  platform: ['platform'], series: ['platform', 'series'], versions: ['platform', 'group'], game: ['game'], route: ['game'], phase: ['game', 'phase', 'step'], step: ['game', 'step'],
  hbIndex: ['game'], hbTopic: ['game', 'topic', 'anchor'], dbIndex: ['game'], dbList: ['game', 'db'],
  dbEntry: ['game', 'db', 'entry'], search: ['game'], progress: ['game'], notes: ['game'],
  gameSettings: ['game'], more: ['game'], characters: ['game'], build: ['game'],
};

export const route = computed<Route>(() => {
  const full = routePath.value;
  const [p, q = ''] = full.split('?');
  for (const [name, re] of patterns) {
    const m = re.exec(p);
    if (!m) continue;
    const params: Record<string, string> = {};
    (paramNames[name] ?? []).forEach((k, i) => { if (m[i + 1]) params[k] = decodeURIComponent(m[i + 1]); });
    return { name, params, query: new URLSearchParams(q), path: full };
  }
  return { name: 'notFound', params: {}, query: new URLSearchParams(q), path: full };
});
