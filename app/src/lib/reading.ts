// Keep the last reading position across a cold launch. Warm switches leave the DOM alone.
import { useLayoutEffect, useRef } from 'preact/hooks';
import { places, rememberPlace, type ReadingPlace } from './store';
import { routePath } from './router';

export function savedPlace(gameId: string) {
  const place = places.get(gameId);
  return place?.path === routePath.peek() ? place : undefined;
}

export function useReadingPlace(gameId: string, ready: boolean, expanded?: Set<string>, areas?: Map<string, boolean>) {
  const path = routePath.value;
  const initial = useRef(savedPlace(gameId)).current;
  const current = useRef({ expanded, areas });

  useLayoutEffect(() => {
    current.current = { expanded, areas };
  }, [expanded, areas]);

  useLayoutEffect(() => {
    if (!ready) return;
    if (initial) window.scrollTo(0, initial.y);
    let y = window.scrollY;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function save() {
      clearTimeout(timer);
      const state = current.current;
      const place: ReadingPlace = { path, y };
      if (state.expanded) place.expanded = [...state.expanded];
      if (state.areas) place.areas = [...state.areas];
      rememberPlace(gameId, place);
    }
    function scroll() {
      y = window.scrollY;
      clearTimeout(timer);
      timer = setTimeout(save, 150);
    }
    function hide() {
      if (document.hidden) save();
    }
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('visibilitychange', hide);
    window.addEventListener('pagehide', save);
    return () => {
      window.removeEventListener('scroll', scroll);
      document.removeEventListener('visibilitychange', hide);
      window.removeEventListener('pagehide', save);
      save();
    };
  }, [gameId, path, ready]);

  useLayoutEffect(() => {
    if (!ready) return;
    rememberPlace(gameId, { path, y: window.scrollY, expanded: expanded && [...expanded], areas: areas && [...areas] });
  }, [gameId, path, ready, expanded, areas]);

  return initial;
}
