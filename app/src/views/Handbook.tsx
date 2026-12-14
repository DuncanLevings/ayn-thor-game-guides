// Handbook tab: topic index (with firstSeen gating) and topic pages.
import { useEffect } from 'preact/hooks';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { Html } from '../components/Html';
import { Icon } from '../components/Icon';
import { Loading, ErrorView } from '../components/Chrome';
import { loadHandbook, useAsync, gateOpen } from '../lib/content';
import { evalWhen } from '../lib/when';
import { useReadingPlace } from '../lib/reading';

export function HandbookIndex({ m, prog }: GameViewProps) {
  const topics = m.handbook.filter((h) => evalWhen(h.when, prog.activeMods));
  return (
    <GamePage m={m} prog={prog} title="Handbook" fab>
      <p class="muted">How this game works: mechanics, stats and systems, unlocked as you progress.</p>
      <ul class="link-list">
        {topics.map((h) => gateOpen(m, prog, h.firstSeen) ? (
          <li key={h.id}>
            <a href={`#/g/${m.id}/hb/${h.id}`}>
              <span class="ll-title">{h.title}</span>
              {h.summary && <span class="ll-sub">{h.summary}</span>}
            </a>
          </li>
        ) : (
          <li key={h.id} class="locked-row"><Icon name="lock" size={16} /> Unlocks as you progress</li>
        ))}
      </ul>
    </GamePage>
  );
}

export function HandbookTopic({ m, prog, topic, anchor }: GameViewProps & { topic: string; anchor?: string }) {
  const meta = m.handbook.find((h) => h.id === topic);
  const res = useAsync(() => loadHandbook(m.id, topic), [m.id, topic]);
  const restored = useReadingPlace(m.id, !!res.data && !!meta && gateOpen(m, prog, meta.firstSeen));

  useEffect(() => {
    if (!restored && res.data && anchor) document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
  }, [res.data, anchor]);

  if (!meta || !gateOpen(m, prog, meta.firstSeen)) {
    return <GamePage m={m} prog={prog} title="Handbook" back={`/g/${m.id}/hb`}><p>This topic unlocks later.</p></GamePage>;
  }

  return (
    <GamePage m={m} prog={prog} title={meta.title} back={`/g/${m.id}/hb`} fab>
      {meta.summary && <p class="lead">{meta.summary}</p>}
      {res.data && res.data.headings.length > 1 && (
        <nav class="toc" aria-label="Sections">
          {res.data.headings.map((h) => (
            <button key={h.id} class="chip" onClick={() => document.getElementById(h.id)?.scrollIntoView({ block: 'start' })}>{h.text}</button>
          ))}
        </nav>
      )}
      {res.error && <ErrorView error={res.error} />}
      {res.data ? <Html html={res.data.html} m={m} prog={prog} class="handbook" /> : !res.error && <Loading />}
    </GamePage>
  );
}
