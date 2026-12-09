// Shared app-wide font-size control with a live reading sample.
import { Icon } from './Icon';
import { DEFAULT_FONT_SIZE, FONT_SIZES, settings, updateSettings } from '../lib/store';

export function FontSizePicker() {
  const size = settings.value.fontSize;
  const smaller = [...FONT_SIZES].reverse().find((value) => value < size);
  const larger = FONT_SIZES.find((value) => value > size);

  return (
    <section aria-label="Font size">
      <div class="setting-row font-size-row">
        <span>Font size</span>
        <div class="stepper" role="group" aria-label="Adjust font size">
          <button class="icon-btn" aria-label="Smaller text" disabled={smaller === undefined} onClick={() => smaller !== undefined && updateSettings({ fontSize: smaller })}><Icon name="minus" /></button>
          <output aria-live="polite" aria-label="Current font size">{size}px</output>
          <button class="icon-btn" aria-label="Larger text" disabled={larger === undefined} onClick={() => larger !== undefined && updateSettings({ fontSize: larger })}><Icon name="plus" /></button>
        </div>
      </div>
      <p class="muted small">Applies to all guides. Saved automatically on this device.</p>
      <p class="font-size-preview">Read each step at your own pace. Mark it done when you’re ready to continue.</p>
      <button class="btn" disabled={size === DEFAULT_FONT_SIZE} onClick={() => updateSettings({ fontSize: DEFAULT_FONT_SIZE })}>Reset to {DEFAULT_FONT_SIZE}px</button>
    </section>
  );
}
