// Renders pre-compiled content HTML and wires up its interactive bits:
// mod variants, skip notes, spoilers, help-ladder tiers, cross-links (open in sheets), images, offline video state,
// and ::matchup lookups (rendered as live components into their placeholder divs).
import { render } from 'preact';
import { useLayoutEffect, useRef } from 'preact/hooks';
import type { GameManifest } from '../content-types';
import { evalWhen } from '../lib/when';
import { modLabel } from './Badges';
import { revealSpoilers, settings, type GameProgress, type HelpLevel } from '../lib/store';
import { navigate } from '../lib/router';
import { openSheet, online, haptic } from '../lib/ui';
import { Matchup } from './Matchup';

const TIER_RANK: Record<string, number> = { threats: 1, plan: 2 };
const LEVEL_RANK: Record<HelpLevel, number> = { prep: 0, threats: 1, all: 2 };

interface Props {
  html: string;
  m: GameManifest;
  prog: GameProgress;
  class?: string;
  inline?: boolean;
}

export function Html({ html, m, prog, class: cls, inline }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isOnline = online.value;
  const helpLevel = prog.helpLevel ?? settings.value.helpLevel;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll<HTMLElement>('.variant').forEach((v) => {
      const when = v.dataset.when ?? '';
      v.hidden = !evalWhen(when, prog.activeMods);
      // Only active mods are named; a box that applies because a mod is off names your current setup instead.
      const current = m.mods.filter((d) => prog.activeMods.includes(d.id)).map((d) => d.name).join(' + ');
      v.dataset.label = modLabel(m, when, prog.activeMods) ?? (current || 'Vanilla');
    });
    el.querySelectorAll<HTMLElement>('.skipnote').forEach((n) => {
      n.hidden = prog.steps[n.dataset.of ?? '']?.status !== 'skipped';
    });
    el.querySelectorAll<HTMLElement>('.spoiler').forEach((s) => {
      s.classList.toggle('revealed', prog.revealedSpoilers.includes(s.dataset.sp ?? ''));
    });
    el.querySelectorAll<HTMLElement>('.matchup').forEach((box) => {
      const chart = m.matchups?.find((c) => c.id === box.dataset.matchup);
      if (chart) render(<Matchup chart={chart} />, box);
    });
    el.querySelectorAll<HTMLElement>('a.video').forEach((a) => a.classList.toggle('offline', !isOnline));
    // Help ladder: a tier is open if the help level covers it or it was revealed. A tier only shows its
    // "Show …" button once the tier before it is open, so threats come before the plan.
    let prevOpen = true;
    el.querySelectorAll<HTMLElement>('.help-tier').forEach((t) => {
      const open = TIER_RANK[t.dataset.tier ?? ''] <= LEVEL_RANK[helpLevel] || prog.revealedSpoilers.includes(t.dataset.key ?? '');
      t.classList.toggle('is-open', open);
      t.hidden = !open && !prevOpen;
      prevOpen = open;
    });
  }, [html, prog, isOnline, helpLevel]);

  function onClick(e: MouseEvent) {
    const t = e.target as HTMLElement;
    const sp = t.closest<HTMLElement>('.spoiler');
    if (sp && !sp.classList.contains('revealed')) {
      e.preventDefault();
      e.stopPropagation();
      haptic();
      revealSpoilers(m.id, [sp.dataset.sp ?? '']);
      return;
    }
    const reveal = t.closest<HTMLElement>('.help-reveal');
    if (reveal) {
      e.stopPropagation();
      haptic();
      revealSpoilers(m.id, [reveal.closest<HTMLElement>('.help-tier')?.dataset.key ?? '']);
      return;
    }
    const a = t.closest<HTMLAnchorElement>('a[data-ref]');
    if (a) {
      e.preventDefault();
      e.stopPropagation();
      const kind = a.dataset.ref;
      const target = a.dataset.target ?? '';
      if (kind === 'hb') {
        const [topic, anchor] = target.split('#');
        openSheet({ kind: 'hb', game: m.id, topic, anchor });
      } else if (kind === 'db') {
        const [db, entry] = target.split('/');
        if (entry) openSheet({ kind: 'db', game: m.id, db, entry });
        else navigate(`/g/${m.id}/db/${db}`);
      } else if (kind === 'step') {
        const s = m.steps[target];
        if (s) navigate(`/g/${m.id}/p/${s.phase}/s/${s.id}`);
      }
      return;
    }
    const img = t.closest<HTMLImageElement>('img.zoomable');
    if (img) {
      e.stopPropagation();
      openSheet({ kind: 'image', src: img.src, alt: img.alt });
    }
  }

  const Tag = inline ? 'span' : 'div';
  return <Tag ref={ref as never} class={`content ${cls ?? ''}`} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
