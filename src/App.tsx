/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SmoothScroll from './components/SmoothScroll';
import IntroLoader from './components/IntroLoader';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const loadSobre = () => import('./components/Sobre');
const loadServicos = () => import('./components/Servicos');
const loadGaleria = () => import('./components/Galeria');
const loadVideoImersivo = () => import('./components/VideoImersivo');
const loadDepoimentos = () => import('./components/Depoimentos');
const loadFaq = () => import('./components/Faq');
const loadContato = () => import('./components/Contato');
const loadFooter = () => import('./components/Footer');

const Sobre = lazy(loadSobre);
const Servicos = lazy(loadServicos);
const Galeria = lazy(loadGaleria);
const VideoImersivo = lazy(loadVideoImersivo);
const Depoimentos = lazy(loadDepoimentos);
const Faq = lazy(loadFaq);
const Contato = lazy(loadContato);
const Footer = lazy(loadFooter);

export default function App() {
  const [isIntroActive, setIsIntroActive] = useState(true);

  // Prefetch below-the-fold chunks during idle time so scrolling and anchor clicks stay instant
  useEffect(() => {
    const prefetch = () => {
      loadSobre();
      loadServicos();
      loadGaleria();
      loadVideoImersivo();
      loadDepoimentos();
      loadFaq();
      loadContato();
      loadFooter();
    };

    const win = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(prefetch, { timeout: 2500 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(prefetch, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div id="app-root" className="min-h-screen bg-black-org text-white-crm relative selection:bg-accent-a selection:text-black-org">
      
      {/* Session-scoped Intro Loader */}
      <IntroLoader onComplete={() => setIsIntroActive(false)} />

      {/* Smooth Scroll Engine */}
      <SmoothScroll speed={1.1} inertia={0.075} />

      {/* Global Header */}
      <Header isIntroActive={isIntroActive} />

      {/* Hero Visual Presentation */}
      <Hero isIntroActive={isIntroActive} />

      {/* Below-the-fold sections code-split to reduce initial main-thread work */}
      <Suspense fallback={<div className="w-full min-h-[200px] bg-[#F4F1EC]" />}>
        <Sobre />
      </Suspense>

      <Suspense fallback={<div className="w-full min-h-[200px] bg-[#FAF8F5]" />}>
        <Servicos />
      </Suspense>

      <Suspense fallback={<div className="w-full min-h-[200px] bg-[#F4F1EC]" />}>
        <Galeria />
      </Suspense>

      <Suspense fallback={<div className="w-full min-h-[200px] bg-[#FAF8F5]" />}>
        <VideoImersivo />
      </Suspense>

      <Suspense fallback={<div className="w-full min-h-[200px] bg-[#FAF8F5]" />}>
        <Depoimentos />
      </Suspense>

      <Suspense fallback={<div className="w-full min-h-[200px] bg-[#FAF8F5]" />}>
        <Faq />
      </Suspense>

      <Suspense fallback={<div className="w-full min-h-[200px] bg-[#FAF8F5]" />}>
        <Contato />
      </Suspense>

      <Suspense fallback={<div className="w-full min-h-[160px] bg-black-org" />}>
        <Footer />
      </Suspense>

      {/* Floating WhatsApp Contact Button */}
      <FloatingWhatsApp />

    </div>
  );
}
