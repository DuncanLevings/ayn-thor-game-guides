// Status badges shown under a step title. Colour + icon/text, never colour alone.
import type { GameManifest, StepMeta } from '../content-types';
import { Icon } from './Icon';

const KIND_LABEL: Record<StepMeta['kind'], string> = {
  story: 'Story', prep: 'Prep', grind: 'Grind', collect: 'Collect', boss: 'Boss',
  recruit: 'Recruit', unlock: 'Unlock', achievement: 'Achievement', info: 'Info',
};

export function modLabel(m: GameManifest, when?: string): string | null {
  const names = [...(when ?? '').matchAll(/mod:([a-z0-9-]+)/g)].map((x) => m.mods.find((d) => d.id === x[1])?.name ?? x[1]);
  if (!names.length) return null;
  return (when?.startsWith('!') ? 'No ' : '') + names.join(' + ');
}

export function Badges({ m, s, status }: { m: GameManifest; s: StepMeta; status?: string }) {
  const mod = modLabel(m, s.when);
  return (
    <span class="badges">
      {status === 'skipped' && <span class="badge b-skipped">Skipped</span>}
      <span class={`badge b-kind k-${s.kind}`}>{KIND_LABEL[s.kind]}</span>
      {s.priority !== 'required' && <span class="badge b-priority">{s.priority}</span>}
      {s.est && <span class="badge b-est">{s.est}</span>}
      {s.missable && <span class="badge b-missable"><Icon name="warn" size={13} /> Missable</span>}
      {s.risk && <span class="badge b-risk"><Icon name="skull" size={13} /> Risk</span>}
      {s.verify && <span class="badge b-verify">? Unverified</span>}
      {mod && <span class="badge b-mod"><Icon name="mod" size={13} /> {mod}</span>}
    </span>
  );
}
