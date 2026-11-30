import React, { useState, useEffect, useRef } from 'react';
import { RevealUp } from './components/RevealUp';
import { Hero3DScene } from './components/Hero3DScene';
import { Background3DField } from './components/Background3DField';
import {
  FileText,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Mail,
  Phone,
  Github,
  Instagram,
  Compass,
  Trophy,
  Mic,
  Maximize2,
  Check,
  Play,
  Database,
  Layers,
  Code2,
  Flame,
  Award,
} from 'lucide-react';

export const EditorialPortfolio: React.FC = () => {
  // Navigation hide-on-scroll-down, show-on-scroll-up
  const [navVisible, setNavVisible] = useState(true);
  const [activeNavSection, setActiveNavSection] = useState('hero');
  const lastScrollY = useRef(0);

  // Certificate Lightbox
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  // Quick Copy Email
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Experience timeline scroll draw progress
  const [timelineProgress, setTimelineProgress] = useState(0);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  // TraceX live simulation state
  const [simRunning, setSimRunning] = useState(false);
  const [simOutput, setSimOutput] = useState<string | null>(null);

  // Custom Cursor on Desktop
  const cursorDotRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Nav hide/show
      if (currentScrollY > 120) {
        if (currentScrollY > lastScrollY.current) {
          setNavVisible(false); // Scrolling down
        } else {
          setNavVisible(true); // Scrolling up
        }
      } else {
        setNavVisible(true);
      }
      lastScrollY.current = currentScrollY;

      // Active Section tracking
      const sections = ['hero', 'about', 'experience', 'projects', 'certifications', 'skills', 'leadership', 'contact'];
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveNavSection(s);
            break;
          }
        }
      }

      // Timeline SVG Line Draw
      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const totalHeight = rect.height;
        const currentProgress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (totalHeight + windowHeight * 0.3)));
        setTimelineProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Desktop subtle cursor
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ringX = -100;
    let ringY = -100;
    let mouseX = -100;
    let mouseY = -100;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let rafId: number;
    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`;
      }
      rafId = requestAnimationFrame(animateCursor);
    };
    rafId = requestAnimationFrame(animateCursor);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText('suraiyach7@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const runTelemetrySim = () => {
    setSimRunning(true);
    setSimOutput('Querying Supabase endpoint: https://cgckgmyyvztgvpvokiff.supabase.co...');
    setTimeout(() => {
      setSimOutput(
        JSON.stringify(
          {
            status: '200 OK',
            telemetry_endpoint: 'https://cgckgmyyvztgvpvokiff.supabase.co/rest/v1/events',
            client_ip: '106.51.78.19 (Bengaluru)',
            cluster_window: '15-minute activity session',
            heuristic_eval: 'Normal Longitudinal User Baseline',
            isolation_forest_anomaly_score: 0.12,
            classification: 'BENIGN_ACTIVITY',
            outcome: 'Alert Fatigue Avoided (48% Benchmark Reduction)',
            timestamp: new Date().toISOString(),
          },
          null,
          2
        )
      );
      setSimRunning(false);
    }, 850);
  };

  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] font-spartan selection:bg-[var(--color-primary)] selection:text-[var(--color-text)] overflow-x-hidden">
      {/* 3D Background Particle Field */}
      <Background3DField />

      {/* Subtle Desktop Custom Cursor */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[var(--color-secondary)] pointer-events-none z-[999] hidden lg:block"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-[var(--color-primary)] pointer-events-none z-[998] hidden lg:block"
        style={{ willChange: 'transform' }}
      />

      {/* 1. FIXED GLASSMORPHIC TOP NAVIGATION (Hide on scroll down, show on scroll up) */}
      <header
        className={`fixed top-0 left-0 w-full h-[80px] z-50 nav-glass flex items-center justify-between px-6 md:px-12 transition-transform duration-500 ${
          navVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="flex items-center gap-3">
          <a
            href="#hero"
            className="text-xl md:text-2xl font-black tracking-tight text-[var(--color-text)] uppercase no-underline transition-opacity hover:opacity-80"
          >
            SURAIYA C H
          </a>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/35 text-[var(--color-text)] text-[9px] font-black uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-secondary)] animate-pulse" />
            PM &amp; FULL-STACK SWE
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {[
            { id: 'hero', label: 'Overview' },
            { id: 'about', label: 'About' },
            { id: 'experience', label: 'Experience' },
            { id: 'projects', label: 'Projects' },
            { id: 'certifications', label: 'Certifications' },
            { id: 'skills', label: 'Skills' },
            { id: 'leadership', label: 'Leadership' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => {
            const isActive = activeNavSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 no-underline ${
                  isActive
                    ? 'text-[var(--color-secondary)] border-b-2 border-[var(--color-primary)] pb-0.5 font-black'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="./resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-transparent border border-[var(--color-border)] text-[var(--color-text)] text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2.5 rounded-full transition-all duration-300 hover:border-[var(--color-text)] hover:bg-[var(--color-text)] hover:text-white no-underline shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Résumé (PDF)</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-[var(--color-primary)] text-[var(--color-text)] text-[11px] font-black uppercase tracking-[0.2em] px-6 py-2.5 rounded-full transition-transform duration-300 hover:scale-105 active:scale-95 shadow-sm no-underline hover:bg-[var(--color-primary-hover)]"
          >
            Hire for Internship
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION WITH INTERACTIVE 3D ELEMENT */}
      <section
        id="hero"
        className="relative min-h-screen w-full pt-[110px] pb-16 px-6 md:px-12 flex flex-col justify-center max-w-[1720px] mx-auto z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          {/* Left Column (7 cols): Editorial Headline & Positioning */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <RevealUp>
              <div className="label-utility text-[var(--color-secondary)] mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--color-secondary)] animate-pulse" />
                <span>[ B.E. COMPUTER SCIENCE 3RD YEAR • BMSIT&amp;M BENGALURU ]</span>
              </div>
            </RevealUp>

            <RevealUp delay={100}>
              <h1 className="heading-massive text-[var(--color-text)] tracking-tighter select-none">
                PRODUCT
                <br />
                <span className="italic lowercase font-normal text-[var(--color-primary)] tracking-normal inline-block pr-4">
                  engineer
                </span>
                <br />
                BUILDER.
              </h1>
            </RevealUp>

            {/* Hero Tagline: under 12 words */}
            <RevealUp delay={200}>
              <p className="text-2xl md:text-3xl text-[var(--color-text-muted)] font-bold tracking-tight mt-6 mb-4">
                Bridging product strategy, full-stack software, and proven community growth.
              </p>
            </RevealUp>

            <RevealUp delay={250}>
              <p className="text-base md:text-lg text-[var(--color-text-muted)] max-w-[34em] font-medium leading-relaxed mb-8">
                Computer Science undergraduate and certified in Digital Marketing and Product Management,
                seeking a <b>Product Management (APM)</b> or <b>Web Development / Software Engineering internship</b>.
                Hands-on proof growing an audience to 2,000+ followers and 110K+ monthly views, backed by
                rigorous engineering at BMSIT&amp;M.
              </p>
            </RevealUp>

            <RevealUp delay={300}>
              <div className="flex flex-wrap items-center gap-4">
                <a href="#projects" className="arrow-cta">
                  <span>Explore Work &amp; Case Studies</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="./resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-text)] px-4 py-2 border-b border-transparent hover:border-[var(--color-text)] transition-all"
                >
                  <FileText className="w-4 h-4 text-[var(--color-secondary)]" />
                  <span>Download Résumé (PDF)</span>
                </a>

                <a
                  href="https://github.com/suraiyach"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-text)] px-4 py-2 border-b border-transparent hover:border-[var(--color-text)] transition-all"
                >
                  <Github className="w-4 h-4 text-[var(--color-text)]" />
                  <span>github.com/suraiyach</span>
                </a>
              </div>
            </RevealUp>
          </div>

          {/* Right Column (5 cols): 3D Hero Wireframe Scene + 3D Portrait + Floating Concierge Badge */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex flex-col items-center justify-center">
            {/* Interactive Hero 3D Element matching Software & Product Architecture */}
            <div className="w-full relative">
              <Hero3DScene />
            </div>

            {/* Floating Concierge Badge: 160px diameter, #e4a4bd, bounce-slow animation */}
            <div
              className="absolute -bottom-6 -left-4 md:-left-8 w-[160px] h-[160px] rounded-full bg-[var(--color-primary)] text-[var(--color-text)] flex flex-col items-center justify-center z-20 shadow-2xl select-none animate-bounce-slow"
              style={{
                boxShadow: '0 20px 45px -10px var(--color-glow)',
              }}
            >
              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[var(--color-text)]/70 mb-0.5">
                INTERN READY
              </span>
              <span className="text-3xl italic font-black leading-none my-0.5">
                01
              </span>
              <span className="text-[8px] font-black uppercase tracking-[0.25em] text-center px-3 leading-tight mt-1 text-[var(--color-text)]">
                PM + WEB DEV
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT ME SECTION (3-4 Sentences in first person, warm and confident, no buzzwords) */}
      <section id="about" className="bg-[var(--color-surface)] py-28 px-6 md:px-12 w-full border-y border-[var(--color-border)] z-10 relative">
        <div className="max-w-[1720px] mx-auto">
          <RevealUp>
            <div className="label-utility text-[var(--color-secondary)] mb-4">
              [ CANDIDATE PROFILE • FIRST PERSON STATEMENT ]
            </div>
          </RevealUp>

          <RevealUp delay={100}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="group relative w-full aspect-[4/5] rounded-[24px] overflow-hidden shadow-xl bg-[var(--color-bg)] border border-[var(--color-border)]">
                  <img
                    src="./suraiya_3d_portrait.jpg"
                    alt="Suraiya C H"
                    className="w-full h-full object-cover img-luxury-hover"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-text)]/75 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-xs font-black uppercase tracking-widest text-[var(--color-primary)] block mb-1">
                      BMSIT&amp;M BENGALURU
                    </span>
                    <span className="text-xl font-bold uppercase tracking-tight block">
                      Suraiya C H
                    </span>
                    <span className="text-xs text-white/80 font-medium">
                      B.E. Computer Science &amp; Engineering (3rd Year)
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[var(--color-text)] leading-[0.9] mb-8">
                  ENGINEERING MINDSET.
                  <br />
                  <span className="text-[var(--color-secondary)]">PRODUCT INTUITION.</span>
                </h2>

                {/* 3-4 sentences in first person */}
                <div className="space-y-6 text-lg md:text-xl text-[var(--color-text-muted)] font-medium leading-relaxed">
                  <p>
                    I am a third-year Computer Science undergraduate at BMS Institute of Technology and
                    Management with formal certifications in Product Management and Digital Marketing.
                  </p>
                  <p>
                    I love building software that solves genuine human friction—from developing an AI-assisted
                    forensics platform with real-time Supabase cloud telemetry to engineering voice-driven
                    interfaces in React and WebGL.
                  </p>
                  <p>
                    Beyond code, I have hands-on proof of understanding user attention, having organically
                    scaled an Instagram content community to over 2,000 followers and 110,000 monthly views.
                  </p>
                  <p>
                    I bring a unique blend of technical problem-solving, structured PRD prioritization, and
                    leadership honed as a national-level championship captain and Toastmasters speaker.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-10 border-t border-[var(--color-border)] mt-8">
                  <div>
                    <span className="text-3xl font-black text-[var(--color-text)] block">110K+</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--color-secondary)]">
                      30-Day Organic Views
                    </span>
                  </div>
                  <div>
                    <span className="text-3xl font-black text-[var(--color-text)] block">2,000+</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--color-secondary)]">
                      Community Followers
                    </span>
                  </div>
                  <div>
                    <span className="text-3xl font-black text-[var(--color-text)] block">13 HRS</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--color-secondary)]">
                      Udemy PM Certified
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </RevealUp>
        </div>
      </section>

      {/* 4. EXPERIENCE & CAREER TIMELINE (Self-drawing connecting line on scroll) */}
      <section id="experience" className="py-28 px-6 md:px-12 max-w-[1720px] mx-auto w-full z-10 relative">
        <RevealUp>
          <div className="label-utility text-[var(--color-secondary)] mb-4">
            [ HANDS-ON ROLES &amp; COMMUNITY EXECUTION ]
          </div>
        </RevealUp>

        <RevealUp delay={100}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[var(--color-text)] leading-[0.85]">
              EXPERIENCE &amp;
              <br />
              EXECUTION.
            </h2>
            <p className="text-sm md:text-base text-[var(--color-text-muted)] max-w-[32em] font-medium leading-relaxed mt-4 md:mt-0">
              Direct source-of-truth career roles demonstrating real metrics, content operations, and
              collaborative technical execution.
            </p>
          </div>
        </RevealUp>

        {/* Self-drawing Experience Timeline */}
        <div ref={timelineRef} className="relative pl-8 md:pl-12 max-w-4xl mx-auto">
          {/* Animated Connecting SVG Line */}
          <div className="absolute left-2.5 md:left-3.5 top-3 bottom-3 w-1 pointer-events-none">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 2 100" preserveAspectRatio="none">
              <line x1="1" y1="0" x2="1" y2="100" stroke="rgba(38,38,38,0.12)" strokeWidth="1" />
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="100"
                stroke="var(--color-secondary)"
                strokeWidth="2.5"
                strokeDasharray="100"
                strokeDashoffset={100 - timelineProgress * 100}
                style={{ transition: 'stroke-dashoffset 0.15s ease-out' }}
              />
            </svg>
          </div>

          <div className="space-y-12">
            {/* Role 1: Instagram Growth */}
            <RevealUp delay={100}>
              <div className="relative group card-tilt-3d bg-[var(--color-surface)] p-8 md:p-10 rounded-[28px] border border-[var(--color-border)] shadow-sm">
                <div className="absolute -left-[37px] md:-left-[53px] top-9 w-4 h-4 rounded-full bg-[var(--color-primary)] border-2 border-[var(--color-secondary)] shadow-md" />

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[var(--color-text)]">
                    Creator &amp; Community Strategist
                  </h3>
                  <span className="text-xs font-mono font-bold text-[var(--color-secondary)]">
                    2024 – Present
                  </span>
                </div>

                <div className="text-sm font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">
                  Instagram (@surrayaa_) • Bengaluru, Karnataka
                </div>

                <ul className="space-y-3 text-sm text-[var(--color-text-muted)] font-medium leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--color-secondary)] font-bold mt-0.5">•</span>
                    <span>
                      Grew personal content page organically to <b>2,000+ followers with 110K+ views</b> in the last
                      30 days, tracked and evaluated through Instagram's Professional Dashboard.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--color-secondary)] font-bold mt-0.5">•</span>
                    <span>
                      Plan, shoot, and edit original content (lifestyle, fashion, and short-form reels) end-to-end;
                      formulate hooks within the first 3 seconds to maximize completion rates.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--color-secondary)] font-bold mt-0.5">•</span>
                    <span>
                      Track performance metrics (retention, shares, saves) and dynamically adjust posting strategies
                      and narrative structure based on quantitative view/engagement data.
                    </span>
                  </li>
                </ul>
              </div>
            </RevealUp>

            {/* Role 2: Student & Project Developer */}
            <RevealUp delay={200}>
              <div className="relative group card-tilt-3d bg-[var(--color-surface)] p-8 md:p-10 rounded-[28px] border border-[var(--color-border)] shadow-sm">
                <div className="absolute -left-[37px] md:-left-[53px] top-9 w-4 h-4 rounded-full bg-[var(--color-bg)] border-2 border-[var(--color-text)] shadow-md" />

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[var(--color-text)]">
                    Computer Science Undergraduate &amp; Project Lead
                  </h3>
                  <span className="text-xs font-mono font-bold text-[var(--color-secondary)]">
                    2024 – 2028 (Expected)
                  </span>
                </div>

                <div className="text-sm font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">
                  BMS Institute of Technology and Management (BMSIT&amp;M) • Bengaluru
                </div>

                <ul className="space-y-3 text-sm text-[var(--color-text-muted)] font-medium leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--color-secondary)] font-bold mt-0.5">•</span>
                    <span>
                      Engineered enterprise-grade projects including <b>TraceX</b> (AI digital forensics with Supabase
                      telemetry) and <b>J.A.R.V.I.S.</b> (3D WebGL ambient voice assistant).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--color-secondary)] font-bold mt-0.5">•</span>
                    <span>
                      Active in student developer initiatives, conducting peer workshops on full-stack architecture,
                      PRDs, and user-centric software delivery.
                    </span>
                  </li>
                </ul>
              </div>
            </RevealUp>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS (3D Tilt Cards with Glare & Interactive Telemetry Simulator) */}
      <section id="projects" className="bg-[var(--color-surface)] py-28 px-6 md:px-12 w-full border-t border-[var(--color-border)] z-10 relative">
        <div className="max-w-[1720px] mx-auto">
          <RevealUp>
            <div className="label-utility text-[var(--color-secondary)] mb-4">
              [ REAL CODE &amp; TECHNICAL REPOSITORIES ]
            </div>
          </RevealUp>

          <RevealUp delay={100}>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[var(--color-text)] leading-[0.85]">
                FEATURED
                <br />
                PROJECTS.
              </h2>
              <p className="text-sm md:text-base text-[var(--color-text-muted)] max-w-[32em] font-medium leading-relaxed mt-4 md:mt-0">
                Production-grade applications combining user-centric Product Management specs with full-stack web and
                cloud architecture.
              </p>
            </div>
          </RevealUp>

          {/* Project 1: TraceX & Sentinel with Live Telemetry Simulator */}
          <RevealUp delay={100}>
            <div className="card-tilt-3d bg-[var(--color-bg)] rounded-[32px] border border-[var(--color-border)] overflow-hidden shadow-xl p-8 md:p-12 mb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-[var(--color-primary)]/35 text-[var(--color-text)] text-[10px] font-black uppercase tracking-widest inline-block mb-3">
                      AI FORENSICS &amp; ZERO-TRUST TELEMETRY
                    </span>

                    <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[var(--color-text)] mb-4">
                      TraceX &amp; TraceX Sentinel
                    </h3>

                    <p className="text-base text-[var(--color-text-muted)] font-medium leading-relaxed mb-6">
                      An AI-assisted digital forensics pipeline and real-time browser extension that solves
                      enterprise <b>alert fatigue</b>. By shifting from isolated alert triggers to 15-minute
                      activity session correlation, TraceX cuts false alarms by 48%.
                    </p>

                    <div className="space-y-4 mb-6">
                      <div className="p-4 rounded-2xl bg-[var(--color-surface)] border-l-4 border-[var(--color-secondary)]">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[var(--color-secondary)] block mb-1">
                          PRODUCT LENS (PRD &amp; USER DISCOVERY)
                        </span>
                        <p className="text-xs text-[var(--color-text-muted)] font-medium leading-relaxed">
                          Reframed the incident investigation workflow to combat analyst alert fatigue; formulated
                          the PRD for a Chrome Sentinel extension monitoring zero-trust telemetry in real time.
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-[var(--color-surface)] border-l-4 border-[var(--color-text)]">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[var(--color-text)] block mb-1">
                          TECH LENS (SUPABASE &amp; MACHINE LEARNING)
                        </span>
                        <p className="text-xs text-[var(--color-text-muted)] font-medium leading-relaxed">
                          Asynchronous non-blocking telemetry dispatch to <b>Supabase</b> (<code>events</code> &amp;{' '}
                          <code>chains</code> tables). Unsupervised IsolationForest anomaly detection + SHA-256 chain-of-custody.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {['Python', 'Supabase', 'Chrome API', 'Scikit-Learn', 'SQLite', 'Pandas'].map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-md bg-[var(--color-surface)] font-mono text-[11px] font-semibold text-[var(--color-text)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-wrap">
                    <a
                      href="https://github.com/suraiyach"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[var(--color-text)] text-white text-xs font-black uppercase tracking-wider px-6 py-3 rounded-full hover:bg-[var(--color-secondary)] transition-colors no-underline"
                    >
                      <Github className="w-4 h-4" />
                      <span>View GitHub Code</span>
                    </a>

                    <a
                      href="https://cgckgmyyvztgvpvokiff.supabase.co"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[var(--color-border)] text-[var(--color-text)] text-xs font-black uppercase tracking-wider px-6 py-3 rounded-full hover:border-[var(--color-text)] no-underline"
                    >
                      <Database className="w-4 h-4 text-[var(--color-secondary)]" />
                      <span>Supabase Endpoint</span>
                    </a>
                  </div>
                </div>

                {/* Interactive Telemetry Console Simulator */}
                <div className="lg:col-span-6 bg-[#1c1917] rounded-2xl p-6 text-white font-mono text-xs shadow-2xl border border-white/10 flex flex-col justify-between min-h-[460px]">
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-red-500" />
                        <span className="w-3 h-3 rounded-full bg-yellow-500" />
                        <span className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="ml-2 text-white/60 text-[10px] uppercase tracking-widest">
                          TraceX Sentinel Telemetry Console
                        </span>
                      </div>

                      <button
                        onClick={runTelemetrySim}
                        disabled={simRunning}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)] text-[var(--color-text)] text-[10px] font-black uppercase tracking-wider hover:scale-105 transition-transform disabled:opacity-50 cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span>{simRunning ? 'Dispatching...' : 'Simulate Telemetry'}</span>
                      </button>
                    </div>

                    <p className="text-white/60 text-[11px] mb-3 leading-relaxed">
                      # Test live telemetry dispatch to Suraiya's configured Supabase endpoint:
                    </p>

                    <div className="p-4 rounded-xl bg-black/60 border border-white/5 overflow-x-auto max-h-[300px]">
                      <pre className="text-emerald-400 font-mono text-[11px] leading-relaxed whitespace-pre-wrap">
                        {simOutput ||
                          `$ curl -X POST https://cgckgmyyvztgvpvokiff.supabase.co/rest/v1/events \\
  -H "apikey: SUPABASE_ANON_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "event": "AUTH_AUDIT", "user": "admin_ops", "delta_min": 14.8 }'

Click 'Simulate Telemetry' above to test live event correlation...`}
                      </pre>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] text-white/50">
                    <span>Supabase: cgckgmyyvztgvpvokiff</span>
                    <span className="text-[var(--color-primary)]">IsolationForest Pipeline</span>
                  </div>
                </div>
              </div>
            </div>
          </RevealUp>

          {/* Project 2 & 3: J.A.R.V.I.S. & OmniCatalog */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {/* J.A.R.V.I.S. */}
            <RevealUp delay={100}>
              <div className="card-tilt-3d bg-[var(--color-bg)] rounded-[28px] border border-[var(--color-border)] p-8 flex flex-col justify-between h-full shadow-lg">
                <div>
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border)] mb-6">
                    <img
                      src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
                      alt="J.A.R.V.I.S."
                      className="w-full h-full object-cover img-luxury-hover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-[var(--color-bg)]/90 backdrop-blur-md text-[var(--color-secondary)] text-[9px] font-black uppercase tracking-widest border border-[var(--color-border)]">
                        CONVERSATIONAL AI &amp; WEBGL
                      </span>
                    </div>
                  </div>

                  <h3 className="text-3xl font-black uppercase tracking-tight text-[var(--color-text)] mb-3">
                    J.A.R.V.I.S. Ambient Voice Assistant
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] font-medium leading-relaxed mb-6">
                    A browser voice assistant with an Iron Man holographic interface. Orchestrates tools (web
                    search, email triage, device commands) through a headless Claude Code local bridge with
                    sub-800ms perceived latency.
                  </p>

                  <div className="p-4 rounded-xl bg-[var(--color-surface)] border-l-4 border-[var(--color-secondary)] mb-6">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[var(--color-secondary)] block mb-1">
                      TECH ARCHITECTURE
                    </span>
                    <p className="text-xs text-[var(--color-text-muted)] font-medium leading-relaxed">
                      React + Three.js + custom GLSL audio shaders. Eliminates user API billing barriers via a
                      local Node.js bridge.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between">
                  <a
                    href="https://github.com/suraiyach"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-text)] hover:text-[var(--color-secondary)]"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repo</span>
                  </a>
                  <span className="text-xs font-mono text-[var(--color-secondary)] font-bold">React • Three.js</span>
                </div>
              </div>
            </RevealUp>

            {/* OmniCatalog */}
            <RevealUp delay={200}>
              <div className="card-tilt-3d bg-[var(--color-bg)] rounded-[28px] border border-[var(--color-border)] p-8 flex flex-col justify-between h-full shadow-lg">
                <div>
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border)] mb-6">
                    <img
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
                      alt="OmniCatalog"
                      className="w-full h-full object-cover img-luxury-hover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-[var(--color-bg)]/90 backdrop-blur-md text-[var(--color-secondary)] text-[9px] font-black uppercase tracking-widest border border-[var(--color-border)]">
                        CONVERSION RATE OPTIMIZATION
                      </span>
                    </div>
                  </div>

                  <h3 className="text-3xl font-black uppercase tracking-tight text-[var(--color-text)] mb-3">
                    OmniCatalog &amp; Smart Checkout
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] font-medium leading-relaxed mb-6">
                    High-speed e-commerce discovery engine with debounced search, persistent basket state, and
                    zero-page-reload checkout cutting time-to-cart by 35%.
                  </p>

                  <div className="p-4 rounded-xl bg-[var(--color-surface)] border-l-4 border-[var(--color-text)] mb-6">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[var(--color-text)] block mb-1">
                      PRODUCT &amp; UX METRICS
                    </span>
                    <p className="text-xs text-[var(--color-text-muted)] font-medium leading-relaxed">
                      Mapped user friction across cart abandonment; streamlined checkout into accessible modal
                      dialogs with instant feedback toasts.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between">
                  <a
                    href="https://github.com/suraiyach"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-text)] hover:text-[var(--color-secondary)]"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repo</span>
                  </a>
                  <span className="text-xs font-mono text-[var(--color-secondary)] font-bold">JavaScript • DOM</span>
                </div>
              </div>
            </RevealUp>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED CERTIFICATIONS GALLERY (Official Documents with Full-Screen Modal) */}
      <section
        id="certifications"
        className="py-28 px-6 md:px-12 w-full border-t border-[var(--color-border)] z-10 relative"
      >
        <div className="max-w-[1720px] mx-auto">
          <RevealUp>
            <div className="label-utility text-[var(--color-secondary)] mb-4">
              [ VERIFIED CREDENTIALS &amp; FORMAL ACCREDITATIONS ]
            </div>
          </RevealUp>

          <RevealUp delay={100}>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[var(--color-text)] leading-[0.85]">
                VERIFIED
                <br />
                CERTIFICATES.
              </h2>
              <p className="text-sm text-[var(--color-text-muted)] max-w-[28em] font-medium leading-relaxed mt-4 md:mt-0">
                Formal credentials in Product Management and Digital Marketing, authenticated with official
                certificate and blockchain verification IDs.
              </p>
            </div>
          </RevealUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Cert 1: Udemy Product Manager */}
            <RevealUp delay={100}>
              <div className="card-tilt-3d bg-[var(--color-surface)] rounded-[28px] p-8 border border-[var(--color-border)] shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] block mb-1">
                        UDEMY ACCREDITATION • 13 TOTAL HOURS
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[var(--color-text)]">
                        Become a Product Manager
                      </h3>
                      <p className="text-xs text-[var(--color-text-muted)] font-semibold mt-1">
                        Instructors: Cole Mercer &amp; Evan Kimbrell • Sept. 5, 2026
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-[var(--color-text)] flex items-center justify-center font-bold">
                      ✓
                    </div>
                  </div>

                  {/* Certificate Image Preview */}
                  <div
                    onClick={() => setSelectedCert('udemy')}
                    className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black/5 cursor-pointer border border-[var(--color-border)] mb-6 group"
                  >
                    <img
                      src="./certificates/udemy_pm_certificate.jpg"
                      alt="Udemy PM Certificate - Suraiya C H"
                      className="w-full h-full object-cover img-luxury-hover"
                    />
                    <div className="absolute inset-0 bg-[var(--color-text)]/30 opacity-0 group-hover:opacity-100 luxury-transition flex items-center justify-center">
                      <span className="bg-[var(--color-bg)] text-[var(--color-text)] text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect Full Certificate</span>
                      </span>
                    </div>
                  </div>

                  <ul className="text-xs text-[var(--color-text-muted)] space-y-2 font-medium mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)]" />
                      <span>PRD authoring, user story mapping &amp; acceptance criteria</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)]" />
                      <span>Prioritization matrices (RICE, Kano Model, MoSCoW)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)]" />
                      <span>Product analytics, funnel drop-offs, and retention optimization</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between text-[11px] font-bold text-[var(--color-text-muted)]">
                  <span>Certificate ID: UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161</span>
                  <span className="text-[var(--color-secondary)]">Sept 2026</span>
                </div>
              </div>
            </RevealUp>

            {/* Cert 2: UniAthena / Cambridge Digital Marketing */}
            <RevealUp delay={200}>
              <div className="card-tilt-3d bg-[var(--color-surface)] rounded-[28px] p-8 border border-[var(--color-border)] shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] block mb-1">
                        CAMBRIDGE INTL QUALIFICATIONS (UK)
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[var(--color-text)]">
                        Basics of Digital Marketing
                      </h3>
                      <p className="text-xs text-[var(--color-text-muted)] font-semibold mt-1">
                        UniAthena in partnership with Cambridge International Qualifications, UK • Sept 13, 2026
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-[var(--color-text)] flex items-center justify-center font-bold">
                      ✓
                    </div>
                  </div>

                  {/* Certificate Image Preview */}
                  <div
                    onClick={() => setSelectedCert('uniathena')}
                    className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black/5 cursor-pointer border border-[var(--color-border)] mb-6 group"
                  >
                    <img
                      src="./certificates/uniathena_marketing_certificate.jpg"
                      alt="UniAthena Cambridge Digital Marketing Certificate - Suraiya C H"
                      className="w-full h-full object-cover img-luxury-hover"
                    />
                    <div className="absolute inset-0 bg-[var(--color-text)]/30 opacity-0 group-hover:opacity-100 luxury-transition flex items-center justify-center">
                      <span className="bg-[var(--color-bg)] text-[var(--color-text)] text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect Full Certificate</span>
                      </span>
                    </div>
                  </div>

                  <ul className="text-xs text-[var(--color-text-muted)] space-y-2 font-medium mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)]" />
                      <span>Full customer lifecycle: Acquisition, Activation, Retention</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)]" />
                      <span>Multi-channel allocation, campaign budgeting &amp; segmentation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary)]" />
                      <span>Verified blockchain authentication ID: 4622-3917-8644</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between text-[11px] font-bold text-[var(--color-text-muted)]">
                  <span>Blockchain ID: 4622-3917-8644</span>
                  <span className="text-[var(--color-secondary)]">Sept 2026</span>
                </div>
              </div>
            </RevealUp>
          </div>
        </div>
      </section>

      {/* 7. SKILLS (Grouped into Languages, Frameworks, Tools, Product & Soft Skills) */}
      <section id="skills" className="bg-[var(--color-surface)] py-28 px-6 md:px-12 w-full border-t border-[var(--color-border)] z-10 relative">
        <div className="max-w-[1720px] mx-auto">
          <RevealUp>
            <div className="label-utility text-[var(--color-secondary)] mb-4">
              [ DEDUPLICATED &amp; CATEGORIZED SKILLS MATRIX ]
            </div>
          </RevealUp>

          <RevealUp delay={100}>
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[var(--color-text)] leading-[0.85] mb-16">
              RELEVANT
              <br />
              SKILLS.
            </h2>
          </RevealUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category 1: Languages */}
            <RevealUp delay={100}>
              <div className="bg-[var(--color-bg)] p-8 rounded-[24px] border border-[var(--color-border)] shadow-sm card-tilt-3d h-full">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] block mb-3">
                  01 • LANGUAGES
                </span>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4">Programming</h4>
                <div className="flex flex-wrap gap-2">
                  {['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL', 'HTML5/CSS3'].map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 rounded-full bg-[var(--color-surface)] text-xs font-bold text-[var(--color-text)] border border-[var(--color-border)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </RevealUp>

            {/* Category 2: Frameworks & Web */}
            <RevealUp delay={150}>
              <div className="bg-[var(--color-bg)] p-8 rounded-[24px] border border-[var(--color-border)] shadow-sm card-tilt-3d h-full">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] block mb-3">
                  02 • FRAMEWORKS
                </span>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4">Web &amp; Systems</h4>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Next.js', 'Node.js', 'Tailwind CSS', 'WebGL / Three.js', 'REST APIs'].map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 rounded-full bg-[var(--color-surface)] text-xs font-bold text-[var(--color-text)] border border-[var(--color-border)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </RevealUp>

            {/* Category 3: Cloud & Tools */}
            <RevealUp delay={200}>
              <div className="bg-[var(--color-bg)] p-8 rounded-[24px] border border-[var(--color-border)] shadow-sm card-tilt-3d h-full">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] block mb-3">
                  03 • CLOUD &amp; DATA
                </span>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4">Tools &amp; BaaS</h4>
                <div className="flex flex-wrap gap-2">
                  {['Supabase (Auth, DB)', 'SQLite', 'Git & GitHub', 'Meta Business Suite', 'Google Analytics', 'MS Excel'].map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 rounded-full bg-[var(--color-surface)] text-xs font-bold text-[var(--color-text)] border border-[var(--color-border)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </RevealUp>

            {/* Category 4: Product & Soft Skills */}
            <RevealUp delay={250}>
              <div className="bg-[var(--color-bg)] p-8 rounded-[24px] border border-[var(--color-border)] shadow-sm card-tilt-3d h-full">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] block mb-3">
                  04 • PRODUCT &amp; LEADERSHIP
                </span>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4">Product &amp; Comms</h4>
                <div className="flex flex-wrap gap-2">
                  {['PRDs & User Stories', 'RICE Prioritization', 'Toastmasters Public Speaking', 'Team Captaincy', 'Customer Empathy'].map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 rounded-full bg-[var(--color-surface)] text-xs font-bold text-[var(--color-text)] border border-[var(--color-border)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </RevealUp>
          </div>
        </div>
      </section>

      {/* 8. LEADERSHIP & ACHIEVEMENTS */}
      <section id="leadership" className="py-28 px-6 md:px-12 max-w-[1720px] mx-auto w-full z-10 relative">
        <RevealUp>
          <div className="label-utility text-[var(--color-secondary)] mb-4">
            [ LEADERSHIP, STRATEGY &amp; STAKEHOLDER COMMUNICATION ]
          </div>
        </RevealUp>

        <RevealUp delay={100}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[var(--color-text)] leading-[0.85]">
              LEADERSHIP &amp;
              <br />
              ACHIEVEMENTS.
            </h2>
            <p className="text-sm md:text-base text-[var(--color-text-muted)] max-w-[32em] font-medium leading-relaxed mt-4 md:mt-0">
              Crucial qualities for both Product Managers and Engineers: clarity of thought,
              unwavering resilience under pressure, and the poise to rally teams toward a vision.
            </p>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Item 1: National Level Tug of War Captaincy */}
          <RevealUp delay={100}>
            <div className="p-10 rounded-[28px] bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col justify-between h-full hover:bg-[var(--color-primary)] luxury-transition group card-tilt-3d">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[var(--color-bg)] flex items-center justify-center text-[var(--color-secondary)] mb-6 shadow-sm group-hover:text-[var(--color-text)] luxury-transition">
                  <Trophy className="w-7 h-7" />
                </div>

                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] group-hover:text-[var(--color-text)] block mb-2">
                  NATIONAL CHAMPIONSHIP ATHLETICS
                </span>

                <h3 className="text-3xl font-black uppercase tracking-tight text-[var(--color-text)] mb-4">
                  Team Captain — National Tug of War Championship
                </h3>

                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed font-medium">
                  Led team strategy, coordination, and morale under competitive pressure at age 14. Learned firsthand
                  that success in any high-stakes project relies on rhythm, mutual accountability, and decisive tactical shifts.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[var(--color-border)] text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                Grit • Strategic Coordination • High-Stakes Focus
              </div>
            </div>
          </RevealUp>

          {/* Item 2: Toastmasters International */}
          <RevealUp delay={200}>
            <div className="p-10 rounded-[28px] bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col justify-between h-full hover:bg-[var(--color-primary)] luxury-transition group card-tilt-3d">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[var(--color-bg)] flex items-center justify-center text-[var(--color-secondary)] mb-6 shadow-sm group-hover:text-[var(--color-text)] luxury-transition">
                  <Mic className="w-7 h-7" />
                </div>

                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] group-hover:text-[var(--color-text)] block mb-2">
                  STRUCTURED PUBLIC SPEAKING
                </span>

                <h3 className="text-3xl font-black uppercase tracking-tight text-[var(--color-text)] mb-4">
                  Active Member — Toastmasters International
                </h3>

                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed font-medium">
                  Practicing public speaking, structured communication, and impromptu speaking in a peer-feedback environment.
                  Equipped with executive poise to present product roadmaps, lead team sprint reviews, and align stakeholders.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[var(--color-border)] text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                Executive Presence • Persuasive Storytelling • Active Listening
              </div>
            </div>
          </RevealUp>
        </div>
      </section>

      {/* 9. WHY ME MANIFESTO */}
      <section className="py-24 px-6 md:px-12 max-w-[1720px] mx-auto w-full z-10 relative">
        <RevealUp>
          <div className="p-10 md:p-16 rounded-[32px] bg-[var(--color-primary)] text-[var(--color-text)] relative overflow-hidden shadow-2xl">
            <div className="max-w-[1000px]">
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--color-text)]/75 block mb-4">
                [ THE CANDIDATE VALUE PROPOSITION ]
              </span>

              <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-[0.95] mb-8">
                WHY ME FOR YOUR INTERNSHIP?
              </h3>

              <p className="text-lg md:text-2xl font-medium leading-relaxed mb-6 text-[var(--color-text)]/90">
                A rare mix for a product or engineering role: <b>hands-on proof of building a real audience</b>{' '}
                (2,000+ followers, 110K+ monthly views) backed by formal training in{' '}
                <b>digital marketing and product thinking</b>, plus leadership and communication skills
                sharpened through national-level team captaincy and Toastmasters.
              </p>

              <p className="text-base md:text-xl font-medium leading-relaxed text-[var(--color-text)]/85">
                Comfortable using data to understand what makes an audience engage, and eager to bring that same
                energy, creativity, and technical hustle to your team.
              </p>
            </div>
          </div>
        </RevealUp>
      </section>

      {/* 10. CONTACT & FOOTER */}
      <footer id="contact" className="bg-[var(--color-surface)] pt-24 pb-12 px-6 md:px-12 w-full border-t border-[var(--color-border)] z-10 relative">
        <div className="max-w-[1720px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20">
            {/* Left 6 cols: Direct Outreach */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--color-secondary)] block mb-2">
                  LET'S BUILD TOGETHER
                </span>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-[var(--color-text)] leading-none mb-6">
                  OPEN FOR
                  <br />
                  INTERNSHIP.
                </h2>
                <p className="text-base text-[var(--color-text-muted)] font-medium leading-relaxed max-w-[32em] mb-8">
                  Available for Product Management (APM) and Web Development / Software Engineering
                  internships (Hybrid / Remote / Bengaluru).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 bg-[var(--color-text)] text-white text-xs font-black uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-all duration-300 hover:bg-[var(--color-secondary)] hover:shadow-lg cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Mail className="w-4 h-4" />}
                  <span>{copiedEmail ? 'Email Copied!' : 'suraiyach7@gmail.com'}</span>
                </button>

                <a
                  href="tel:8618507870"
                  className="inline-flex items-center gap-2 bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-xs font-black uppercase tracking-[0.2em] px-6 py-4 rounded-full transition-all duration-300 hover:border-[var(--color-text)] no-underline"
                >
                  <Phone className="w-4 h-4" />
                  <span>+91 8618507870</span>
                </a>
              </div>
            </div>

            {/* Right 6 cols: Directory & Profiles */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-12">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] underline underline-offset-8 decoration-2 decoration-[var(--color-secondary)] mb-8">
                  DIRECT CHANNELS
                </h4>
                <ul className="space-y-4 list-none p-0 m-0 text-sm font-bold text-[var(--color-text)]">
                  <li className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[var(--color-secondary)]" />
                    <a
                      href="mailto:suraiyach7@gmail.com"
                      className="hover:text-[var(--color-secondary)] transition-colors no-underline text-[var(--color-text)]"
                    >
                      suraiyach7@gmail.com
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[var(--color-secondary)]" />
                    <a
                      href="tel:8618507870"
                      className="hover:text-[var(--color-secondary)] transition-colors no-underline text-[var(--color-text)]"
                    >
                      +91 8618507870
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Instagram className="w-4 h-4 text-[var(--color-secondary)]" />
                    <a
                      href="https://instagram.com/surrayaa_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--color-secondary)] transition-colors no-underline text-[var(--color-text)]"
                    >
                      @surrayaa_
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Github className="w-4 h-4 text-[var(--color-secondary)]" />
                    <a
                      href="https://github.com/suraiyach"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--color-secondary)] transition-colors no-underline text-[var(--color-text)]"
                    >
                      github.com/suraiyach
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-[var(--color-text-muted)] font-medium">
                    <Compass className="w-4 h-4 text-[var(--color-secondary)]" />
                    <span>Bengaluru, Karnataka (BMSIT&amp;M)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] underline underline-offset-8 decoration-2 decoration-[var(--color-secondary)] mb-8">
                  CREDENTIALS &amp; RESUME
                </h4>
                <ul className="space-y-4 list-none p-0 m-0">
                  <li>
                    <a
                      href="./resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-wider text-[var(--color-text)] hover:text-[var(--color-secondary)] transition-colors no-underline flex items-center justify-between py-1 border-b border-[var(--color-border)]"
                    >
                      <span>Download Résumé (PDF)</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[var(--color-secondary)]" />
                    </a>
                  </li>
                  <li>
                    <button
                      onClick={() => setSelectedCert('udemy')}
                      className="w-full text-left text-xs font-bold uppercase tracking-wider text-[var(--color-text)] hover:text-[var(--color-secondary)] transition-colors no-underline flex items-center justify-between py-1 border-b border-[var(--color-border)] cursor-pointer"
                    >
                      <span>Udemy PM Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[var(--color-secondary)]" />
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setSelectedCert('uniathena')}
                      className="w-full text-left text-xs font-bold uppercase tracking-wider text-[var(--color-text)] hover:text-[var(--color-secondary)] transition-colors no-underline flex items-center justify-between py-1 border-b border-[var(--color-border)] cursor-pointer"
                    >
                      <span>Cambridge Marketing Cert</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[var(--color-secondary)]" />
                    </button>
                  </li>
                  <li>
                    <a
                      href="https://cgckgmyyvztgvpvokiff.supabase.co"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-wider text-[var(--color-text)] hover:text-[var(--color-secondary)] transition-colors no-underline flex items-center justify-between py-1 border-b border-[var(--color-border)]"
                    >
                      <span>Supabase Cloud Endpoint</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[var(--color-secondary)]" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
            <div>
              © {new Date().getFullYear()} SURAIYA C H • B.E. COMPUTER SCIENCE &amp; ENGINEERING (BMSIT&amp;M)
            </div>

            <div className="flex items-center gap-4">
              <span>BENGALURU, KARNATAKA</span>
              <span>•</span>
              <a href="#hero" className="hover:text-[var(--color-text)] transition-colors no-underline">
                BACK TO TOP ↑
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* FULL-SCREEN CERTIFICATE LIGHTBOX MODAL */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8 cursor-pointer animate-in fade-in duration-300"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl p-4 md:p-6 cursor-default"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/10">
              <div>
                <h4 className="font-bold text-lg text-[#262626]">
                  {selectedCert === 'udemy'
                    ? 'Become a Product Manager — Udemy'
                    : 'Basics of Digital Marketing — UniAthena / Cambridge CIQ'}
                </h4>
                <p className="text-xs text-gray-500">
                  {selectedCert === 'udemy'
                    ? 'Certificate ID: UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161'
                    : 'Blockchain ID: 4622-3917-8644'}
                </p>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-sm text-gray-700 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="w-full max-h-[75vh] overflow-auto rounded-lg border border-black/5 flex items-center justify-center bg-gray-50">
              <img
                src={
                  selectedCert === 'udemy'
                    ? './certificates/udemy_pm_certificate.jpg'
                    : './certificates/uniathena_marketing_certificate.jpg'
                }
                alt="Certificate View"
                className="w-full h-auto object-contain rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
