// Handbook tab: topic index (with firstSeen gating) and topic pages.
// Wide layout: one two-pane view (topic list beside the open topic) serves both routes, so the list keeps
// its scroll position while you move between topics.
import { useEffect } from 'preact/hooks';
import { GamePage, TwoPane, type GameViewProps } from '../components/GamePage';
import { Html } from '../components/Html';
import { Icon } from '../components/Icon';
import { Loading, ErrorView } from '../components/Chrome';
import { loadHandbook, useAsync, gateOpen } from '../lib/content';
import { evalWhen } from '../lib/when';
import { wide } from '../lib/ui';

export function HandbookIndex({ m, prog, topic, anchor }: GameViewProps & { topic?: string; anchor?: string }) {
  if (wide.value) {
    return (
      <GamePage m={m} prog={prog} title="Handbook" back={topic ? `/g/${m.id}/hb` : undefined} fab split>
        <TwoPane
          label="Handbook topics"
          list={<TopicList m={m} prog={prog} current={topic} />}
          detail={topic ? <TopicBody m={m} prog={prog} topic={topic} anchor={anchor} heading /> : <p class="muted pane-hint">Pick a topic to read it here.</p>}
        />
      </GamePage>
    );
  }
  return (
    <GamePage m={m} prog={prog} title="Handbook" fab>
      <p class="muted">How this game works: mechanics, stats and systems, unlocked as you progress.</p>
      <TopicList m={m} prog={prog} />
    </GamePage>
  );
}

function TopicList({ m, prog, current }: GameViewProps & { current?: string }) {
  const topics = m.handbook.filter((h) => evalWhen(h.when, prog.activeMods));
  return (
    <ul class="link-list">
      {topics.map((h) => gateOpen(m, prog, h.firstSeen) ? (
        <li key={h.id}>
          <a href={`#/g/${m.id}/hb/${h.id}`} class={h.id === current ? 'current' : undefined} aria-current={h.id === current ? 'page' : undefined}>
            <span class="ll-title">{h.title}</span>
            {h.summary && <span class="ll-sub">{h.summary}</span>}
          </a>
        </li>
      ) : (
        <li key={h.id} class="locked-row"><Icon name="lock" size={16} /> Unlocks as you progress</li>
      ))}
    </ul>
  );
}

export function HandbookTopic({ m, prog, topic, anchor }: GameViewProps & { topic: string; anchor?: string }) {
  const meta = m.handbook.find((h) => h.id === topic);
  return (
    <GamePage m={m} prog={prog} title={meta?.title ?? 'Handbook'} back={`/g/${m.id}/hb`} fab>
      <TopicBody m={m} prog={prog} topic={topic} anchor={anchor} />
    </GamePage>
  );
}

/** A topic's summary, section chips and text. `heading` adds the title (the wide layout's top bar says "Handbook"). */
function TopicBody({ m, prog, topic, anchor, heading }: GameViewProps & { topic: string; anchor?: string; heading?: boolean }) {
  const meta = m.handbook.find((h) => h.id === topic);
  const res = useAsync(() => loadHandbook(m.id, topic), [m.id, topic]);

  useEffect(() => {
    if (!res.data) return;
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
    else document.querySelector('.pane-detail')?.scrollTo(0, 0);
  }, [res.data, anchor]);

  if (!meta || !gateOpen(m, prog, meta.firstSeen)) return <p>This topic unlocks later.</p>;
  return (
    <>
      {heading && <h2 class="pane-title">{meta.title}</h2>}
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
    </>
  );
}
