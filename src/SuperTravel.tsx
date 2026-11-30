import React from 'react';
import { RevealUp } from './components/RevealUp';
import { Compass, Shield, Sparkles, ArrowRight, Anchor, Globe, MoveUpRight } from 'lucide-react';

export const SuperTravel: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fdf8f3] text-[#262626] font-spartan selection:bg-[#e4a4bd] selection:text-[#262626] overflow-x-hidden">
      {/* 1. FIXED TOP NAVIGATION (80px height, glassmorphism) */}
      <header className="fixed top-0 left-0 w-full h-[80px] z-50 nav-glass flex items-center justify-between px-6 md:px-12">
        {/* Brand Left */}
        <div className="flex items-center">
          <a
            href="#hero"
            className="text-xl md:text-2xl font-black tracking-tight text-[#262626] uppercase no-underline transition-opacity hover:opacity-80"
          >
            SUPER TRAVEL
          </a>
        </div>

        {/* Center Menu Items (10px uppercase tracking-widest 0.2em) */}
        <nav className="hidden md:flex items-center gap-8">
          {['Destinations', 'Experiences', 'Services', 'Portfolio', 'Journal'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#262626]/80 hover:text-[#262626] transition-colors duration-300 no-underline"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Far Right: Pill-shaped CTA Button (#e4a4bd background, #262626 text, 32px px, 12px py) */}
        <div className="flex items-center">
          <a
            href="#concierge"
            className="inline-flex items-center justify-center bg-[#e4a4bd] text-[#262626] text-[11px] font-black uppercase tracking-[0.2em] px-[32px] py-[12px] rounded-full transition-transform duration-300 hover:scale-105 active:scale-95 shadow-sm no-underline"
          >
            Inquire Concierge
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION (Full viewport height) */}
      <section
        id="hero"
        className="relative min-h-screen w-full pt-[100px] pb-16 px-6 md:px-12 flex flex-col justify-center"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-[1720px] mx-auto w-full">
          {/* Left Side (7 Cols): Massive Headline at 15vw font-size, line-height 0.8 */}
          <div className="lg:col-span-7 flex flex-col justify-center z-10">
            <RevealUp>
              <div className="label-utility text-[#e4a4bd] mb-6">
                [ EDITION VOL. XXIV • BESPOKE EXPEDITIONS ]
              </div>
            </RevealUp>

            <RevealUp delay={100}>
              <h1 className="heading-massive text-[#262626] tracking-tighter select-none">
                BEYOND
                <br />
                <span className="italic lowercase font-normal text-[#e4a4bd] tracking-normal inline-block pr-4">
                  curated
                </span>
                <br />
                HORIZONS.
              </h1>
            </RevealUp>

            <RevealUp delay={200}>
              <p className="text-xl md:text-2xl text-[#262626]/70 max-w-[34em] font-medium leading-snug mt-8 mb-8">
                Orchestrating unlisted private atolls, alpine sanctuaries, and diplomatic-grade
                expeditionary travel for those who view the globe as their personal estate.
              </p>
            </RevealUp>

            <RevealUp delay={300}>
              <div>
                <a href="#services" className="arrow-cta">
                  <span>Explore Privileged Access</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </RevealUp>
          </div>

          {/* Right Side (5 Cols): Large card with 24px border-radius, grayscale-to-color image */}
          <div className="lg:col-span-5 relative mt-12 lg:mt-0 flex items-center justify-center">
            <RevealUp delay={200} className="w-full">
              <div className="group relative w-full aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl bg-[#f5f0eb]">
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80"
                  alt="Super Travel Sanctuary"
                  className="w-full h-full object-cover img-luxury-hover"
                />
                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/40 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-8 left-8 right-8 text-white z-10">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#e4a4bd] block mb-1">
                    AMALFI SANCTUARY • PRIVATE COVE
                  </span>
                  <span className="text-xl font-bold uppercase tracking-tight">
                    Villa Bella Vista No. 04
                  </span>
                </div>
              </div>
            </RevealUp>

            {/* Special Component: Floating Concierge Badge */}
            {/* A 160px by 160px circle with background #e4a4bd and text #262626. Includes a 3xl font-size italic '01' and 8px font-size uppercase tracking-widest text. animation: bounce-slow 4s ease-in-out infinite; */}
            <div
              className="absolute -bottom-8 -left-8 md:-left-12 w-[160px] h-[160px] rounded-full bg-[#e4a4bd] text-[#262626] flex flex-col items-center justify-center z-20 shadow-xl select-none animate-bounce-slow"
              style={{
                boxShadow: '0 20px 40px -10px rgba(228, 164, 189, 0.45)',
              }}
            >
              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[#262626]/70 mb-1">
                RANK TIER
              </span>
              <span className="text-4xl italic font-black leading-none my-0.5">
                01
              </span>
              <span className="text-[8px] font-black uppercase tracking-[0.25em] text-center px-3 leading-tight mt-1 text-[#262626]">
                GLOBAL CONCIERGE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES GRID */}
      {/* Background #f5f0eb. Headline 8xl font-size. Below, a grid of 3 columns separated by 1px borders. Each card has 40px padding. On hover, background shifts from #fdf8f3 to #e4a4bd. Icons 4xl size, transitioning from #e4a4bd to #262626 on hover. */}
      <section id="services" className="bg-[#f5f0eb] py-28 px-6 md:px-12 w-full">
        <div className="max-w-[1720px] mx-auto">
          <RevealUp>
            <div className="label-utility text-[#e4a4bd] mb-4">
              [ PRIVILEGED DISPATCH & PROTOCOL ]
            </div>
          </RevealUp>

          <RevealUp delay={100}>
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#262626] leading-[0.85] mb-16">
              BESPOKE
              <br />
              SERVICES.
            </h2>
          </RevealUp>

          {/* 3 Column Grid separated by 1px borders */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#262626]/10 bg-[#262626]/10 gap-[1px]">
            {/* Card 1 */}
            <RevealUp delay={100} className="h-full">
              <div className="service-card h-full p-[40px] flex flex-col justify-between group">
                <div>
                  <div className="service-icon text-[#e4a4bd] text-5xl mb-8 luxury-transition">
                    <Compass className="w-12 h-12 stroke-[1.5]" />
                  </div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight text-[#262626] mb-4 leading-snug">
                    PRIVATE AVIATION &amp; MARITIME CHARTER
                  </h3>
                  <p className="text-sm text-[#262626]/80 leading-relaxed font-medium">
                    Direct supersonic and rotor-wing logistics to unlisted Mediterranean coves,
                    high-altitude Swiss helipads, and remote Arctic glacier airstrips with seamless
                    customs clearance.
                  </p>
                </div>

                <div className="pt-10 mt-6 border-t border-[#262626]/10 service-accent-border luxury-transition flex items-center justify-between text-[10px] font-black uppercase tracking-[0.25em]">
                  <span>MANIFEST NO. 881</span>
                  <MoveUpRight className="w-4 h-4" />
                </div>
              </div>
            </RevealUp>

            {/* Card 2 */}
            <RevealUp delay={200} className="h-full">
              <div className="service-card h-full p-[40px] flex flex-col justify-between group">
                <div>
                  <div className="service-icon text-[#e4a4bd] text-5xl mb-8 luxury-transition">
                    <Anchor className="w-12 h-12 stroke-[1.5]" />
                  </div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight text-[#262626] mb-4 leading-snug">
                    SANCTUARY ESTATE &amp; ATOLL ACCESS
                  </h3>
                  <p className="text-sm text-[#262626]/80 leading-relaxed font-medium">
                    Off-market historic villas, secluded alpine châteaux, and private Pacific
                    atolls reserved exclusively for our private membership circle with dedicated
                    sommeliers and culinary masters.
                  </p>
                </div>

                <div className="pt-10 mt-6 border-t border-[#262626]/10 service-accent-border luxury-transition flex items-center justify-between text-[10px] font-black uppercase tracking-[0.25em]">
                  <span>ESTATE NO. 402</span>
                  <MoveUpRight className="w-4 h-4" />
                </div>
              </div>
            </RevealUp>

            {/* Card 3 */}
            <RevealUp delay={300} className="h-full">
              <div className="service-card h-full p-[40px] flex flex-col justify-between group">
                <div>
                  <div className="service-icon text-[#e4a4bd] text-5xl mb-8 luxury-transition">
                    <Sparkles className="w-12 h-12 stroke-[1.5]" />
                  </div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight text-[#262626] mb-4 leading-snug">
                    EXPEDITIONARY VIP CONCIERGE
                  </h3>
                  <p className="text-sm text-[#262626]/80 leading-relaxed font-medium">
                    24/7 hyper-personalized on-ground protocol, private museum evening buyouts,
                    biologist-guided wilderness safaris, and diplomatic-level privacy protection.
                  </p>
                </div>

                <div className="pt-10 mt-6 border-t border-[#262626]/10 service-accent-border luxury-transition flex items-center justify-between text-[10px] font-black uppercase tracking-[0.25em]">
                  <span>ESCORT NO. 119</span>
                  <MoveUpRight className="w-4 h-4" />
                </div>
              </div>
            </RevealUp>
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO STAGGERED GRID */}
      {/* Two-column grid layout where every even item (right column) is offset downwards by 100px. Each item consists of a 3:4 aspect-ratio image with 16px border-radius. On hover, show centered 96px black circle with white 'View Case' text in 10px font. Below images: category label in 10px #e4a4bd bold tracking-widest, followed by 3xl title and tag metadata separated by bullet points. */}
      <section id="portfolio" className="py-32 px-6 md:px-12 max-w-[1720px] mx-auto w-full">
        <RevealUp>
          <div className="label-utility text-[#e4a4bd] mb-4">
            [ ARCHIVE OF PRIVATE COMMISSIONS ]
          </div>
        </RevealUp>

        <RevealUp delay={100}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#262626] leading-[0.85]">
              CURATED
              <br />
              PORTFOLIO.
            </h2>
            <p className="text-sm text-[#262626]/70 max-w-[28em] font-medium leading-relaxed mt-4 md:mt-0">
              A retrospective of bespoke journeys crafted across the seven continents,
              rendered in cinematic privacy.
            </p>
          </div>
        </RevealUp>

        {/* 2-Column Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Item 1 (Left Column) */}
          <RevealUp delay={100}>
            <div className="group cursor-pointer">
              <div className="relative aspect-[3/4] w-full rounded-[16px] overflow-hidden bg-[#f5f0eb]">
                <img
                  src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80"
                  alt="Amalfi Cliffside Villa"
                  className="w-full h-full object-cover img-luxury-hover"
                />
                {/* Centered 96px Black Circle Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-[96px] h-[96px] rounded-full bg-[#262626] text-white flex items-center justify-center text-[10px] font-black uppercase tracking-widest shadow-2xl transition-transform duration-500 group-hover:scale-100 scale-75">
                    View Case
                  </div>
                </div>
              </div>

              {/* Below Image Metadata */}
              <div className="mt-6">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#e4a4bd] block mb-2">
                  ARCHITECTURAL HIDEAWAY • MEDITERRANEAN
                </span>
                <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] leading-none mb-2">
                  Amalfi Cliffside Villa
                </h3>
                <div className="text-xs text-[#262626]/60 font-semibold uppercase tracking-wider flex items-center gap-2">
                  <span>Helipad Access</span>
                  <span>•</span>
                  <span>Private Cove</span>
                  <span>•</span>
                  <span>Sommelier Master</span>
                </div>
              </div>
            </div>
          </RevealUp>

          {/* Item 2 (Right Column - Offset downwards by 100px) */}
          <RevealUp delay={200} className="md:mt-[100px]">
            <div className="group cursor-pointer">
              <div className="relative aspect-[3/4] w-full rounded-[16px] overflow-hidden bg-[#f5f0eb]">
                <img
                  src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80"
                  alt="Kyoto Arashiyama Pavilion"
                  className="w-full h-full object-cover img-luxury-hover"
                />
                {/* Centered 96px Black Circle Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-[96px] h-[96px] rounded-full bg-[#262626] text-white flex items-center justify-center text-[10px] font-black uppercase tracking-widest shadow-2xl transition-transform duration-500 group-hover:scale-100 scale-75">
                    View Case
                  </div>
                </div>
              </div>

              {/* Below Image Metadata */}
              <div className="mt-6">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#e4a4bd] block mb-2">
                  ZEN MONASTERY SANCTUARY • JAPAN
                </span>
                <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] leading-none mb-2">
                  Kyoto Arashiyama Pavilion
                </h3>
                <div className="text-xs text-[#262626]/60 font-semibold uppercase tracking-wider flex items-center gap-2">
                  <span>Tea Masters</span>
                  <span>•</span>
                  <span>Heritage Garden</span>
                  <span>•</span>
                  <span>400-Year Estate</span>
                </div>
              </div>
            </div>
          </RevealUp>

          {/* Item 3 (Left Column) */}
          <RevealUp delay={100} className="mt-8 md:mt-0">
            <div className="group cursor-pointer">
              <div className="relative aspect-[3/4] w-full rounded-[16px] overflow-hidden bg-[#f5f0eb]">
                <img
                  src="https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1200&q=80"
                  alt="Svalbard Aurora Outpost"
                  className="w-full h-full object-cover img-luxury-hover"
                />
                {/* Centered 96px Black Circle Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-[96px] h-[96px] rounded-full bg-[#262626] text-white flex items-center justify-center text-[10px] font-black uppercase tracking-widest shadow-2xl transition-transform duration-500 group-hover:scale-100 scale-75">
                    View Case
                  </div>
                </div>
              </div>

              {/* Below Image Metadata */}
              <div className="mt-6">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#e4a4bd] block mb-2">
                  POLAR EXPEDITION • ARCTIC NORWAY
                </span>
                <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] leading-none mb-2">
                  Svalbard Aurora Outpost
                </h3>
                <div className="text-xs text-[#262626]/60 font-semibold uppercase tracking-wider flex items-center gap-2">
                  <span>Glacier Trekking</span>
                  <span>•</span>
                  <span>Geothermal Spa</span>
                  <span>•</span>
                  <span>Aurora Domes</span>
                </div>
              </div>
            </div>
          </RevealUp>

          {/* Item 4 (Right Column - Offset downwards by 100px) */}
          <RevealUp delay={200} className="mt-8 md:mt-[100px]">
            <div className="group cursor-pointer">
              <div className="relative aspect-[3/4] w-full rounded-[16px] overflow-hidden bg-[#f5f0eb]">
                <img
                  src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80"
                  alt="Serengeti Sky Reserve"
                  className="w-full h-full object-cover img-luxury-hover"
                />
                {/* Centered 96px Black Circle Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-[96px] h-[96px] rounded-full bg-[#262626] text-white flex items-center justify-center text-[10px] font-black uppercase tracking-widest shadow-2xl transition-transform duration-500 group-hover:scale-100 scale-75">
                    View Case
                  </div>
                </div>
              </div>

              {/* Below Image Metadata */}
              <div className="mt-6">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#e4a4bd] block mb-2">
                  PRIVATE CONSERVANCY • TANZANIA
                </span>
                <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] leading-none mb-2">
                  Serengeti Sky Reserve
                </h3>
                <div className="text-xs text-[#262626]/60 font-semibold uppercase tracking-wider flex items-center gap-2">
                  <span>Zero-Footprint</span>
                  <span>•</span>
                  <span>Bush Aviation</span>
                  <span>•</span>
                  <span>Biologist Guide</span>
                </div>
              </div>
            </div>
          </RevealUp>
        </div>
      </section>

      {/* 5. FOOTER */}
      {/* Background #f5f0eb. 12-column split: left 5 columns for brand logo and mission statement; right 7 columns split into 3 sub-columns for navigation, social, and locations. 10px bold uppercase headers with #e4a4bd color and an 8px offset underline. Bottom bar: thin 1px border, 9px font-size for copyright and legal links with #262626/30 color. */}
      <footer id="concierge" className="bg-[#f5f0eb] pt-24 pb-12 px-6 md:px-12 w-full mt-24">
        <div className="max-w-[1720px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20">
            {/* Left 5 Columns: Brand Logo & Mission Statement */}
            <div className="lg:col-span-5 flex flex-col justify-between pr-4">
              <div>
                <a
                  href="#hero"
                  className="text-3xl font-black tracking-tight text-[#262626] uppercase no-underline block mb-6"
                >
                  SUPER TRAVEL
                </a>
                <p className="text-base text-[#262626]/75 font-medium leading-relaxed max-w-[28em]">
                  We curate uncompromised luxury travel experiences for a discerning global clientele.
                  Every voyage is hand-crafted with architectural precision, sovereign privacy, and
                  unparalleled cultural intimacy.
                </p>
              </div>

              <div className="mt-10">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#e4a4bd] block mb-2">
                  MEMBERSHIP DISPATCH
                </span>
                <div className="flex items-center max-w-[360px]">
                  <input
                    type="email"
                    placeholder="ENTER EXECUTIVE EMAIL..."
                    className="w-full bg-transparent border-b-2 border-[#262626]/20 py-2 text-xs font-bold uppercase tracking-wider text-[#262626] placeholder-[#262626]/40 focus:outline-none focus:border-[#e4a4bd] transition-colors"
                  />
                  <button className="ml-3 text-xs font-black uppercase tracking-widest text-[#262626] hover:text-[#e4a4bd] transition-colors">
                    Join
                  </button>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Split into 3 Sub-columns (Navigation, Social, Locations) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {/* Sub-column 1: Navigation */}
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#e4a4bd] underline underline-offset-8 decoration-2 decoration-[#e4a4bd] mb-8">
                  DIRECTORY
                </h4>
                <ul className="space-y-4 list-none p-0 m-0">
                  {['Private Charters', 'Sanctuary Villas', 'Expedition Vessels', 'Culinary Residencies', 'Concierge Protocol'].map((item) => (
                    <li key={item}>
                      <a
                        href="#services"
                        className="text-xs font-bold uppercase tracking-wider text-[#262626]/80 hover:text-[#262626] transition-colors no-underline block"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sub-column 2: Locations */}
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#e4a4bd] underline underline-offset-8 decoration-2 decoration-[#e4a4bd] mb-8">
                  RESIDENCIES
                </h4>
                <ul className="space-y-4 list-none p-0 m-0 text-xs font-bold uppercase tracking-wider text-[#262626]/80">
                  <li>Mayfair • London</li>
                  <li>Place Vendôme • Paris</li>
                  <li>Ginza • Tokyo</li>
                  <li>St. Moritz • Switzerland</li>
                  <li>Beverly Hills • USA</li>
                </ul>
              </div>

              {/* Sub-column 3: Social & Press */}
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#e4a4bd] underline underline-offset-8 decoration-2 decoration-[#e4a4bd] mb-8">
                  COMMUNIQUE
                </h4>
                <ul className="space-y-4 list-none p-0 m-0">
                  {['Instagram Private', 'Editorial Journal', 'Financial Times Feature', 'Monocle Bureau', 'Sovereign Circle'].map((item) => (
                    <li key={item}>
                      <a
                        href="#hero"
                        className="text-xs font-bold uppercase tracking-wider text-[#262626]/80 hover:text-[#262626] transition-colors no-underline flex items-center justify-between"
                      >
                        <span>{item}</span>
                        <MoveUpRight className="w-3 h-3 text-[#e4a4bd]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Thin 1px border, 9px font-size for copyright and legal with #262626/30 color */}
          <div className="pt-8 border-t border-[#262626]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] font-bold uppercase tracking-[0.2em] text-[#262626]/40">
            <div>
              © {new Date().getFullYear()} SUPER TRAVEL S.A. ALL RIGHTS RESERVED.
            </div>

            <div className="flex items-center gap-6">
              <a href="#" className="text-[#262626]/40 hover:text-[#262626] transition-colors no-underline">
                PRIVACY DISPATCH
              </a>
              <span>•</span>
              <a href="#" className="text-[#262626]/40 hover:text-[#262626] transition-colors no-underline">
                TERMS OF PRIVILEGE
              </a>
              <span>•</span>
              <a href="#" className="text-[#262626]/40 hover:text-[#262626] transition-colors no-underline">
                SOVEREIGN ESCORT PROTOCOL
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
