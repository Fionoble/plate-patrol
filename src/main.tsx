import { render } from 'preact';
import { LocationProvider } from 'preact-iso';
import { App } from './app';
import { NavSlotProvider } from './components/NavSlot';
import './app.css';

const isStandalone =
  (window.navigator as any).standalone === true ||
  window.matchMedia('(display-mode: standalone)').matches;

if (isStandalone) {
  document.documentElement.classList.add('pwa-standalone');
}

render(
  <LocationProvider>
    <NavSlotProvider>
      <App />
    </NavSlotProvider>
  </LocationProvider>,
  document.getElementById('app')!
);
