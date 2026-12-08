// Status badges shown under a step title. Colour + icon/text, never colour alone.
import type { GameManifest, StepMeta } from '../content-types';
import { Icon } from './Icon';
import { activeVerify } from '../lib/content';

const KIND_LABEL: Record<StepMeta['kind'], string> = {
  story: 'Story', prep: 'Prep', grind: 'Grind', collect: 'Collect', boss: 'Boss',
  recruit: 'Recruit', unlock: 'Unlock', achievement: 'Achievement', info: 'Info',
};

export function modLabel(m: GameManifest, when?: string): string | null {
  const names = [...(when ?? '').matchAll(/mod:([a-z0-9-]+)/g)].map((x) => m.mods.find((d) => d.id === x[1])?.name ?? x[1]);
  if (!names.length) return null;
  return (when?.startsWith('!') ? 'No ' : '') + names.join(' + ');
}

/** Icon-only status badge. The meaning lives in the help legend and the accessible label. */
function IconBadge({ cls, icon, label }: { cls: string; icon: string; label: string }) {
  return <span class={`badge ${cls}`} role="img" aria-label={label} title={label}><Icon name={icon} size={14} /></span>;
}

export function Badges({ m, s, status, mods }: { m: GameManifest; s: StepMeta; status?: string; mods: readonly string[] }) {
  const mod = modLabel(m, s.when);
  return (
    <span class="badges">
      {status === 'skipped' && <span class="badge b-skipped">Skipped</span>}
      {status === 'later' && <span class="badge b-later">Later</span>}
      <span class={`badge b-kind k-${s.kind}`}>{KIND_LABEL[s.kind]}</span>
      {s.priority !== 'required' && <span class="badge b-priority">{s.priority}</span>}
      {s.est && <span class="badge b-est">{s.est}</span>}
      {s.missable && <IconBadge cls="b-missable" icon="warn" label="Missable" />}
      {s.risk && <IconBadge cls="b-risk" icon="skull" label="Death risk" />}
      {activeVerify(s, mods) && <IconBadge cls="b-verify" icon="help" label="Unverified" />}
      {mod && <span class="badge b-mod"><Icon name="mod" size={13} /> {mod}</span>}
    </span>
  );
}
