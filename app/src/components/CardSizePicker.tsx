// Library card size: Small to Extra large. Scales cover art, titles and the grid together.
import { Icon } from './Icon';
import { CARD_SIZES, settings, updateSettings } from '../lib/store';

export function CardSizePicker() {
  const i = CARD_SIZES.findIndex((c) => c.id === settings.value.cardSize);
  const step = (d: number) => updateSettings({ cardSize: CARD_SIZES[i + d].id });

  return (
    <div class="setting-row font-size-row">
      <span>Library cards</span>
      <div class="stepper" role="group" aria-label="Adjust library card size">
        <button class="icon-btn" aria-label="Smaller cards" disabled={i <= 0} onClick={() => step(-1)}><Icon name="minus" /></button>
        <output aria-live="polite" aria-label="Current card size">{CARD_SIZES[i]?.label}</output>
        <button class="icon-btn" aria-label="Larger cards" disabled={i >= CARD_SIZES.length - 1} onClick={() => step(1)}><Icon name="plus" /></button>
      </div>
    </div>
  );
}
