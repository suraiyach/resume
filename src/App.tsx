import React, { useState, useEffect } from 'react';
import { SuraiyaPastelPortfolio } from './SuraiyaPastelPortfolio';
import { MohanResume } from './MohanResume';
import { PortalPortfolio } from './PortalPortfolio';
import { EditorialPortfolio } from './EditorialPortfolio';
import { SuperTravel } from './SuperTravel';
import { director } from './engine/director';
import { frameLoader } from './engine/frames';
import { Stage } from './components/Stage';
import { Chrome } from './components/Chrome';

import { Hero, HeroBack } from './scenes/Hero';
import { About, AboutBack } from './scenes/About';
import { Work, WorkBack } from './scenes/Work';
import { Journey, JourneyBack } from './scenes/Journey';
import { Skills, SkillsBack, SkillsFront } from './scenes/Skills';
import { Awards } from './scenes/Awards';
import { Contact, ContactBack } from './scenes/Contact';
import { PixelDeskCats } from './components/PixelDeskCats';

export const App: React.FC = () => {
  // Primary default view: Suraiya's Pastel Pink & White Portfolio with Cute Cat Mascot
  const [viewMode, setViewMode] = useState<'pastel' | 'mohan' | 'portal' | 'editorial' | 'supertravel' | '3d'>('pastel');

  useEffect(() => {
    if (viewMode === '3d') {
      director.init();
      frameLoader.init();
    }
  }, [viewMode]);

  return (
    <div className="relative w-full min-h-screen">
      <PixelDeskCats />

      {/* Discreet Switcher in bottom right */}
      <div className="fixed bottom-4 right-4 z-[99] flex items-center bg-[#0A0C0E]/80 text-white p-1 rounded-full shadow-lg border border-white/10 select-none backdrop-blur-md opacity-25 hover:opacity-100 transition-opacity">
        <button
          onClick={() => setViewMode('pastel')}
          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] transition-all duration-200 ${
            viewMode === 'pastel'
              ? 'bg-[#d98ca8] text-white shadow-md'
              : 'text-[#9EA5A8] hover:text-[#EDE7DC]'
          }`}
        >
          Pastel
        </button>
        <button
          onClick={() => setViewMode('mohan')}
          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] transition-all duration-200 ${
            viewMode === 'mohan'
              ? 'bg-orange-600 text-white shadow-md'
              : 'text-[#9EA5A8] hover:text-[#EDE7DC]'
          }`}
        >
          Mohan Style
        </button>
        <button
          onClick={() => setViewMode('portal')}
          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] transition-all duration-200 ${
            viewMode === 'portal'
              ? 'bg-[#101317] text-[#EDE7DC] border border-[rgba(237,231,220,0.25)] shadow-md'
              : 'text-[#9EA5A8] hover:text-[#EDE7DC]'
          }`}
        >
          Portal
        </button>
      </div>

      {viewMode === 'pastel' && <SuraiyaPastelPortfolio />}
      {viewMode === 'mohan' && <MohanResume />}
      {viewMode === 'portal' && <PortalPortfolio />}
      {viewMode === 'editorial' && <EditorialPortfolio />}
      {viewMode === 'supertravel' && <SuperTravel />}
      {viewMode === '3d' && (
        <div className="relative w-full min-h-screen bg-[var(--color-bg)] selection:bg-[var(--color-primary)] selection:text-[var(--color-text)]">
          {/* z0: Fixed .layer-back with pointer-events: none */}
          <div className="layer-back">
            <HeroBack />
            <AboutBack />
            <WorkBack />
            <JourneyBack />
            <SkillsBack />
            <ContactBack />
          </div>

          {/* z1: Canvas Stage */}
          <Stage />

          {/* z2: Fixed .layer-front (front half of skills orbit) */}
          <div className="layer-front">
            <SkillsFront />
          </div>

          {/* z3: <main> containing the sections */}
          <main className="sections-container">
            <Hero />
            <About />
            <Work />
            <Journey />
            <Skills />
            <Awards />
            <Contact />
          </main>

          {/* z50 & z90: Chrome (HUD, Preloader, Cursor) */}
          <Chrome />
        </div>
      )}
    </div>
  );
};

export default App;
