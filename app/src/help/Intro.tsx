// First-run cards: the essentials in four short cards. Re-showable from Settings.
import { useState } from 'preact/hooks';
import { updateSettings } from '../lib/store';
import { Icon } from '../components/Icon';

const CARDS = [
  { icon: 'route', title: 'Follow the route', body: 'Each game is a list of steps in the best order. Tap Next anytime to jump to where you are.' },
  { icon: 'check', title: 'Tick things off', body: 'Tap the circle or swipe left to mark done. Swipe right to skip optional grinds. Undo is always one tap away.' },
  { icon: 'more', title: 'Long-press for more', body: 'Long-press a step for actions like notes and links. Every gesture also has a visible button.' },
  { icon: 'book', title: 'Learn as you go', body: 'Underlined links open the handbook or data without leaving your step. Spoilers stay hidden until you tap them.' },
];

export function Intro() {
  const [i, setI] = useState(0);
  const done = () => updateSettings({ seenIntro: true });
  const card = CARDS[i];
  const last = i === CARDS.length - 1;
  return (
    <div class="intro" role="dialog" aria-modal="true" aria-label="Welcome">
      <div class="intro-card">
        <Icon name={card.icon} size={40} />
        <h2>{card.title}</h2>
        <p>{card.body}</p>
        <div class="dots" aria-hidden="true">{CARDS.map((_, k) => <span key={k} class={k === i ? 'on' : ''} />)}</div>
        <div class="row-buttons">
          <button class="btn" onClick={done}>Skip</button>
          <button class="btn primary" onClick={() => (last ? done() : setI(i + 1))}>{last ? 'Start' : 'Next'}</button>
        </div>
      </div>
    </div>
  );
}
