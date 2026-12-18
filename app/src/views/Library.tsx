// Library: platforms group distinct games in a series, and games group their versions.
import type { ComponentChildren } from 'preact';
import type { LibraryEntry, ThemeRef } from '../content-types';
import { TopBar, Loading, ErrorView } from '../components/Chrome';
import { Icon } from '../components/Icon';
import { PlatformArt } from '../components/PlatformArt';
import { ProgressBar } from '../components/ProgressBar';
import { loadLibrary, loadManifest, gameStats, useAsync } from '../lib/content';
import { progress, settings, getProgress } from '../lib/store';
import { navigate } from '../lib/router';
import { getFamily, tileStyle } from '../lib/theme';
import { platformLabel } from '../lib/platforms';
import { routeFor } from '../lib/route';

/** The guide's writing status (not the player's progress), so it's labelled as such. Complete guides show nothing. */
const GUIDE_STATUS: Record<LibraryEntry['status'], string> = { draft: 'Guide draft', 'in-progress': 'Guide in progress', complete: '' };

/** The demo gets its own platform tile, shown last. */
const platformOf = (g: LibraryEntry) => (g.demo ? 'demo' : g.platform);

/** One library tile: a single guide, or every version of one game. */
type Tile = { key: string; games: LibraryEntry[] };

function toTiles(games: LibraryEntry[]): Tile[] {
  const tiles = new Map<string, Tile>();
  for (const g of games) {
    const key = g.variant ? `v:${g.variant.of}` : g.id;
    const t = tiles.get(key);
    if (t) t.games.push(g);
    else tiles.set(key, { key, games: [g] });
  }
  return [...tiles.values()];
}

function tilesBySeries(tiles: Tile[]): Map<string, Tile[]> {
  const series = new Map<string, Tile[]>();
  for (const tile of tiles) {
    const id = tile.games[0].series;
    const members = series.get(id);
    if (members) members.push(tile);
    else series.set(id, [tile]);
  }
  return series;
}

function seriesLabel(id: string): string {
  const family = getFamily(id);
  return family.name !== 'Default' ? family.name
    : id.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

const seriesPath = (platform: string, series: string) => `/platform/${platform}/series/${encodeURIComponent(series)}`;

/** A guide tile: the game's cover art (if its pack has one) beside the text. */
function GuideTile({ href, theme, cover, children }: { href: string; theme: ThemeRef; cover?: string; children: ComponentChildren }) {
  return (
    <a class={cover ? 'tile has-cover' : 'tile'} href={href} style={{ background: tileStyle(theme) }}>
      {cover && <Cover src={cover} />}
      <span class="tile-body">{children}</span>
    </a>
  );
}

const Cover = ({ src }: { src: string }) => <img class="tile-cover" src={src} alt="" decoding="async" />;

/** Grid class: tiles with covers need wider columns so titles keep room beside the art. */
const tilesClass = (covered: boolean) => (covered ? 'tiles with-covers' : 'tiles');

const byVersionOrder = (a: LibraryEntry, b: LibraryEntry) =>
  (a.variant?.order ?? Infinity) - (b.variant?.order ?? Infinity) || (a.variant?.label ?? '').localeCompare(b.variant?.label ?? '');

export function Library({ platform, series, group }: { platform?: string; series?: string; group?: string }) {
  const res = useAsync(loadLibrary, []);
  const actions = (
    <>
      <button class="icon-btn" aria-label="How to use" onClick={() => navigate('/help')}><Icon name="help" /></button>
      <button class="icon-btn" aria-label="Settings" onClick={() => navigate('/settings')}><Icon name="gear" /></button>
    </>
  );
  const games = (res.data?.games ?? []).filter((g) => (settings.value.showDemo || !g.demo) && (settings.value.showDrafts || g.status !== 'draft'));
  const platformGames = platform ? games.filter((g) => platformOf(g) === platform) : [];
  const tiles = toTiles(platformGames);
  const bySeries = tilesBySeries(tiles);
  const versions = group ? platformGames.filter((g) => g.variant?.of === group).sort(byVersionOrder) : [];
  const parentSeries = versions[0]?.series;
  const title = group ? versions[0]?.variant?.ofTitle ?? 'Versions'
    : series ? seriesLabel(series)
    : platform ? platformLabel(platform) : 'Game Guides';
  const back = platform && parentSeries && (bySeries.get(parentSeries)?.length ?? 0) > 1
    ? seriesPath(platform, parentSeries)
    : platform && (series || group) ? `/platform/${platform}`
    : platform ? '/' : undefined;

  return (
    <div class="screen">
      <TopBar title={title} back={back} actions={actions} />
      <main class="page library-page">
        {res.error && <ErrorView error={res.error} />}
        {!res.data && !res.error && <Loading />}
        {res.data && (group
          ? <VersionTiles games={versions} />
          : series
            ? <GameTiles tiles={bySeries.get(series) ?? []} />
            : platform
              ? <GameTiles tiles={tiles} seriesGroups={bySeries} />
              : <PlatformGrid games={games} />)}
      </main>
    </div>
  );
}

function PlatformGrid({ games }: { games: LibraryEntry[] }) {
  const last = games.find((g) => g.id === settings.value.lastGame);
  const counts = new Map<string, number>();
  for (const t of toTiles(games)) {
    const p = platformOf(t.games[0]);
    counts.set(p, (counts.get(p) ?? 0) + 1);
  }
  const platforms = [...counts.keys()].sort((a, b) =>
    a === 'demo' ? 1 : b === 'demo' ? -1 : platformLabel(a).localeCompare(platformLabel(b)));

  return (
    <>
      {last && (
        <button class={last.cover ? 'continue-card has-cover' : 'continue-card'} style={{ background: tileStyle(last.theme) }} onClick={() => navigate(`/g/${last.id}`)}>
          {last.cover && <Cover src={last.cover} />}
          <span class="tile-body">
            <span class="eyebrow">Continue</span>
            <span class="tile-title">{last.title}</span>
          </span>
        </button>
      )}
      {games.length === 0 && <p class="muted">No guides yet.</p>}
      <div class="tiles platform-tiles">
        {platforms.map((p) => {
          const n = counts.get(p) ?? 0;
          return (
            <a key={p} class="tile platform-tile" href={`#/platform/${p}`}>
              <span class="platform-art"><PlatformArt slug={p} /></span>
              <span class="platform-caption">
                <span class="tile-title">{platformLabel(p)}</span>
                <span class="tile-meta">{n} {n === 1 ? 'guide' : 'guides'}</span>
              </span>
            </a>
          );
        })}
      </div>
    </>
  );
}

/** Progress per started guide, using the same (mod-aware) stats as the game screens. Manifests load
 *  for started games only; they're small and precached, so this is cheap. */
function usePercents(games: LibraryEntry[]) {
  const startedIds = games.filter((g) => progress.value[g.id]).map((g) => g.id);
  const manifests = useAsync(
    () => Promise.all(startedIds.map(loadManifest)).then((ms) => new Map(ms.map((m) => [m.id, m]))),
    [startedIds.join()],
  );
  return (g: LibraryEntry) => {
    const m = manifests.data?.get(g.id);
    if (!m) return 0;
    const r = routeFor(m, getProgress(g.id));
    return gameStats(r.m, r.prog).pct;
  };
}

function TileProgress({ pct }: { pct: number }) {
  return (
    <span class="tile-progress">
      <ProgressBar mini pct={pct} />
      <span>{pct === 100 ? <><Icon name="check" size={14} /> 100%</> : `${pct}%`}</span>
    </span>
  );
}

function GameTiles({ tiles, seriesGroups }: { tiles: Tile[]; seriesGroups?: Map<string, Tile[]> }) {
  const visibleTiles = tiles.filter((tile) => {
    const members = seriesGroups?.get(tile.games[0].series);
    return !members || members[0] === tile;
  });
  const pctFor = usePercents(visibleTiles.flatMap((tile) =>
    (seriesGroups?.get(tile.games[0].series)?.length ?? 0) > 1 ? [] : tile.games));
  if (!visibleTiles.length) return <p class="muted">No guides found.</p>;
  const coverOf = (group: LibraryEntry[]) => [...group].sort(byVersionOrder).find((x) => x.cover)?.cover;
  /** A series tile shows the art of its first game that has a cover. */
  const seriesCover = (members: Tile[]) => members.map((t) => coverOf(t.games)).find(Boolean);
  const tileCover = (t: Tile) => {
    const members = seriesGroups?.get(t.games[0].series);
    return members && members.length > 1 ? seriesCover(members) : coverOf(t.games);
  };

  return (
    <div class={tilesClass(visibleTiles.some(tileCover))}>
      {visibleTiles.map(({ key, games: group }) => {
        const g = group[0];
        const members = seriesGroups?.get(g.series);
        if (members && members.length > 1) {
          return (
            <GuideTile key={key} href={`#${seriesPath(platformOf(g), g.series)}`} theme={g.theme} cover={seriesCover(members)}>
              <span class="tile-title">{seriesLabel(g.series)}</span>
              <span class="tile-meta">{members.length} games</span>
            </GuideTile>
          );
        }
        if (!g.variant) {
          const meta = GUIDE_STATUS[g.status];
          return (
            <GuideTile key={key} href={`#/g/${g.id}`} theme={g.theme} cover={g.cover}>
              <span class="tile-title">{g.title}</span>
              {meta && <span class="tile-meta">{meta}</span>}
              {progress.value[g.id] && <TileProgress pct={pctFor(g)} />}
            </GuideTile>
          );
        }
        // A game with several versions: show the one being played (last opened, else any started).
        const playing = group.find((x) => x.id === settings.value.lastGame && progress.value[x.id])
          ?? group.find((x) => progress.value[x.id]);
        return (
          <GuideTile key={key} href={`#/platform/${g.platform}/v/${g.variant.of}`} theme={g.theme} cover={playing?.cover ?? coverOf(group)}>
            <span class="tile-title">{g.variant.ofTitle}</span>
            <span class="tile-meta">{group.length} {group.length === 1 ? 'version' : 'versions'}</span>
            {playing && <span class="tile-meta">Playing: {playing.variant?.label}</span>}
            {playing && <TileProgress pct={pctFor(playing)} />}
          </GuideTile>
        );
      })}
    </div>
  );
}

function VersionTiles({ games }: { games: LibraryEntry[] }) {
  const pctFor = usePercents(games);
  if (!games.length) return <p class="muted">No versions found.</p>;

  return (
    <>
      <p class="muted">Each version is its own guide with separate progress. Pick the one you're playing.</p>
      <div class={tilesClass(games.some((g) => g.cover))}>
        {games.map((g) => {
          const meta = GUIDE_STATUS[g.status];
          return (
            <GuideTile key={g.id} href={`#/g/${g.id}`} theme={g.theme} cover={g.cover}>
              <span class="tile-title">{g.variant?.label ?? g.title}</span>
              {g.variant?.summary && <span class="tile-summary">{g.variant.summary}</span>}
              {meta && <span class="tile-meta">{meta}</span>}
              {progress.value[g.id] && <TileProgress pct={pctFor(g)} />}
            </GuideTile>
          );
        })}
      </div>
    </>
  );
}
