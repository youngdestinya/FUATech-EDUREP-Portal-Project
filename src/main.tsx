import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Smoothly dismiss standalone PWA launch splash after React mounts
const pwaSplash = document.getElementById('fua-pwa-splash');
if (pwaSplash) {
  window.requestAnimationFrame(() => {
    window.setTimeout(() => {
      pwaSplash.classList.add('is-hidden');
      window.setTimeout(() => pwaSplash.remove(), 400);
    }, 350);
  });
}

// Register PWA Service Worker for offline resilience & native installability
if (
  'serviceWorker' in navigator &&
  (window.location.protocol === 'https:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1')
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Service worker registration optional on restricted browsers
    });
  });
}
