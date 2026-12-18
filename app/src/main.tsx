// Entry point: desktop preview frame, or the app itself.
import { render } from 'preact';
import { initSync } from './lib/sync';
import { App } from './App';
import { Preview } from './Preview';
import { initStore } from './lib/store';
import { watchController } from './lib/controller';
import './styles.css';

const root = document.getElementById('app')!;

if (new URLSearchParams(location.search).has('preview') && window.top === window.self) {
  document.documentElement.classList.add('preview-host');
  render(<Preview />, root);
} else {
  void initStore();
  initSync();
  watchController();
  render(<App />, root);
}
