// Desktop preview: renders the app in an iframe at the target handheld's CSS size (see docs/agents/ui-guidelines.md).
import { useState } from 'preact/hooks';

// Steam Deck sizes are provisional until measured on the device.
const PRESETS = [
  { id: 'deck', label: 'Steam Deck', w: 1280, h: 800 },
  { id: 'deck-browser', label: 'Steam Deck tab (floor)', w: 1280, h: 712 },
];

export function Preview() {
  const params = new URLSearchParams(location.search);
  const [preset, setPreset] = useState(PRESETS.find((p) => p.id === params.get('preview')) ?? PRESETS[0]);
  const src = `${location.pathname}${location.hash}`;

  return (
    <div class="preview">
      <div class="preview-bar">
        <strong>Device preview</strong>
        {PRESETS.map((p) => (
          <button key={p.id} class={`btn small ${p.id === preset.id ? 'primary' : ''}`} onClick={() => setPreset(p)}>
            {p.label} · {p.w}×{p.h}
          </button>
        ))}
        <a href={location.pathname}>Exit</a>
      </div>
      <div class="preview-device">
        {/* Preact 11 doesn't append "px" to numeric styles, so units are explicit. */}
        <iframe title="Device screen" src={src} style={{ width: `${preset.w}px`, height: `${preset.h}px` }} />
      </div>
    </div>
  );
}
