import { useLayoutEffect, useRef } from 'preact/hooks';
import { places, rememberPlace, type ReadingPlace } from './store';
import { routePath } from './router';

export function savedPlace(gameId: string) {
  const place = places.get(gameId);
  return place?.path === routePath.peek() ? place : undefined;
}

// A step and paragraph survive changes in font size and line wrapping.
function blocks(root: Element) {
  return [...root.querySelectorAll('p, li, h2, h3, h4, .step-title-area')];
}
function capture(path: string, expanded?: Set<string>, areas?: Map<string, boolean>): ReadingPlace {
  const place: ReadingPlace = { path, y: window.scrollY };
  if (expanded) place.expanded = [...expanded];
  if (areas) place.areas = [...areas];
  if (!place.y) return place;
  const root = [...document.querySelectorAll('article.step, .handbook')].find(el => el.getBoundingClientRect().bottom > 72);
  if (!root) return place;
  place.anchor = root.id || 'handbook';
  const index = blocks(root).findIndex(el => el.getBoundingClientRect().bottom > 72);
  if (index >= 0) {
    const rect = blocks(root)[index].getBoundingClientRect();
    place.paragraph = index;
    place.fraction = Math.round(100 * Math.max(0, 72 - rect.top) / Math.max(1, rect.height)) / 100;
  }
  return place;
}
function restore(place: ReadingPlace) {
  if (place.y >= 0) return window.scrollTo(0, place.y);
  const root = place.anchor === 'handbook' ? document.querySelector('.handbook') :
    document.getElementById(place.anchor || '');
  if (!root) return window.scrollTo(0, 0);
  const rect = (blocks(root)[place.paragraph ?? -1] || root).getBoundingClientRect();
  window.scrollBy(0, rect.top + rect.height * (place.fraction ?? 0) - 72);
}

export function useReadingPlace(gameId: string, ready: boolean, expanded?: Set<string>, areas?: Map<string, boolean>) {
  const path = routePath.value;
  const initial = useRef(savedPlace(gameId)).current;
  const current = useRef({ expanded, areas });

  useLayoutEffect(() => {
    if (!ready) return;
    if (initial) restore(initial);
    let y = window.scrollY;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function save() {
      if (!timer) return;
      clearTimeout(timer);
      timer = undefined;
      if (routePath.peek() !== path || places.get(gameId)?.y === -1) return;
      const state = current.current;
      rememberPlace(gameId, capture(path, state.expanded, state.areas));
    }
    function scroll() {
      if (window.scrollY === y) return;
      y = window.scrollY;
      clearTimeout(timer);
      timer = setTimeout(save, 150);
    }
    function hide() { if (document.hidden) save(); }
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('visibilitychange', hide);
    window.addEventListener('pagehide', save);
    return () => {
      window.removeEventListener('scroll', scroll);
      document.removeEventListener('visibilitychange', hide);
      window.removeEventListener('pagehide', save);
      clearTimeout(timer);
    };
  }, [gameId, path, ready]);

  useLayoutEffect(() => {
    if (!ready) return;
    const unchanged = current.current.expanded === expanded && current.current.areas === areas;
    current.current = { expanded, areas };
    rememberPlace(gameId, initial && unchanged ? { ...initial, y: window.scrollY } : capture(path, expanded, areas));
  }, [gameId, path, ready, expanded, areas]);

  return initial;
}
