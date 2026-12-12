# Phase notes: l2-04-ch7-ch7x

Writing pass 2026-12-11. A replay of `l1-04-ch7-ch7x`; map facts come from that phase's notes (Chapter 7 fog from turn 2 at vision 4, 12 enemies + Heintz with Eclipse; 7x waves on turns 3 and 4 at enemy phase on Lyn Hard; Hammer chest; steal targets; Beyard's undecoded Hard AI).

## Step evidence

- nils-songs: 30 Plays to Lv 4 (BR-01), same schedule as l1.
- clear-siblings-abroad: 7x needs Heintz by turn 15 and Yes (vanilla flow). Fallback coverage for `chapter-lyn-7x` (primary `l1-04-ch7-ch7x-clear-the-black-shadow`).
- Deployment: Dorcas is the one left out if the screen is full (run 2 feeds Erk and Lucius).

## Changes from the stub

- Pure Water now `optional` (hand-over l1 §5). 7x steals split into their own `optional` step (`l2-04-ch7-ch7x-steals`) so the clear step stays required.
- Stub's Nils grind to level 5 and its separate Beyard step dropped, as in l1.
- `collects`: recruit-nils, recruit-lucius, chapter-lyn-7x as fallbacks.

## Gaps

- As l1-04: Beyard's Hard AI not decoded; plan works either way.
