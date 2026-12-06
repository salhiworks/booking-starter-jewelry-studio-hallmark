import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Marcellus (one weight, no italic): a flared, inscriptional Roman that looks cut into metal — the
// headings, the struck marks, appointment names on the fee card and the name in the footer.
// Public Sans (variable weight): reading text, labels, figures and prices (tabular in the fee card).
import '@fontsource/marcellus/latin-400.css';
import '@fontsource/marcellus/latin-ext-400.css';
import '@fontsource-variable/public-sans/wght.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';
import './styles/booking.css';
import { App } from './App';
import { engine } from './lib/engine';
import type { DemoEngine } from './demo/engine';

if (__BOOKING_DEMO__) void import('./demo/engine/DemoBar').then((m) => m.mountDemoBar(engine as DemoEngine, 'site'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
