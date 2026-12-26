import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import Lenis from 'lenis';
import App from './App.jsx';

const sayfa = JSON.parse(document.getElementById('sayfa-veri').textContent);
hydrateRoot(document.getElementById('kok'), <App sayfa={sayfa} />);
document.documentElement.classList.add('js');

// Akıcı kaydırma (hareketi azalt açıksa kapalı)
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -80 } });
  const tik = t => { lenis.raf(t); requestAnimationFrame(tik); };
  requestAnimationFrame(tik);
}
