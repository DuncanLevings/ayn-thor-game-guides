// Root: route switch, per-game loading/theming, global overlays (sheets, toast, update bar, intro).
import { useEffect } from 'preact/hooks';
import type { VNode } from 'preact';
import { useRegisterSW } from 'virtual:pwa-register/preact';
import type { GameManifest } from './content-types';
import { route, navigate } from './lib/router';
import { settings, storageReady, getProgress, updateProgress, updateSettings, type GameProgress } from './lib/store';
import { loadManifest, useAsync, nextStep } from './lib/content';
import { applyTheme } from './lib/theme';
import { stepPath } from './lib/actions';
import { autoCacheMedia } from './lib/media';
import { SheetHost } from './components/Sheets';
import { wide } from './lib/ui';
import { ToastHost, Loading, ErrorView } from './components/Chrome';
import { Library } from './views/Library';
import { SettingsView } from './views/Settings';
import { HelpView } from './help/Help';
import { Intro } from './help/Intro';
import { RouteIndex } from './views/RouteIndex';
import { PhaseView } from './views/PhaseView';
import { HandbookIndex, HandbookTopic } from './views/Handbook';
import { DbIndex, DbList, DbEntryView } from './views/Data';
import { SearchView } from './views/Search';
import { ProgressView } from './views/Progress';
import { NotesView, MoreView, GameSettingsView } from './views/GameMisc';

/** Routes not worth resuming to. */
const NO_RESUME = new Set(['game', 'step', 'search', 'gameSettings']);

export function App() {
  const s = settings.value;
  useEffect(() => {
    document.documentElement.style.fontSize = `${s.fontSize}px`;
    document.documentElement.dataset.variant = s.variant;
  }, [s.fontSize, s.variant]);

  if (!storageReady.value) return <Loading />;
  const r = route.value;

  return (
    <>
      {r.params.game ? <GameRoute id={r.params.game} /> : <TopLevel name={r.name} platform={r.params.platform} />}
      <SheetHost />
      <ToastHost />
      <UpdateBar />
      {!s.seenIntro && <Intro />}
    </>
  );
}

function Redirect({ to }: { to: string }) {
  useEffect(() => navigate(to, { replace: true }), [to]);
  return null;
}

function TopLevel({ name, platform }: { name: string; platform?: string }) {
  useEffect(() => applyTheme(), []);
  if (name === 'settings') return <SettingsView />;
  if (name === 'help') return <HelpView />;
  if (name === 'platform' && platform) return <Library platform={platform} />;
  if (name !== 'library') return <Redirect to="/" />;
  return <Library />;
}

function GameRoute({ id }: { id: string }) {
  const res = useAsync(() => loadManifest(id), [id]);
  const m = res.data;
  const prog = getProgress(id);
  const r = route.value;

  useEffect(() => {
    if (!m) return;
    applyTheme(m.theme);
    if (settings.value.lastGame !== id) updateSettings({ lastGame: id });
    autoCacheMedia(m);
  }, [m]);

  // Remember the last meaningful position for resume.
  useEffect(() => {
    if (m && !NO_RESUME.has(r.name) && prog.lastRoute !== r.path) updateProgress(id, (p) => ({ ...p, lastRoute: r.path }));
  }, [m, r.path]);

  if (res.error) return <ErrorView error={res.error} />;
  if (!m) return <Loading />;
  return renderGameView(m, prog);
}

function renderGameView(m: GameManifest, prog: GameProgress): VNode {
  const { name, params } = route.value;
  const props = { m, prog };
  switch (name) {
    case 'game': return <Redirect to={resumeTarget(m, prog)} />;
    case 'step': {
      const s = m.steps[params.step];
      return <Redirect to={s ? stepPath(m, s) : `/g/${m.id}/route`} />;
    }
    case 'route': return <RouteIndex {...props} />;
    case 'phase': return <PhaseView {...props} phaseId={params.phase} stepId={params.step} />;
    // Wide layout: list routes and their detail routes share one two-pane view.
    case 'hbIndex': return <HandbookIndex {...props} />;
    case 'hbTopic': return wide.value
      ? <HandbookIndex {...props} topic={params.topic} anchor={params.anchor} />
      : <HandbookTopic {...props} topic={params.topic} anchor={params.anchor} />;
    case 'dbIndex': return <DbIndex {...props} />;
    case 'dbList': return <DbList {...props} db={params.db} />;
    case 'dbEntry': return wide.value
      ? <DbList {...props} db={params.db} entry={params.entry} />
      : <DbEntryView {...props} db={params.db} entry={params.entry} />;
    case 'search': return <SearchView {...props} />;
    case 'progress': return <ProgressView {...props} />;
    case 'notes': return <NotesView {...props} />;
    case 'more': return <MoreView {...props} />;
    case 'gameSettings': return <GameSettingsView {...props} />;
    default: return <Redirect to={`/g/${m.id}/route`} />;
  }
}

/** Opening a game: mod setup first (if needed), then last position, then first incomplete step. */
function resumeTarget(m: GameManifest, prog: GameProgress): string {
  if (m.mods.length && !prog.modsChosen) return `/g/${m.id}/settings?setup=1`;
  if (prog.lastRoute) return prog.lastRoute;
  const s = nextStep(m, prog);
  return s ? stepPath(m, s) : `/g/${m.id}/route`;
}

function UpdateBar() {
  const { needRefresh: [needRefresh, setNeedRefresh], updateServiceWorker } = useRegisterSW();
  if (!needRefresh) return null;
  return (
    <div class="update-bar" role="status">
      <span>Update available</span>
      <button class="btn small primary" onClick={() => updateServiceWorker(true)}>Reload</button>
      <button class="btn small" onClick={() => setNeedRefresh(false)}>Later</button>
    </div>
  );
}
