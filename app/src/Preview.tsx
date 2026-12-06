// Desktop preview: renders the app in an iframe at the Thor bottom-screen CSS size (see docs/agents/ui-guidelines.md).
import { useState } from 'preact/hooks';

const PRESETS = [
  { id: 'thor', label: 'Thor (installed)', w: 538, h: 468 },
  { id: 'thor-browser', label: 'Thor (Chrome tab)', w: 538, h: 412 },
  { id: 'thor-lineage', label: 'Thor (LineageOS)', w: 620, h: 540 },
];

export function Preview() {
  const params = new URLSearchParams(location.search);
  const [preset, setPreset] = useState(PRESETS.find((p) => p.id === params.get('preview')) ?? PRESETS[0]);
  const [showTop, setShowTop] = useState(true);
  const src = `${location.pathname}${location.hash}`;

  return (
    <div class="preview">
      <div class="preview-bar">
        <strong>Thor preview</strong>
        {PRESETS.map((p) => (
          <button key={p.id} class={`btn small ${p.id === preset.id ? 'primary' : ''}`} onClick={() => setPreset(p)}>
            {p.label} · {p.w}×{p.h}
          </button>
        ))}
        <label><input type="checkbox" checked={showTop} onChange={() => setShowTop(!showTop)} /> Top screen mock</label>
        <a href={location.pathname}>Exit</a>
      </div>
      <div class="preview-device">
        {/* Preact 11 doesn't append "px" to numeric styles, so units are explicit. */}
        {showTop && <div class="preview-top" style={{ width: `${833 * 0.75}px`, height: `${468 * 0.75}px` }}>Game (top screen, 833×468 shown at 75%)</div>}
        <iframe title="Thor bottom screen" src={src} style={{ width: `${preset.w}px`, height: `${preset.h}px` }} />
      </div>
    </div>
  );
}
