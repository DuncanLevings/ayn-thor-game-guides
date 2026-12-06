// Pointer gesture hook: tap, long-press and (optional) horizontal swipe, without blocking vertical scroll.
// Elements using it need CSS `touch-action: pan-y`.
import { useRef, useState } from 'preact/hooks';
import { haptic } from './ui';

const LONG_PRESS_MS = 450;
const MOVE_TOLERANCE = 10;
const MAX_DRAG = 140;
export const SWIPE_THRESHOLD = 90;

interface Options {
  onTap?: () => void;
  onLongPress?: () => void;
  /** Called with the direction when a swipe passes the threshold and is released. Omit to disable swiping. */
  onSwipe?: (dir: 'left' | 'right') => void;
}

type Mode = 'pending' | 'swipe' | 'scroll' | 'long';

interface Gesture {
  pointerId: number;
  x: number;
  y: number;
  mode: Mode;
  timer: ReturnType<typeof setTimeout>;
}

export function useGestures({ onTap, onLongPress, onSwipe }: Options) {
  const [dx, setDx] = useState(0);
  const g = useRef<Gesture | null>(null);

  const end = () => {
    if (g.current) clearTimeout(g.current.timer);
    g.current = null;
    setDx(0);
  };

  const handlers = {
    onPointerDown(e: PointerEvent) {
      if (e.button !== 0) return;
      const gesture: Gesture = {
        pointerId: e.pointerId, x: e.clientX, y: e.clientY, mode: 'pending',
        timer: setTimeout(() => {
          if (gesture.mode !== 'pending' || !onLongPress) return;
          gesture.mode = 'long';
          haptic(25);
          onLongPress();
        }, LONG_PRESS_MS),
      };
      g.current = gesture;
    },

    onPointerMove(e: PointerEvent) {
      const gesture = g.current;
      if (!gesture || gesture.pointerId !== e.pointerId) return;
      const mx = e.clientX - gesture.x;
      const my = e.clientY - gesture.y;
      if (gesture.mode === 'pending') {
        const horizontal = Math.abs(mx) > MOVE_TOLERANCE && Math.abs(mx) > Math.abs(my) * 1.6;
        if (horizontal && onSwipe) {
          gesture.mode = 'swipe';
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        } else if (Math.abs(mx) > MOVE_TOLERANCE || Math.abs(my) > MOVE_TOLERANCE) {
          gesture.mode = 'scroll';
        }
        if (gesture.mode !== 'pending') clearTimeout(gesture.timer);
      }
      if (gesture.mode === 'swipe') {
        const next = Math.max(-MAX_DRAG, Math.min(MAX_DRAG, mx));
        if (Math.abs(next) >= SWIPE_THRESHOLD && Math.abs(dx) < SWIPE_THRESHOLD) haptic(8);
        setDx(next);
      }
    },

    onPointerUp(e: PointerEvent) {
      const gesture = g.current;
      if (!gesture || gesture.pointerId !== e.pointerId) return;
      if (gesture.mode === 'swipe' && Math.abs(dx) >= SWIPE_THRESHOLD) onSwipe?.(dx > 0 ? 'right' : 'left');
      if (gesture.mode === 'pending') onTap?.();
      end();
    },

    onPointerCancel: end,
    onContextMenu: (e: Event) => e.preventDefault(),
  };

  return { dx, handlers };
}
