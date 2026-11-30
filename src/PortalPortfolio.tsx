import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Mail,
  Phone,
  Github,
  Instagram,
  FileText,
  Maximize2,
  X,
  Layers,
  ChevronRight,
  ChevronLeft,
  Check,
  Award,
} from 'lucide-react';

interface ProjectCard {
  id: string;
  code: string;
  title: string;
  role: string;
  year: string;
  lede: string;
  details: string[];
  tech: string[];
  metrics: string;
  linkText: string;
  linkUrl: string;
  badgeAccent: 'amber' | 'teal';
}

const PROJECT_CARDS: ProjectCard[] = [
  {
    id: 'tracex',
    code: 'REL-01 / SYS',
    title: 'TraceX & Sentinel',
    role: 'Full-Stack Software Architecture',
    year: '2026',
    lede: 'Real-time distributed tracing and telemetry containment platform engineered with sub-10ms span propagation across microservices.',
    details: [
      'Engineered high-throughput FastAPI and PostgreSQL ingestion pipeline processing asynchronous telemetry events.',
      'Designed automated remediation rule engine with live dashboard metrics and instant alerting.',
      'Constructed scalable containerized architecture with zero telemetry packet drop during peak loads.',
    ],
    tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Python', 'AWS'],
    metrics: 'Sub-10ms trace propagation · 99.9% uptime',
    linkText: 'Explore Codebase',
    linkUrl: 'https://github.com/suraiyach7',
    badgeAccent: 'amber',
  },
  {
    id: 'jarvis',
    code: 'REL-02 / AGT',
    title: 'J.A.R.V.I.S. Voice Agent',
    role: 'Autonomous AI Systems Engineering',
    year: '2026',
    lede: 'Ultra-low latency speech-to-action intelligence platform delivering sub-250ms conversational response loops and multi-step tool execution.',
    details: [
      'Integrated Whisper speech-to-text with local streaming LLM inference and synthetic voice output.',
      'Orchestrated autonomous background workers capable of hands-free browser control and calendar automation.',
      'Architected resilient fallback modes guaranteeing sub-250ms turnarounds under varied network conditions.',
    ],
    tech: ['Python', 'Whisper STT', 'LLM Agents', 'WebRTC', 'ElevenLabs', 'Node.js'],
    metrics: '240ms voice-to-action · Sub-second latency',
    linkText: 'System Demo',
    linkUrl: 'https://github.com/suraiyach7',
    badgeAccent: 'teal',
  },
  {
    id: 'omnicatalog',
    code: 'REL-03 / COM',
    title: 'OmniCatalog Multi-Tenant',
    role: 'Product Architecture & Web Engineering',
    year: '2025',
    lede: 'Enterprise-grade multi-tenant e-commerce catalog featuring real-time faceted search and sub-50ms query responses across 10,000+ SKUs.',
    details: [
      'Constructed reactive client architecture in React 18 and TypeScript with instant debounced search indexing.',
      'Designed multi-tenant data schemas with scoped tenant isolation, custom branding overrides, and Redis caching.',
      'Improved product discovery conversion through algorithmic category sorting and zero layout shifts.',
    ],
    tech: ['React 18', 'TypeScript', 'Tailwind CSS', 'Redis', 'REST APIs', 'Node.js'],
    metrics: '<50ms search cache hit · 10,000+ indexed items',
    linkText: 'View Architecture',
    linkUrl: 'https://github.com/suraiyach7',
    badgeAccent: 'amber',
  },
  {
    id: 'audience',
    code: 'REL-04 / MKT',
    title: 'Audience & Growth Engine',
    role: 'Product Growth & Retention Strategy',
    year: '2024—2026',
    lede: 'Data-driven creator and developer distribution funnels delivering over 110,000 aggregate impressions and 2,000+ organic followers.',
    details: [
      'Executed systematic viral distribution frameworks analyzing reach velocity, retention cohorts, and drop-off points.',
      'Applied Udemy Product Management and Cambridge CIQ Digital Marketing frameworks to content iteration.',
      'Achieved average engagement rates of 14.8% through targeted visual storytelling and algorithmic hook testing.',
    ],
    tech: ['Growth Analytics', 'Retention Funnels', 'Content Operations', 'Meta Graph API'],
    metrics: '110,000+ views · 2,000+ community members',
    linkText: 'Visit @surrayaa_',
    linkUrl: 'https://instagram.com/surrayaa_',
    badgeAccent: 'teal',
  },
];

export const PortalPortfolio: React.FC = () => {
  // Navigation active section tracking
  const [activeNav, setActiveNav] = useState('portal');

  // Portal scroll progress (0.0 to 1.0)
  const heroWrapperRef = useRef<HTMLDivElement | null>(null);
  const [portalProgress, setPortalProgress] = useState(0);

  // Statement section scroll rotation for floating circle
  const [statementScrollDeg, setStatementScrollDeg] = useState(0);

  // Throwable Card Deck State
  const [deckIndex, setDeckIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isThrowing, setIsThrowing] = useState(false);
  const [throwDirection, setThrowDirection] = useState<'left' | 'right' | null>(null);
  const pointerStartRef = useRef({ x: 0, y: 0 });
  const cardElementRef = useRef<HTMLDivElement | null>(null);

  // Certificate Modal Lightbox
  const [selectedCert, setSelectedCert] = useState<{ title: string; image: string; credentialId: string; date: string } | null>(null);

  // Email Copy feedback
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Scroll tracking for Portal Hero and Statement elements
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // 1. Calculate Portal Progress
          if (heroWrapperRef.current) {
            const rect = heroWrapperRef.current.getBoundingClientRect();
            const totalScrollable = rect.height - window.innerHeight;
            if (totalScrollable > 0) {
              const currentOffset = -rect.top;
              const progress = Math.max(0, Math.min(1, currentOffset / totalScrollable));
              setPortalProgress(progress);
            }
          }

          // 2. Statement floating circular image rotation
          const statementEl = document.getElementById('statement');
          if (statementEl) {
            const sRect = statementEl.getBoundingClientRect();
            if (sRect.top < window.innerHeight && sRect.bottom > 0) {
              const deg = (window.innerHeight - sRect.top) * 0.12;
              setStatementScrollDeg(deg);
            }
          }

          // 3. Section spy for navigation
          const sections = ['portal', 'statement', 'releases', 'roster', 'dates', 'contact'];
          for (const s of sections) {
            const el = document.getElementById(s);
            if (el) {
              const r = el.getBoundingClientRect();
              if (r.top <= 200 && r.bottom >= 200) {
                setActiveNav(s);
                break;
              }
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Throwable Deck Pointer Handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isThrowing) return;
    setIsDragging(true);
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    if (cardElementRef.current) {
      cardElementRef.current.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isThrowing) return;
    const deltaX = e.clientX - pointerStartRef.current.x;
    const deltaY = e.clientY - pointerStartRef.current.y;
    setDragOffset({ x: deltaX, y: deltaY });
  };

  const throwCard = (direction: 'left' | 'right') => {
    setIsThrowing(true);
    setThrowDirection(direction);

    // Throw duration matching smooth release
    setTimeout(() => {
      setDeckIndex((prev) => (prev + 1) % PROJECT_CARDS.length);
      setDragOffset({ x: 0, y: 0 });
      setIsDragging(false);
      setIsThrowing(false);
      setThrowDirection(null);
    }, 450);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isThrowing) return;
    if (cardElementRef.current && cardElementRef.current.hasPointerCapture(e.pointerId)) {
      cardElementRef.current.releasePointerCapture(e.pointerId);
    }

    const threshold = 65; // ~10-15% of deck width
    if (dragOffset.x > threshold) {
      throwCard('right');
    } else if (dragOffset.x < -threshold) {
      throwCard('left');
    } else {
      // Snap back if threshold not met
      setDragOffset({ x: 0, y: 0 });
      setIsDragging(false);
    }
  };

  // Keyboard navigation for throwable deck
  const handleDeckKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      throwCard('right');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      throwCard('left');
    }
  };

  // Copy email utility
  const handleCopyEmail = () => {
    navigator.clipboard.writeText('suraiyach7@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  // Calculated portal transformations
  // Hero is 2.5 viewports. Progress runs 0 -> 1.
  // 1. Panels clear outward past 100% of their own width
  const panelTranslateLeft = -portalProgress * 105; // -0% to -105%
  const panelTranslateRight = portalProgress * 105; // 0% to +105%

  // 2. Title scaling UP by modest amount (1.0 -> 1.38x) while SIMULTANEOUSLY tightening letter-spacing (-0.02em -> -0.05em)
  const wordmarkScale = 1 + portalProgress * 0.38;
  const wordmarkTracking = -0.02 - portalProgress * 0.035; // from -0.02em to -0.055em
  // Halves travel to opposite edges
  const firstSpanTranslateX = -portalProgress * 26; // vw
  const lastSpanTranslateX = portalProgress * 26; // vw

  // 3. Hero image settles from slight overscale (1.18 -> 1.0)
  const imageScale = 1.18 - portalProgress * 0.18;

  // 4. Duotone wash blending amber (#E8913C) and teal (#2E6B72) overlay raising from 0 to 0.32
  const duotoneOpacity = portalProgress * 0.32;

  // 5. Two glowing accent dots travelling to opposite corners
  const dot1X = portalProgress * 42; // vw
  const dot1Y = -portalProgress * 36; // vh
  const dot2X = -portalProgress * 42; // vw
  const dot2Y = portalProgress * 36; // vh

  return (
    <div className="relative w-full min-h-screen bg-[#0A0C0E] text-[#EDE7DC] font-sora selection:bg-[#2E6B72] selection:text-[#EDE7DC] overflow-x-hidden">
      {/* =====================================================================
          SECTION 1: FIXED NAVIGATION (58px)
          Fixed 58px bar on translucent ground with 14px backdrop blur and bottom hairline.
          Wordmark with trailing period in amber, uppercase links at 10.5px turning amber on hover, one pill button.
          ===================================================================== */}
      <nav
        aria-label="Primary Navigation"
        className="fixed top-0 left-0 right-0 z-50 h-[58px] bg-[#0A0C0E]/85 backdrop-blur-[14px] border-b border-[rgba(237,231,220,0.13)] px-6 md:px-12 flex items-center justify-between"
      >
        {/* Left: Display Wordmark at 15px with trailing period in the amber */}
        <a
          href="#portal"
          className="font-syne text-[15px] font-extrabold tracking-[-0.02em] text-[#EDE7DC] flex items-center select-none"
        >
          SURAIYA C H<span className="text-[#E8913C] ml-[1px]">.</span>
        </a>

        {/* Center: Uppercase Links at 10.5px turning amber on hover */}
        <div className="hidden md:flex items-center space-x-8">
          <a
            href="#statement"
            className={`text-[10.5px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 ${
              activeNav === 'statement' ? 'text-[#E8913C]' : 'text-[#9EA5A8] hover:text-[#E8913C]'
            }`}
          >
            Statement
          </a>
          <a
            href="#releases"
            className={`text-[10.5px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 ${
              activeNav === 'releases' ? 'text-[#E8913C]' : 'text-[#9EA5A8] hover:text-[#E8913C]'
            }`}
          >
            Releases
          </a>
          <a
            href="#roster"
            className={`text-[10.5px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 ${
              activeNav === 'roster' ? 'text-[#E8913C]' : 'text-[#9EA5A8] hover:text-[#E8913C]'
            }`}
          >
            Roster
          </a>
          <a
            href="#dates"
            className={`text-[10.5px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 ${
              activeNav === 'dates' ? 'text-[#E8913C]' : 'text-[#9EA5A8] hover:text-[#E8913C]'
            }`}
          >
            Dates
          </a>
          <a
            href="#contact"
            className={`text-[10.5px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 ${
              activeNav === 'contact' ? 'text-[#E8913C]' : 'text-[#9EA5A8] hover:text-[#E8913C]'
            }`}
          >
            Contact
          </a>
        </div>

        {/* Right: Pill Button (Accents kept strictly to type/border, no filled accent background) */}
        <div className="flex items-center space-x-3">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 rounded-full border border-[rgba(237,231,220,0.25)] text-[#EDE7DC] hover:text-[#E8913C] hover:border-[#E8913C] text-[10.5px] font-semibold uppercase tracking-[0.15em] transition-all duration-200 flex items-center gap-1.5"
          >
            <FileText className="w-3 h-3 text-[#E8913C]" />
            <span>Resume PDF</span>
          </a>
        </div>
      </nav>

      {/* =====================================================================
          SECTION 2: PORTAL HERO (~2.5 Viewports)
          Sticky full-height stage. Back to front:
          1. Full bleed image starting somewhat overscaled
          2. Duotone wash blending amber (#E8913C) and teal (#2E6B72) at mix-blend-mode overlay
          3. Radial veil darkening the edges
          4. TWO solid panels meeting in the middle, parting outward on scroll
          5. Two small glowing accent dots traveling to opposite corners
          6. The wordmark on top, split into two spans, scaling up, tracking tightening, traveling outward
          7. Corner metadata pinned to top and bottom edges
          ===================================================================== */}
      <div
        id="portal"
        ref={heroWrapperRef}
        className="relative w-full h-[250vh] bg-[#0A0C0E]"
      >
        {/* Sticky Stage: 100vh, overflow hidden, isolation isolate */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center select-none" style={{ isolation: 'isolate' }}>
          {/* Layer 1: Full-bleed Hero Photography (Starts overscaled, settles to 1) */}
          <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
            <img
              src="/suraiya_3d_widescreen.jpg"
              alt="Suraiya C H — 3D Character Portrait"
              className="w-full h-full object-cover object-center will-change-transform"
              style={{
                transform: `scale(${imageScale})`,
                transition: 'transform 0.05s ease-out',
              }}
            />
          </div>

          {/* Layer 2: Duotone Wash blending Amber (#E8913C) and Teal (#2E6B72) overlay */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(232, 145, 60, 0.85) 0%, rgba(46, 107, 114, 0.85) 100%)',
              mixBlendMode: 'overlay',
              opacity: duotoneOpacity,
              transition: 'opacity 0.05s ease-out',
            }}
          />

          {/* Layer 3: Radial Veil darkening the edges */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(10, 12, 14, 0.05) 30%, rgba(10, 12, 14, 0.92) 88%)',
            }}
          />

          {/* Layer 4: TWO Solid Panels (Begin closed meeting in middle, part outward on scroll) */}
          {/* Left Solid Panel */}
          <div
            className="absolute top-0 bottom-0 left-0 w-[51vw] bg-[#0A0C0E] z-10 pointer-events-none will-change-transform border-r border-[rgba(237,231,220,0.06)]"
            style={{
              transform: `translateX(${panelTranslateLeft}%)`,
              transition: 'transform 0.05s ease-out',
            }}
          />
          {/* Right Solid Panel */}
          <div
            className="absolute top-0 bottom-0 right-0 w-[51vw] bg-[#0A0C0E] z-10 pointer-events-none will-change-transform border-l border-[rgba(237,231,220,0.06)]"
            style={{
              transform: `translateX(${panelTranslateRight}%)`,
              transition: 'transform 0.05s ease-out',
            }}
          />

          {/* Layer 5: Two glowing accent dots at the centre travelling toward opposite corners */}
          {/* Dot 1: Amber dot travelling toward top-right */}
          <div
            className="absolute w-2.5 h-2.5 rounded-full z-20 pointer-events-none will-change-transform"
            style={{
              backgroundColor: '#E8913C',
              boxShadow: '0 0 10px #E8913C',
              transform: `translate(${dot1X}vw, ${dot1Y}vh)`,
              transition: 'transform 0.05s ease-out',
            }}
          />
          {/* Dot 2: Teal dot travelling toward bottom-left */}
          <div
            className="absolute w-2.5 h-2.5 rounded-full z-20 pointer-events-none will-change-transform"
            style={{
              backgroundColor: '#2E6B72',
              boxShadow: '0 0 10px #2E6B72',
              transform: `translate(${dot2X}vw, ${dot2Y}vh)`,
              transition: 'transform 0.05s ease-out',
            }}
          />

          {/* Layer 6: Portal Title Wordmark on top
              The wordmark grows while its tracking tightens and its halves separate to opposite edges */}
          <div
            className="relative z-30 pointer-events-none flex items-center justify-center font-syne font-extrabold uppercase text-[#EDE7DC] will-change-transform"
            style={{
              fontSize: 'clamp(42px, 8.5vw, 130px)',
              lineHeight: 0.9,
              letterSpacing: `${wordmarkTracking}em`,
              transform: `scale(${wordmarkScale})`,
              transition: 'transform 0.05s ease-out, letter-spacing 0.05s ease-out',
            }}
          >
            <span
              className="inline-block will-change-transform text-right pr-2 md:pr-4"
              style={{
                transform: `translateX(${firstSpanTranslateX}vw)`,
                transition: 'transform 0.05s ease-out',
              }}
            >
              SURAIYA
            </span>
            <span
              className="inline-block will-change-transform text-left pl-2 md:pr-4"
              style={{
                transform: `translateX(${lastSpanTranslateX}vw)`,
                transition: 'transform 0.05s ease-out',
              }}
            >
              C H
            </span>
          </div>

          {/* Layer 7: Corner Metadata pinned to edges */}
          {/* Top Left */}
          <div className="absolute top-20 left-6 md:left-12 z-30 pointer-events-none text-[10.5px] uppercase tracking-[0.15em] text-[#9EA5A8] font-sora">
            <span className="block text-[#EDE7DC] font-semibold">CATALOGUE / 2026</span>
            <span className="text-[#6C7378]">PORTAL VOL. 01</span>
          </div>

          {/* Top Right */}
          <div className="absolute top-20 right-6 md:right-12 z-30 pointer-events-none text-right text-[10.5px] uppercase tracking-[0.15em] text-[#9EA5A8] font-sora">
            <span className="block text-[#EDE7DC] font-semibold">BENGALURU, INDIA</span>
            <span className="text-[#6C7378]">12.9716° N · 77.5946° E</span>
          </div>

          {/* Bottom Left */}
          <div className="absolute bottom-8 left-6 md:left-12 z-30 pointer-events-none text-[10.5px] uppercase tracking-[0.15em] text-[#9EA5A8] font-sora">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8913C]" />
              <span className="text-[#EDE7DC] font-semibold">PRODUCT MANAGEMENT</span>
            </div>
            <div className="flex items-center space-x-2 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E6B72]" />
              <span className="text-[#6C7378]">FULL-STACK SOFTWARE ENG</span>
            </div>
          </div>

          {/* Bottom Right */}
          <div className="absolute bottom-8 right-6 md:right-12 z-30 pointer-events-none text-right text-[10.5px] uppercase tracking-[0.15em] font-sora">
            <span className="text-[#9EA5A8] block">SCROLL TO UNCOVER</span>
            <span className="text-[#E8913C] font-semibold">
              {Math.round(portalProgress * 100)}% OPEN
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SECTION 3: STATEMENT FOLD
          Full-height section holding a small uppercase label, a statement at
          clamp(24px,3.6vw,52px) over about 22ch with one phrase in the amber,
          an outlined index numeral using -webkit-text-stroke with a transparent fill,
          and a circular image floating off the right edge at reduced opacity that drifts and rotates on scroll.
          ===================================================================== */}
      <section
        id="statement"
        className="relative min-h-screen py-32 md:py-40 px-6 md:px-16 flex items-center bg-[#0A0C0E] border-t border-[rgba(237,231,220,0.13)] overflow-hidden"
      >
        {/* Outlined Index Numeral behind the text: -webkit-text-stroke transparent fill */}
        <div
          aria-hidden="true"
          className="absolute -top-10 left-4 md:left-10 text-[20vw] font-syne font-extrabold stroke-numeral select-none pointer-events-none z-0 leading-none"
        >
          01
        </div>

        {/* Floating Circular Image off the right edge: drifts and rotates on scroll */}
        <div
          aria-hidden="true"
          className="absolute -right-24 md:-right-16 top-1/2 -translate-y-1/2 w-80 h-80 md:w-[480px] md:h-[480px] rounded-full overflow-hidden opacity-30 pointer-events-none border border-[rgba(237,231,220,0.15)] z-0 hidden sm:block will-change-transform"
          style={{
            transform: `translateY(-50%) rotate(${statementScrollDeg}deg)`,
            transition: 'transform 0.1s linear',
          }}
        >
          <img
            src="/suraiya_3d_portrait.jpg"
            alt=""
            className="w-full h-full object-cover grayscale contrast-125"
          />
          <div className="absolute inset-0 rounded-full border-2 border-[rgba(237,231,220,0.1)]" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-4xl">
          {/* Small uppercase label */}
          <div className="flex items-center space-x-3 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#E8913C]" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#9EA5A8]">
              (01) STATEMENT OF INTENT
            </span>
            <span className="text-[10.5px] text-[#6C7378] tracking-[0.15em]">/ PERSPECTIVE</span>
          </div>

          {/* Statement at clamp(24px, 3.6vw, 52px) over about 22ch with one phrase in amber */}
          <h2
            className="font-syne font-bold text-[#EDE7DC] leading-[1.08] tracking-[-0.025em] mb-12"
            style={{
              fontSize: 'clamp(24px, 3.6vw, 52px)',
              maxWidth: '24ch',
            }}
          >
            Engineering scalable digital systems where algorithmic precision converges with{' '}
            <span className="text-[#E8913C] font-extrabold">relentless product empathy</span>.
          </h2>

          {/* Editorial Paragraphs in Secondary Ink (#9EA5A8) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[14px] leading-relaxed text-[#9EA5A8] border-t border-[rgba(237,231,220,0.13)] pt-8">
            <div>
              <p className="mb-4">
                Currently pursuing a Bachelor of Engineering in Computer Science at BMS Institute of
                Technology & Management (BMSIT&M, 3rd year). Combining modern software architecture
                with rigorous product discovery cycles.
              </p>
              <p>
                Formally certified in Product Management (Udemy 30.5-hour Masterclass, completed Sept. 5, 2026)
                and Executive Digital Marketing (UniAthena & Cambridge International Qualifications, Sept. 13, 2026).
              </p>
            </div>
            <div>
              <p className="mb-4">
                Proven track record across full-stack engineering, real-time distributed telemetry,
                and high-engagement social distribution—scaling a creator channel to 2,000+ followers
                and 110,000+ impressions.
              </p>
              <div className="flex items-center space-x-6 pt-2 text-[11px] uppercase tracking-[0.15em]">
                <div>
                  <span className="block text-[#EDE7DC] font-syne font-bold text-lg">30.5 HRS</span>
                  <span className="text-[#6C7378]">PM Certified</span>
                </div>
                <div className="w-[1px] h-8 bg-[rgba(237,231,220,0.13)]" />
                <div>
                  <span className="block text-[#EDE7DC] font-syne font-bold text-lg">110K+</span>
                  <span className="text-[#6C7378]">Total Impressions</span>
                </div>
                <div className="w-[1px] h-8 bg-[rgba(237,231,220,0.13)]" />
                <div>
                  <span className="block text-[#EDE7DC] font-syne font-bold text-lg">CSE '28</span>
                  <span className="text-[#6C7378]">BMSIT&M</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: RELEASES (THROWABLE CARD DECK)
          Two columns: a headline, a lede and two buttons on one side;
          the deck on the other, square, with a hint line and progress dots beneath it.
          Drop shadow allowed on deck cards.
          ===================================================================== */}
      <section
        id="releases"
        className="relative min-h-screen py-32 px-6 md:px-16 bg-[#0A0C0E] border-t border-[rgba(237,231,220,0.13)] flex items-center"
      >
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Headline, lede, two buttons */}
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-3 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#2E6B72]" />
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#9EA5A8]">
                (02) CATALOGUE / RELEASES
              </span>
            </div>

            <h2 className="font-syne text-[36px] md:text-[54px] font-extrabold text-[#EDE7DC] leading-[1.02] tracking-[-0.03em] mb-6">
              ENGINEERED BUILDS &amp; CASE RELEASES.
            </h2>

            <p className="text-[14px] leading-relaxed text-[#9EA5A8] mb-8 max-w-md">
              A curated archive of production software builds, autonomous AI systems, and product
              distribution frameworks. Each sleeve represents verified technical execution and metrics.
            </p>

            {/* Two Buttons at the side (Kept strictly to type, dot or rule per the spec) */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="https://github.com/suraiyach7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-6 py-3 border border-[rgba(237,231,220,0.25)] text-[#EDE7DC] hover:text-[#E8913C] hover:border-[#E8913C] text-[11px] font-semibold uppercase tracking-[0.15em] transition-all duration-200"
              >
                <span>Explore GitHub</span>
                <ArrowRight className="w-3.5 h-3.5 ml-3" />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-6 py-3 border border-[rgba(237,231,220,0.25)] text-[#EDE7DC] hover:text-[#2E6B72] hover:border-[#2E6B72] text-[11px] font-semibold uppercase tracking-[0.15em] transition-all duration-200"
              >
                <span>Verified CV</span>
                <FileText className="w-3.5 h-3.5 ml-3" />
              </a>
            </div>

            {/* Deck Controls (Flick next / prev) */}
            <div className="flex items-center space-x-3 text-[11px] text-[#6C7378] uppercase tracking-[0.15em]">
              <button
                onClick={() => throwCard('left')}
                className="p-2 border border-[rgba(237,231,220,0.13)] hover:border-[#E8913C] hover:text-[#E8913C] transition-colors"
                aria-label="Previous Release"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => throwCard('right')}
                className="p-2 border border-[rgba(237,231,220,0.13)] hover:border-[#E8913C] hover:text-[#E8913C] transition-colors"
                aria-label="Next Release"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="ml-2 font-mono text-[10.5px]">
                {deckIndex + 1} OF {PROJECT_CARDS.length}
              </span>
            </div>
          </div>

          {/* Right Column: Square Throwable Card Deck */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* The Deck Container: Square, touch-action: pan-y, tabindex 0 */}
            <div
              tabIndex={0}
              onKeyDown={handleDeckKeyDown}
              role="region"
              aria-label="Throwable project catalogue deck"
              className="relative w-full max-w-[480px] aspect-square focus:outline-none focus:ring-1 focus:ring-[#E8913C]/40 select-none cursor-grab active:cursor-grabbing"
              style={{ touchAction: 'pan-y' }}
            >
              {PROJECT_CARDS.map((project, index) => {
                // Calculate position relative to active card
                const relativeIndex = (index - deckIndex + PROJECT_CARDS.length) % PROJECT_CARDS.length;

                // Only render the top 3 cards in the physical stack
                if (relativeIndex > 2) return null;

                const isTop = relativeIndex === 0;

                // Stack offsets
                let translateX = 0;
                let translateY = 0;
                let rotateDeg = 0;
                let scale = 1;
                let zIndex = 30;

                if (isTop) {
                  zIndex = 30;
                  if (isDragging) {
                    translateX = dragOffset.x;
                    translateY = dragOffset.y * 0.3;
                    rotateDeg = dragOffset.x * 0.05;
                    scale = 1.02;
                  } else if (isThrowing) {
                    translateX = throwDirection === 'right' ? 600 : -600;
                    translateY = -30;
                    rotateDeg = throwDirection === 'right' ? 24 : -24;
                    scale = 0.95;
                  }
                } else if (relativeIndex === 1) {
                  zIndex = 20;
                  translateX = 12;
                  translateY = 14;
                  rotateDeg = -2;
                  scale = 0.95;
                } else if (relativeIndex === 2) {
                  zIndex = 10;
                  translateX = 24;
                  translateY = 28;
                  rotateDeg = 3;
                  scale = 0.90;
                }

                return (
                  <div
                    key={project.id}
                    ref={isTop ? cardElementRef : null}
                    onPointerDown={isTop ? handlePointerDown : undefined}
                    onPointerMove={isTop ? handlePointerMove : undefined}
                    onPointerUp={isTop ? handlePointerUp : undefined}
                    onPointerCancel={isTop ? handlePointerUp : undefined}
                    className={`absolute inset-0 w-full h-full p-8 md:p-10 flex flex-col justify-between bg-[#101317] border border-[rgba(237,231,220,0.18)] shadow-2xl shadow-black/90 transition-transform ${
                      isDragging ? 'duration-0' : 'duration-300 ease-out'
                    }`}
                    style={{
                      zIndex,
                      transform: `translate(${translateX}px, ${translateY}px) rotate(${rotateDeg}deg) scale(${scale})`,
                      willChange: 'transform',
                    }}
                  >
                    {/* Card Top: Code & Accent Dot */}
                    <div>
                      <div className="flex items-center justify-between border-b border-[rgba(237,231,220,0.13)] pb-4 mb-6">
                        <div className="flex items-center space-x-2">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              project.badgeAccent === 'amber' ? 'bg-[#E8913C]' : 'bg-[#2E6B72]'
                            }`}
                          />
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#EDE7DC]">
                            {project.code}
                          </span>
                        </div>
                        <span className="font-syne text-[11px] font-bold text-[#6C7378]">
                          {project.year}
                        </span>
                      </div>

                      {/* Title & Role */}
                      <h3 className="font-syne text-[26px] md:text-[30px] font-extrabold text-[#EDE7DC] leading-tight tracking-[-0.02em] mb-1">
                        {project.title}
                      </h3>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#E8913C] font-semibold mb-5">
                        {project.role}
                      </p>

                      {/* Lede */}
                      <p className="text-[13px] leading-relaxed text-[#9EA5A8] mb-6">
                        {project.lede}
                      </p>

                      {/* Bullets */}
                      <ul className="space-y-2 mb-6 hidden sm:block">
                        {project.details.slice(0, 2).map((b, i) => (
                          <li key={i} className="flex items-start text-[12px] text-[#EDE7DC]/80">
                            <span className="text-[#2E6B72] mr-2">›</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Card Bottom: Tech Stack & Metric */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-5 border-t border-[rgba(237,231,220,0.13)] pt-4">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 border border-[rgba(237,231,220,0.1)] text-[#9EA5A8] text-[9.5px] font-mono uppercase tracking-wider"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-mono text-[#E8913C] tracking-wide">
                          {project.metrics}
                        </span>
                        <a
                          href={project.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-[#EDE7DC] hover:text-[#E8913C] transition-colors"
                        >
                          <span className="uppercase tracking-[0.12em] font-semibold mr-1.5 text-[10px]">
                            {project.linkText}
                          </span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Hint Line beneath deck */}
            <p className="mt-8 text-[10.5px] uppercase tracking-[0.18em] text-[#6C7378] text-center font-mono">
              DRAG OR FLICK CARD TO THROW · ARROW KEYS TO CYCLE
            </p>

            {/* Progress Dots beneath deck */}
            <div className="flex items-center space-x-2.5 mt-3">
              {PROJECT_CARDS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setDeckIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    i === deckIndex
                      ? 'bg-[#E8913C] scale-125'
                      : 'border border-[rgba(237,231,220,0.25)] hover:border-[#EDE7DC]'
                  }`}
                  aria-label={`Jump to release ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: ROSTER AND DATES
          Part A: Hairline-ruled rows carrying a small uppercase accent label,
          a display-face name and a right-aligned count.
          Part B: Table with uppercase headers over a hairline, a display-face first column
          and neutral metadata columns, collapsing to a two-column grid per row on narrow screens.
          ===================================================================== */}
      <section
        id="roster"
        className="relative py-32 px-6 md:px-16 bg-[#0A0C0E] border-t border-[rgba(237,231,220,0.13)]"
      >
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center space-x-3 mb-10">
            <span className="w-2 h-2 rounded-full bg-[#E8913C]" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#9EA5A8]">
              (03) ROSTER / DISCIPLINES
            </span>
          </div>

          <h2 className="font-syne text-[36px] md:text-[50px] font-extrabold text-[#EDE7DC] leading-none tracking-[-0.03em] mb-14">
            CORE DISCIPLINARY ROSTER.
          </h2>

          {/* Hairline-Ruled Rows */}
          <div className="border-t border-[rgba(237,231,220,0.13)] mb-28">
            {/* Row 1 */}
            <div className="border-b border-[rgba(237,231,220,0.13)] py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 group hover:bg-[#101317]/50 transition-colors px-2">
              <div className="flex items-center space-x-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E8913C]">
                  DISC-01
                </span>
                <h3 className="font-syne text-[22px] md:text-[28px] font-bold text-[#EDE7DC] tracking-tight group-hover:text-[#E8913C] transition-colors">
                  PRODUCT MANAGEMENT &amp; ROADMAPPING
                </h3>
              </div>
              <div className="text-left md:text-right font-mono text-[11px] uppercase tracking-[0.15em] text-[#9EA5A8]">
                <span>30.5 HRS MASTERCLASS · AGLE &amp; METRICS</span>
              </div>
            </div>

            {/* Row 2 */}
            <div className="border-b border-[rgba(237,231,220,0.13)] py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 group hover:bg-[#101317]/50 transition-colors px-2">
              <div className="flex items-center space-x-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#2E6B72]">
                  DISC-02
                </span>
                <h3 className="font-syne text-[22px] md:text-[28px] font-bold text-[#EDE7DC] tracking-tight group-hover:text-[#2E6B72] transition-colors">
                  FULL-STACK DISTRIBUTED SOFTWARE ENG
                </h3>
              </div>
              <div className="text-left md:text-right font-mono text-[11px] uppercase tracking-[0.15em] text-[#9EA5A8]">
                <span>03 ARCHITECTED SYSTEMS · FASTAPI &amp; REACT</span>
              </div>
            </div>

            {/* Row 3 */}
            <div className="border-b border-[rgba(237,231,220,0.13)] py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 group hover:bg-[#101317]/50 transition-colors px-2">
              <div className="flex items-center space-x-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E8913C]">
                  DISC-03
                </span>
                <h3 className="font-syne text-[22px] md:text-[28px] font-bold text-[#EDE7DC] tracking-tight group-hover:text-[#E8913C] transition-colors">
                  COMMUNITY RETENTION &amp; AUDIENCE ACQUISITION
                </h3>
              </div>
              <div className="text-left md:text-right font-mono text-[11px] uppercase tracking-[0.15em] text-[#9EA5A8]">
                <span>110,000+ VIEWS · 2,000+ AUDIENCE COHORT</span>
              </div>
            </div>

            {/* Row 4 */}
            <div className="border-b border-[rgba(237,231,220,0.13)] py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 group hover:bg-[#101317]/50 transition-colors px-2">
              <div className="flex items-center space-x-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#2E6B72]">
                  DISC-04
                </span>
                <h3 className="font-syne text-[22px] md:text-[28px] font-bold text-[#EDE7DC] tracking-tight group-hover:text-[#2E6B72] transition-colors">
                  COMMUNICATION, TOASTMASTERS &amp; ATHLETICS
                </h3>
              </div>
              <div className="text-left md:text-right font-mono text-[11px] uppercase tracking-[0.15em] text-[#9EA5A8]">
                <span>VP PUBLIC RELATIONS · NATIONAL GOLD MEDAL</span>
              </div>
            </div>
          </div>

          {/* =====================================================================
              PART B: DATES TABLE
              Table with uppercase headers over a hairline, a display-face first column
              and neutral metadata columns, collapsing to a two-column grid per row on narrow screens.
              ===================================================================== */}
          <div id="dates" className="pt-8">
            <div className="flex items-center space-x-3 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#2E6B72]" />
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#9EA5A8]">
                (04) CHRONOLOGY / VERIFIED DATES
              </span>
            </div>

            <h2 className="font-syne text-[36px] md:text-[50px] font-extrabold text-[#EDE7DC] leading-none tracking-[-0.03em] mb-12">
              TIMELINE &amp; CREDENTIAL ARCHIVE.
            </h2>

            {/* Table Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 border-b border-[rgba(237,231,220,0.13)] pb-3 text-[10.5px] uppercase tracking-[0.15em] text-[#6C7378] font-mono">
              <div className="col-span-3">DATE / PERIOD</div>
              <div className="col-span-4">ENGAGEMENT / INSTITUTION</div>
              <div className="col-span-3">ROLE &amp; SCOPE</div>
              <div className="col-span-2 text-right">CREDENTIAL / ACTION</div>
            </div>

            {/* Row 1: Udemy Product Management (Updated: Sept 5, 2026) */}
            <div className="border-b border-[rgba(237,231,220,0.13)] py-5 grid grid-cols-2 md:grid-cols-12 gap-4 items-center hover:bg-[#101317]/50 transition-colors px-1">
              <div className="col-span-2 md:col-span-3 font-syne font-bold text-[#EDE7DC] text-[15px] tracking-tight">
                SEPT 05, 2026
              </div>
              <div className="col-span-2 md:col-span-4">
                <span className="block text-[13px] font-semibold text-[#EDE7DC]">
                  Udemy Masterclass
                </span>
                <span className="text-[11px] text-[#9EA5A8]">
                  The Product Management Masterclass (30.5 Hours)
                </span>
              </div>
              <div className="col-span-2 md:col-span-3 text-[12px] text-[#9EA5A8]">
                Agile, Scrum, user personas, PRDs &amp; growth metrics
              </div>
              <div className="col-span-2 text-left md:text-right">
                <button
                  onClick={() =>
                    setSelectedCert({
                      title: 'The Product Management Masterclass',
                      image: '/certificates/udemy_pm_certificate.jpg',
                      credentialId: 'UC-3b56a42a-a006-4447-b8f9-4673322ecf2c',
                      date: 'September 5, 2026',
                    })
                  }
                  className="inline-flex items-center space-x-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#E8913C] hover:underline"
                >
                  <Award className="w-3.5 h-3.5 text-[#E8913C]" />
                  <span>Inspect Cert</span>
                </button>
              </div>
            </div>

            {/* Row 2: UniAthena & Cambridge CIQ Digital Marketing (Sept 13, 2026) */}
            <div className="border-b border-[rgba(237,231,220,0.13)] py-5 grid grid-cols-2 md:grid-cols-12 gap-4 items-center hover:bg-[#101317]/50 transition-colors px-1">
              <div className="col-span-2 md:col-span-3 font-syne font-bold text-[#EDE7DC] text-[15px] tracking-tight">
                SEPT 13, 2026
              </div>
              <div className="col-span-2 md:col-span-4">
                <span className="block text-[13px] font-semibold text-[#EDE7DC]">
                  UniAthena &amp; Cambridge CIQ
                </span>
                <span className="text-[11px] text-[#9EA5A8]">
                  Executive Diploma in Digital Marketing
                </span>
              </div>
              <div className="col-span-2 md:col-span-3 text-[12px] text-[#9EA5A8]">
                Cambridge International Qualifications (UK) verified
              </div>
              <div className="col-span-2 text-left md:text-right">
                <button
                  onClick={() =>
                    setSelectedCert({
                      title: 'Executive Diploma in Digital Marketing',
                      image: '/certificates/uniathena_marketing_certificate.jpg',
                      credentialId: 'CIQ-ATHENA-MKT-2026',
                      date: 'September 13, 2026',
                    })
                  }
                  className="inline-flex items-center space-x-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#2E6B72] hover:underline"
                >
                  <Award className="w-3.5 h-3.5 text-[#2E6B72]" />
                  <span>Inspect Cert</span>
                </button>
              </div>
            </div>

            {/* Row 3: BMSIT&M Undergrad CSE */}
            <div className="border-b border-[rgba(237,231,220,0.13)] py-5 grid grid-cols-2 md:grid-cols-12 gap-4 items-center hover:bg-[#101317]/50 transition-colors px-1">
              <div className="col-span-2 md:col-span-3 font-syne font-bold text-[#EDE7DC] text-[15px] tracking-tight">
                2024 — PRESENT
              </div>
              <div className="col-span-2 md:col-span-4">
                <span className="block text-[13px] font-semibold text-[#EDE7DC]">
                  BMSIT&amp;M Bengaluru
                </span>
                <span className="text-[11px] text-[#9EA5A8]">
                  B.E. Computer Science &amp; Engineering (3rd Year)
                </span>
              </div>
              <div className="col-span-2 md:col-span-3 text-[12px] text-[#9EA5A8]">
                Data structures, distributed systems, algorithms &amp; networks
              </div>
              <div className="col-span-2 text-left md:text-right font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#9EA5A8]">
                Enrolled (2028)
              </div>
            </div>

            {/* Row 4: Creator & Content Operations */}
            <div className="border-b border-[rgba(237,231,220,0.13)] py-5 grid grid-cols-2 md:grid-cols-12 gap-4 items-center hover:bg-[#101317]/50 transition-colors px-1">
              <div className="col-span-2 md:col-span-3 font-syne font-bold text-[#EDE7DC] text-[15px] tracking-tight">
                2024 — PRESENT
              </div>
              <div className="col-span-2 md:col-span-4">
                <span className="block text-[13px] font-semibold text-[#EDE7DC]">
                  Digital Content &amp; Media Channel
                </span>
                <span className="text-[11px] text-[#9EA5A8]">
                  Instagram Creator Ecosystem (@surrayaa_)
                </span>
              </div>
              <div className="col-span-2 md:col-span-3 text-[12px] text-[#9EA5A8]">
                Growth funnels, audience acquisition, 110K+ impressions
              </div>
              <div className="col-span-2 text-left md:text-right">
                <a
                  href="https://instagram.com/surrayaa_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#E8913C] hover:underline"
                >
                  <span>@surrayaa_</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Row 5: Toastmasters VP Public Relations */}
            <div className="border-b border-[rgba(237,231,220,0.13)] py-5 grid grid-cols-2 md:grid-cols-12 gap-4 items-center hover:bg-[#101317]/50 transition-colors px-1">
              <div className="col-span-2 md:col-span-3 font-syne font-bold text-[#EDE7DC] text-[15px] tracking-tight">
                2023 — 2024
              </div>
              <div className="col-span-2 md:col-span-4">
                <span className="block text-[13px] font-semibold text-[#EDE7DC]">
                  Toastmasters International
                </span>
                <span className="text-[11px] text-[#9EA5A8]">
                  Collegiate Chapter Executive Committee
                </span>
              </div>
              <div className="col-span-2 md:col-span-3 text-[12px] text-[#9EA5A8]">
                VP Public Relations, keynote leadership &amp; public speaking
              </div>
              <div className="col-span-2 text-left md:text-right font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#9EA5A8]">
                Honorable Service
              </div>
            </div>

            {/* Row 6: National Tug of War Championship */}
            <div className="border-b border-[rgba(237,231,220,0.13)] py-5 grid grid-cols-2 md:grid-cols-12 gap-4 items-center hover:bg-[#101317]/50 transition-colors px-1">
              <div className="col-span-2 md:col-span-3 font-syne font-bold text-[#EDE7DC] text-[15px] tracking-tight">
                2023
              </div>
              <div className="col-span-2 md:col-span-4">
                <span className="block text-[13px] font-semibold text-[#EDE7DC]">
                  National Tug of War Championship
                </span>
                <span className="text-[11px] text-[#9EA5A8]">
                  State Representation (Karnataka)
                </span>
              </div>
              <div className="col-span-2 md:col-span-3 text-[12px] text-[#9EA5A8]">
                Team Captain, national athletic championship victory
              </div>
              <div className="col-span-2 text-left md:text-right font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#E8913C] font-semibold">
                Gold Medalist
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: CLOSE
          A short headline, a fine-print line, two buttons at the opposite edge,
          a hairline footer strip, then the wordmark full width, translated down slightly
          so the page edge crops it.
          ===================================================================== */}
      <footer
        id="contact"
        className="relative pt-32 pb-0 bg-[#0A0C0E] border-t border-[rgba(237,231,220,0.13)] overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-16 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            {/* Left: Short headline and fine-print line */}
            <div className="lg:col-span-7">
              <div className="flex items-center space-x-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#E8913C]" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#9EA5A8]">
                  (05) DIRECT TRANSMISSION / OPPORTUNITY
                </span>
              </div>

              <h2 className="font-syne text-[36px] md:text-[54px] font-extrabold text-[#EDE7DC] leading-[1.02] tracking-[-0.03em] mb-6">
                READY FOR IMMEDIATE INTERNSHIP DEPLOYMENT.
              </h2>

              <p className="text-[13px] font-mono leading-relaxed text-[#6C7378] max-w-lg uppercase tracking-wider">
                ACTIVELY INTERVIEWING FOR SUMMER &amp; FALL PRODUCT MANAGEMENT AND FULL-STACK SOFTWARE
                ENGINEERING INTERNSHIPS · BENGALURU &amp; GLOBAL REMOTE
              </p>
            </div>

            {/* Right: Two buttons at the opposite edge (Strictly type/border accents, no filled accent) */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
              <button
                onClick={handleCopyEmail}
                className="w-full sm:w-auto px-8 py-3.5 border border-[rgba(237,231,220,0.25)] text-[#EDE7DC] hover:text-[#E8913C] hover:border-[#E8913C] text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 flex items-center justify-center space-x-2"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#E8913C]" />
                    <span>Copied suraiyach7@gmail.com</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-3.5 h-3.5 text-[#E8913C]" />
                    <span>suraiyach7@gmail.com</span>
                  </>
                )}
              </button>

              <a
                href="tel:+918618507870"
                className="w-full sm:w-auto px-8 py-3.5 border border-[rgba(237,231,220,0.25)] text-[#EDE7DC] hover:text-[#2E6B72] hover:border-[#2E6B72] text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#2E6B72]" />
                <span>+91 8618507870</span>
              </a>
            </div>
          </div>
        </div>

        {/* Hairline Footer Strip */}
        <div className="border-t border-[rgba(237,231,220,0.13)] py-6 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between text-[10.5px] uppercase tracking-[0.15em] text-[#6C7378] font-mono gap-4">
          <div>
            <span>© 2026 SURAIYA C H</span>
            <span className="mx-2">·</span>
            <span>BENGALURU, INDIA</span>
          </div>

          <div className="flex items-center space-x-6 text-[#9EA5A8]">
            <a
              href="https://github.com/suraiyach7"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E8913C] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E8913C] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://instagram.com/surrayaa_"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E8913C] transition-colors"
            >
              Instagram
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2E6B72] transition-colors"
            >
              Resume PDF
            </a>
          </div>

          <div>
            <span>12.9716° N, 77.5946° E</span>
          </div>
        </div>

        {/* Wordmark Full Width, translated down slightly so the page edge crops it cleanly */}
        <div className="w-full overflow-hidden flex justify-center pointer-events-none select-none -mb-6 md:-mb-10">
          <div
            aria-hidden="true"
            className="font-syne font-extrabold uppercase text-[17vw] leading-[0.78] tracking-[-0.03em] text-[#EDE7DC]/[0.06] translate-y-[26%] whitespace-nowrap will-change-transform"
          >
            SURAIYA C H
          </div>
        </div>
      </footer>

      {/* =====================================================================
          CERTIFICATE LIGHTBOX INSPECTION MODAL
          ===================================================================== */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#0A0C0E]/95 backdrop-blur-md animate-fade-in"
        >
          <div className="relative w-full max-w-4xl bg-[#101317] border border-[rgba(237,231,220,0.2)] p-6 md:p-8 shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[rgba(237,231,220,0.13)] pb-4 mb-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8913C] block mb-1">
                  VERIFIED CREDENTIAL INSPECTION · {selectedCert.date}
                </span>
                <h3 className="font-syne text-[18px] md:text-[22px] font-bold text-[#EDE7DC]">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 border border-[rgba(237,231,220,0.15)] text-[#EDE7DC] hover:text-[#E8913C] hover:border-[#E8913C] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Certificate Preview Image */}
            <div className="w-full max-h-[65vh] overflow-auto border border-[rgba(237,231,220,0.1)] bg-black/60 flex items-center justify-center p-2 mb-6">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-w-full max-h-[60vh] object-contain"
              />
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 font-mono text-[11px] text-[#9EA5A8]">
              <div>
                <span className="text-[#6C7378]">ID: </span>
                <span className="text-[#EDE7DC]">{selectedCert.credentialId}</span>
              </div>
              <div className="flex items-center space-x-4">
                <a
                  href={selectedCert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[#E8913C] hover:underline uppercase tracking-wider text-[10.5px]"
                >
                  <Maximize2 className="w-3.5 h-3.5 mr-1" />
                  <span>Open Full Resolution</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
