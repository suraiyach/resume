import React, { useState } from 'react';
import { RevealUp } from './components/RevealUp';
import {
  Code2,
  Layers,
  Sparkles,
  ArrowRight,
  ExternalLink,
  FileText,
  CheckCircle2,
  Database,
  Users,
  Compass,
  Trophy,
  Mic,
  Mail,
  Phone,
  Github,
  Instagram,
  Terminal,
  Zap,
  Shield,
  Eye,
  BarChart3,
  Copy,
  Check,
  Play,
  RotateCcw,
  Sliders,
  Flame,
  Maximize2,
} from 'lucide-react';

export const PMSWEPortfolio: React.FC = () => {
  const [activeRolePillar, setActiveRolePillar] = useState<'all' | 'pm' | 'swe'>('all');
  const [selectedCert, setSelectedCert] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Interactive Live Telemetry Simulator for TraceX
  const [simRunning, setSimRunning] = useState(false);
  const [simOutput, setSimOutput] = useState<string | null>(null);

  const runTelemetrySim = () => {
    setSimRunning(true);
    setSimOutput('Connecting to Supabase endpoint: https://cgckgmyyvztgvpvokiff.supabase.co...');
    setTimeout(() => {
      setSimOutput(
        JSON.stringify(
          {
            status: '200 OK',
            endpoint: 'https://cgckgmyyvztgvpvokiff.supabase.co/rest/v1/events',
            client_ip: '106.51.78.19 (Bengaluru)',
            session_window: '15_min_cluster',
            heuristic_eval: 'Normal Longitudinal Baseline (Benign admin activity)',
            isolation_forest_anomaly_score: 0.12,
            action: 'DISCARD_FALSE_POSITIVE',
            impact: 'Alert Fatigue Avoided (48% Benchmark Reduction)',
            timestamp: new Date().toISOString(),
          },
          null,
          2
        )
      );
      setSimRunning(false);
    }, 900);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('suraiyach7@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#fdf8f3] text-[#262626] font-spartan selection:bg-[#e4a4bd] selection:text-[#262626] overflow-x-hidden">
      {/* 1. FIXED GLASSMORPHIC TOP NAVIGATION */}
      <header className="fixed top-0 left-0 w-full h-[80px] z-50 nav-glass flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-3">
          <a
            href="#hero"
            className="text-xl md:text-2xl font-black tracking-tight text-[#262626] uppercase no-underline transition-opacity hover:opacity-85"
          >
            SURAIYA C H
          </a>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e4a4bd]/35 text-[#262626] text-[9px] font-black uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b35478] animate-pulse" />
            PM &amp; FULL-STACK SWE
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {[
            { label: 'Overview', href: '#hero' },
            { label: 'The Intersect', href: '#intersect' },
            { label: 'Interactive Work', href: '#projects' },
            { label: 'Certifications', href: '#certifications' },
            { label: 'Leadership', href: '#leadership' },
            { label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#262626]/80 hover:text-[#262626] transition-colors duration-300 no-underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="./resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-transparent border border-[#262626]/30 text-[#262626] text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2.5 rounded-full transition-all duration-300 hover:border-[#262626] hover:bg-[#262626] hover:text-white no-underline"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Résumé (PDF)</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-[#e4a4bd] text-[#262626] text-[11px] font-black uppercase tracking-[0.2em] px-6 py-2.5 rounded-full transition-transform duration-300 hover:scale-105 active:scale-95 shadow-sm no-underline"
          >
            Hire for Internship
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section
        id="hero"
        className="relative min-h-screen w-full pt-[110px] pb-16 px-6 md:px-12 flex flex-col justify-center max-w-[1720px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          {/* Left Column (7 cols): Editorial Headline & Positioning */}
          <div className="lg:col-span-7 flex flex-col justify-center z-10">
            <RevealUp>
              <div className="label-utility text-[#b35478] mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#b35478] animate-pulse" />
                <span>[ B.E. COMPUTER SCIENCE 3RD YEAR • BMSIT&amp;M BENGALURU ]</span>
              </div>
            </RevealUp>

            <RevealUp delay={100}>
              <h1 className="heading-massive text-[#262626] tracking-tighter select-none">
                PRODUCT
                <br />
                <span className="italic lowercase font-normal text-[#e4a4bd] tracking-normal inline-block pr-4">
                  engineer
                </span>
                <br />
                BUILDER.
              </h1>
            </RevealUp>

            <RevealUp delay={200}>
              <p className="text-xl md:text-2xl text-[#262626]/75 max-w-[34em] font-medium leading-snug mt-6 mb-8">
                3rd-Year Computer Science undergraduate at <b>BMSIT&amp;M</b>. Certified in{' '}
                <b>Product Management (Udemy)</b> with full-stack web engineering expertise. Building
                user-obsessed digital products, zero-trust cloud telemetry on <b>Supabase</b>, and
                high-performance interactive web software.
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
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#262626]/80 hover:text-[#262626] px-4 py-2 border-b border-transparent hover:border-[#262626] transition-all"
                >
                  <FileText className="w-4 h-4 text-[#b35478]" />
                  <span>Download Résumé (PDF)</span>
                </a>

                <a
                  href="https://github.com/suraiyach"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#262626]/80 hover:text-[#262626] px-4 py-2 border-b border-transparent hover:border-[#262626] transition-all"
                >
                  <Github className="w-4 h-4 text-[#262626]" />
                  <span>GitHub Repos</span>
                </a>
              </div>
            </RevealUp>
          </div>

          {/* Right Column (5 cols): 3D Character Card & Floating Concierge Badge */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex items-center justify-center">
            <RevealUp delay={200} className="w-full">
              <div className="group relative w-full aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl bg-[#f5f0eb] border border-[#262626]/5">
                <img
                  src="./suraiya_3d_portrait.jpg"
                  alt="Suraiya C H - 3D Character Portrait"
                  className="w-full h-full object-cover img-luxury-hover"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/75 via-[#262626]/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-8 left-8 right-8 text-white z-10">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#e4a4bd] block mb-1">
                    BMSIT&amp;M • CSE 3RD YEAR
                  </span>
                  <span className="text-2xl font-bold uppercase tracking-tight block">
                    Suraiya C H
                  </span>
                  <span className="text-xs text-white/80 font-medium">
                    Technical PM &amp; Full-Stack Web Developer
                  </span>
                </div>
              </div>
            </RevealUp>

            {/* Floating Concierge Badge: 160px diameter */}
            <div
              className="absolute -bottom-8 -left-6 md:-left-10 w-[160px] h-[160px] rounded-full bg-[#e4a4bd] text-[#262626] flex flex-col items-center justify-center z-20 shadow-xl select-none animate-bounce-slow"
              style={{
                boxShadow: '0 20px 45px -10px rgba(228, 164, 189, 0.55)',
              }}
            >
              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[#262626]/70 mb-0.5">
                INTERN READY
              </span>
              <span className="text-3xl italic font-black leading-none my-0.5">
                PM + SWE
              </span>
              <span className="text-[8px] font-black uppercase tracking-[0.25em] text-center px-3 leading-tight mt-1 text-[#262626]">
                BENGALURU • HYBRID
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE 3-WAY INTERSECT: PRODUCT SENSE + ENGINEERING DEPTH + AUDIENCE EMPATHY */}
      <section id="intersect" className="bg-[#f5f0eb] py-24 px-6 md:px-12 w-full border-y border-[#262626]/10">
        <div className="max-w-[1720px] mx-auto">
          <RevealUp>
            <div className="label-utility text-[#b35478] mb-4">
              [ THE UNFAIR ADVANTAGE • PM + SOFTWARE ENGINEERING ]
            </div>
          </RevealUp>

          <RevealUp delay={100}>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#262626] leading-[0.85]">
                THE PRODUCT &amp;
                <br />
                ENGINEERING PILLARS.
              </h2>
              <p className="text-sm md:text-base text-[#262626]/75 max-w-[34em] font-medium leading-relaxed mt-4 md:mt-0">
                Most PMs can’t speak code with engineers; most developers don’t map customer
                journeys or prioritize backlogs. I bridge both sides effortlessly with real shipment proof.
              </p>
            </div>
          </RevealUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1: Product Management */}
            <RevealUp delay={100}>
              <div className="bg-[#fdf8f3] p-8 md:p-10 rounded-[28px] border border-[#262626]/10 shadow-sm h-full flex flex-col justify-between hover:border-[#e4a4bd] luxury-transition">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#e4a4bd]/35 flex items-center justify-center text-[#b35478] mb-6">
                    <Layers className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] block mb-2">
                    PILLAR 01 • PRODUCT MANAGEMENT (APM / TPM)
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#262626] mb-4">
                    Product Strategy &amp; Discovery
                  </h3>
                  <p className="text-sm text-[#262626]/75 leading-relaxed font-medium mb-6">
                    Certified through Udemy's 13-hour Product Management Masterclass (Cole Mercer &amp;
                    Evan Kimbrell). Skilled at authoring PRDs, user story mapping, backlog prioritization,
                    and conversion funnel analysis.
                  </p>

                  <ul className="space-y-2.5 text-xs md:text-sm text-[#262626]/85 font-semibold">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>PRD Writing &amp; Acceptance Criteria</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Prioritization: RICE, MoSCoW, Kano</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>User Persona &amp; Customer Journey Maps</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Pirate Metrics (AARRR) &amp; Funnels</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-[#262626]/10 flex items-center justify-between text-xs font-bold text-[#b35478]">
                  <span>Certified Product Manager</span>
                  <button
                    onClick={() => setSelectedCert('udemy')}
                    className="hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Inspect Cert</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </RevealUp>

            {/* Pillar 2: Software Engineering & Web Dev */}
            <RevealUp delay={200}>
              <div className="bg-[#fdf8f3] p-8 md:p-10 rounded-[28px] border border-[#262626]/10 shadow-sm h-full flex flex-col justify-between hover:border-[#e4a4bd] luxury-transition">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#e4a4bd]/35 flex items-center justify-center text-[#b35478] mb-6">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] block mb-2">
                    PILLAR 02 • FULL-STACK WEB DEVELOPMENT
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#262626] mb-4">
                    Full-Stack Web &amp; Cloud Systems
                  </h3>
                  <p className="text-sm text-[#262626]/75 leading-relaxed font-medium mb-6">
                    Rigorous CS grounding at BMSIT&amp;M. Experienced in building responsive React frontends,
                    Python anomaly engines, and cloud telemetry using Supabase (PostgreSQL, Auth, Real-time).
                  </p>

                  <ul className="space-y-2.5 text-xs md:text-sm text-[#262626]/85 font-semibold">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>React, TypeScript, Next.js, Modern CSS3</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span><b>Supabase</b> (Auth, Storage, PostgreSQL)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Python, Scikit-learn (ML), SQLite, C++</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Algorithms, Data Structures &amp; Networks</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-[#262626]/10 flex items-center justify-between text-xs font-bold text-[#b35478]">
                  <span>BMSIT CSE 3rd Year</span>
                  <a
                    href="https://github.com/suraiyach"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline flex items-center gap-1 text-[#262626]"
                  >
                    <span>GitHub Repos</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </RevealUp>

            {/* Pillar 3: Real Growth & Audience Empathy */}
            <RevealUp delay={300}>
              <div className="bg-[#fdf8f3] p-8 md:p-10 rounded-[28px] border border-[#262626]/10 shadow-sm h-full flex flex-col justify-between hover:border-[#e4a4bd] luxury-transition">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#e4a4bd]/35 flex items-center justify-center text-[#b35478] mb-6">
                    <Flame className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] block mb-2">
                    PILLAR 03 • AUDIENCE GROWTH &amp; EMPATHY
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#262626] mb-4">
                    Proven Attention &amp; Growth
                  </h3>
                  <p className="text-sm text-[#262626]/75 leading-relaxed font-medium mb-6">
                    Hands-on proof of understanding what makes people click, watch, and engage. Scaled a
                    personal page to 2,000+ followers and 110K+ monthly impressions with 100% organic reach.
                  </p>

                  <ul className="space-y-2.5 text-xs md:text-sm text-[#262626]/85 font-semibold">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span><b>110K+ Monthly Views</b> on Meta Dashboard</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span><b>2,000+ Organic Followers</b> (@surrayaa_)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>A/B Hook Formulation (First 3 Seconds)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Community Feedback Loops &amp; DM Triage</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-[#262626]/10 flex items-center justify-between text-xs font-bold text-[#b35478]">
                  <span>Instagram @surrayaa_</span>
                  <a
                    href="https://instagram.com/surrayaa_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline flex items-center gap-1 text-[#262626]"
                  >
                    <span>View Page</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </RevealUp>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE PROJECTS & REAL TECHNICAL SHIPMENTS */}
      <section id="projects" className="py-28 px-6 md:px-12 max-w-[1720px] mx-auto w-full">
        <RevealUp>
          <div className="label-utility text-[#b35478] mb-4">
            [ REAL SHIPMENTS • TECHNICAL CODE &amp; PRODUCT CASE STUDIES ]
          </div>
        </RevealUp>

        <RevealUp delay={100}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#262626] leading-[0.85]">
              FEATURED
              <br />
              PROJECTS.
            </h2>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 mt-6 md:mt-0 p-1.5 rounded-full bg-[#f5f0eb] border border-[#262626]/10">
              <button
                onClick={() => setActiveRolePillar('all')}
                className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                  activeRolePillar === 'all'
                    ? 'bg-[#262626] text-white shadow-sm'
                    : 'text-[#262626]/70 hover:text-[#262626]'
                }`}
              >
                All Projects
              </button>
              <button
                onClick={() => setActiveRolePillar('pm')}
                className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                  activeRolePillar === 'pm'
                    ? 'bg-[#b35478] text-white shadow-sm'
                    : 'text-[#262626]/70 hover:text-[#262626]'
                }`}
              >
                Product Specs (PM)
              </button>
              <button
                onClick={() => setActiveRolePillar('swe')}
                className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                  activeRolePillar === 'swe'
                    ? 'bg-[#262626] text-white shadow-sm'
                    : 'text-[#262626]/70 hover:text-[#262626]'
                }`}
              >
                Web Dev &amp; Software
              </button>
            </div>
          </div>
        </RevealUp>

        {/* Project 1: Flagship TraceX with Interactive Telemetry Terminal */}
        <RevealUp delay={100}>
          <div className="bg-[#fdf8f3] rounded-[32px] border border-[#262626]/10 overflow-hidden shadow-xl p-8 md:p-12 mb-16 hover:border-[#e4a4bd] luxury-transition">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 6 cols: Project details */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#b35478]/15 text-[#b35478] text-[10px] font-black uppercase tracking-widest border border-[#b35478]/25">
                      FLAGSHIP PRODUCT &amp; CLOUD ARCHITECTURE
                    </span>
                    <span className="text-xs font-bold text-[#262626]/60">BMSIT CSE INDIVIDUAL PROJECT</span>
                  </div>

                  <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#262626] mb-4">
                    TraceX &amp; TraceX Sentinel
                  </h3>

                  <p className="text-base text-[#262626]/80 font-medium leading-relaxed mb-6">
                    An AI-assisted digital forensics framework and zero-trust Chrome browser sentinel that
                    addresses enterprise <b>alert fatigue</b>. By shifting from isolated alert triggers to
                    15-minute activity session correlation, TraceX cuts false positives by 48%.
                  </p>

                  {/* Dual Lenses */}
                  <div className="space-y-4 mb-6">
                    <div className="p-4 rounded-2xl bg-[#f5f0eb] border-l-4 border-[#b35478]">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#b35478] block mb-1 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        <span>PRODUCT MANAGER (PRD) LENS</span>
                      </span>
                      <p className="text-xs text-[#262626]/85 font-medium leading-relaxed">
                        • <b>Pain Point:</b> Security teams overwhelmed by routine user actions (traveling, on-call maintenance).<br/>
                        • <b>PRD Scope:</b> Scoped automated zero-trust browser sentinel extension with real-time SOC reporting.<br/>
                        • <b>Key Metric:</b> Benchmarked 48% reduction in false positives across ablation test datasets.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#f5f0eb] border-l-4 border-[#262626]">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#262626] block mb-1 flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>SOFTWARE ENGINEER (CODE) LENS</span>
                      </span>
                      <p className="text-xs text-[#262626]/85 font-medium leading-relaxed">
                        • <b>Cloud Pipeline:</b> Dispatches non-blocking async JSON telemetry to <b>Supabase</b> (<code>events</code> &amp; <code>chains</code> tables).<br/>
                        • <b>Core Algorithms:</b> IsolationForest anomaly scorer + longitudinal IP baselining + SHA-256 chain-of-custody.<br/>
                        • <b>Stack:</b> Python, Pandas, Scikit-learn, SQLite, Chrome Extension API, Supabase BaaS.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {['Python', 'Supabase', 'Chrome Extension', 'Scikit-Learn', 'PostgreSQL', 'SQLite3'].map((t) => (
                      <span key={t} className="px-3 py-1 rounded-md bg-[#262626]/5 font-mono text-[11px] font-semibold">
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
                    className="inline-flex items-center gap-2 bg-[#262626] text-white text-xs font-black uppercase tracking-wider px-6 py-3 rounded-full hover:bg-[#b35478] transition-colors no-underline"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repo</span>
                  </a>

                  <a
                    href="https://cgckgmyyvztgvpvokiff.supabase.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#262626]/30 text-[#262626] text-xs font-black uppercase tracking-wider px-6 py-3 rounded-full hover:border-[#262626] no-underline"
                  >
                    <Database className="w-4 h-4 text-[#b35478]" />
                    <span>Supabase Cloud Endpoint</span>
                  </a>
                </div>
              </div>

              {/* Right 6 cols: Live Interactive Telemetry Terminal Simulator */}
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
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e4a4bd] text-[#262626] text-[10px] font-black uppercase tracking-wider hover:scale-105 transition-transform disabled:opacity-50 cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      <span>{simRunning ? 'Executing...' : 'Run Live Event Simulation'}</span>
                    </button>
                  </div>

                  <p className="text-white/60 text-[11px] mb-3 leading-relaxed">
                    # Interactive simulation demonstrating real-time browser anomaly ingestion and dispatch to Suraiya's live Supabase endpoint:
                  </p>

                  <div className="p-4 rounded-xl bg-black/60 border border-white/5 overflow-x-auto max-h-[300px]">
                    <pre className="text-emerald-400 font-mono text-[11px] leading-relaxed whitespace-pre-wrap">
                      {simOutput ||
                        `$ curl -X POST https://cgckgmyyvztgvpvokiff.supabase.co/rest/v1/events \\
  -H "apikey: SUPABASE_ANON_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "event": "AUTH_ATTEMPT", "user": "admin_ops", "delta_min": 14.2 }'

Click 'Run Live Event Simulation' above to inspect live pipeline dispatch...`}
                    </pre>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] text-white/50">
                  <span>Supabase Project: cgckgmyyvztgvpvokiff</span>
                  <span className="text-[#e4a4bd]">IsolationForest v1.2</span>
                </div>
              </div>
            </div>
          </div>
        </RevealUp>

        {/* Project 2: J.A.R.V.I.S. Ambient 3D Voice Assistant */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          <RevealUp delay={100}>
            <div className="bg-[#fdf8f3] rounded-[28px] border border-[#262626]/10 overflow-hidden shadow-lg p-8 flex flex-col justify-between h-full hover:border-[#e4a4bd] luxury-transition">
              <div>
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#f5f0eb] border border-[#262626]/10 mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
                    alt="J.A.R.V.I.S."
                    className="w-full h-full object-cover img-luxury-hover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#fdf8f3]/90 backdrop-blur-md text-[#b35478] text-[9px] font-black uppercase tracking-widest border border-[#262626]/10">
                      CONVERSATIONAL AI &amp; WEBGL
                    </span>
                  </div>
                </div>

                <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] mb-3">
                  J.A.R.V.I.S. Ambient Voice Assistant
                </h3>
                <p className="text-sm text-[#262626]/75 font-medium leading-relaxed mb-6">
                  A browser voice assistant with an Iron Man holographic interface. Executes real-world
                  tools (web search, email triage, device commands) through a headless Claude Code local bridge.
                </p>

                <div className="p-4 rounded-xl bg-[#f5f0eb] border-l-4 border-[#b35478] mb-4">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#b35478] block mb-1">
                    PM ANGLE • ZERO-FRICTION USER JOURNEY
                  </span>
                  <p className="text-xs text-[#262626]/85 font-medium leading-relaxed">
                    Designed single-command wake interactions eliminating API key friction and lowering
                    drop-off. Used streaming audio to achieve sub-800ms perceived response latency.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#f5f0eb] border-l-4 border-[#262626] mb-6">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#262626] block mb-1">
                    DEV ANGLE • REACT + THREE.JS + CUSTOM GLSL
                  </span>
                  <p className="text-xs text-[#262626]/85 font-medium leading-relaxed">
                    Engineered audio-reactive GLSL vertex/fragment shaders and Node.js WebSocket bridge
                    orchestrating autonomous computer tools.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#262626]/10 flex items-center justify-between">
                <a
                  href="https://github.com/suraiyach"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#262626] hover:text-[#b35478]"
                >
                  <Github className="w-4 h-4" />
                  <span>Inspect Code on GitHub</span>
                </a>
                <span className="text-xs font-mono text-[#b35478] font-bold">React • Three.js</span>
              </div>
            </div>
          </RevealUp>

          {/* Project 3: OmniCatalog & Smart Checkout */}
          <RevealUp delay={200}>
            <div className="bg-[#fdf8f3] rounded-[28px] border border-[#262626]/10 overflow-hidden shadow-lg p-8 flex flex-col justify-between h-full hover:border-[#e4a4bd] luxury-transition">
              <div>
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#f5f0eb] border border-[#262626]/10 mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
                    alt="OmniCatalog"
                    className="w-full h-full object-cover img-luxury-hover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#fdf8f3]/90 backdrop-blur-md text-[#b35478] text-[9px] font-black uppercase tracking-widest border border-[#262626]/10">
                      CONVERSION RATE OPTIMIZATION
                    </span>
                  </div>
                </div>

                <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] mb-3">
                  OmniCatalog &amp; Smart Checkout
                </h3>
                <p className="text-sm text-[#262626]/75 font-medium leading-relaxed mb-6">
                  A high-speed e-commerce discovery engine with debounced search, persistent basket state, and
                  zero-page-reload checkout cutting time-to-cart by 35%.
                </p>

                <div className="p-4 rounded-xl bg-[#f5f0eb] border-l-4 border-[#b35478] mb-4">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#b35478] block mb-1">
                    PM ANGLE • FUNNEL DROPOFF RESOLUTION
                  </span>
                  <p className="text-xs text-[#262626]/85 font-medium leading-relaxed">
                    Mapped user friction across cart abandonment; streamlined checkout into accessible modal
                    dialogs with instant feedback toasts.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#f5f0eb] border-l-4 border-[#262626] mb-6">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#262626] block mb-1">
                    DEV ANGLE • PURE JAVASCRIPT STATE SYNC
                  </span>
                  <p className="text-xs text-[#262626]/85 font-medium leading-relaxed">
                    Implemented client-side fuzzy filtering and in-memory Map basket management with
                    re-render-free DOM updates.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#262626]/10 flex items-center justify-between">
                <a
                  href="https://github.com/suraiyach"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#262626] hover:text-[#b35478]"
                >
                  <Github className="w-4 h-4" />
                  <span>Inspect Code on GitHub</span>
                </a>
                <span className="text-xs font-mono text-[#b35478] font-bold">JavaScript • UX</span>
              </div>
            </div>
          </RevealUp>
        </div>
      </section>

      {/* 5. VERIFIED CERTIFICATIONS GALLERY WITH LIGHTBOX MODAL */}
      <section
        id="certifications"
        className="bg-[#f5f0eb] py-28 px-6 md:px-12 w-full border-t border-[#262626]/10"
      >
        <div className="max-w-[1720px] mx-auto">
          <RevealUp>
            <div className="label-utility text-[#b35478] mb-4">
              [ VERIFIED CREDENTIALS &amp; FORMAL ACCREDITATIONS ]
            </div>
          </RevealUp>

          <RevealUp delay={100}>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#262626] leading-[0.85]">
                VERIFIED
                <br />
                CERTIFICATES.
              </h2>
              <p className="text-sm text-[#262626]/75 max-w-[28em] font-medium leading-relaxed mt-4 md:mt-0">
                Official credentials in Product Management and Digital Marketing. Click any certificate to
                inspect the high-resolution authenticated document.
              </p>
            </div>
          </RevealUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Cert 1: Udemy Product Manager */}
            <RevealUp delay={100}>
              <div className="bg-[#fdf8f3] rounded-[24px] p-8 border border-[#262626]/10 shadow-lg flex flex-col justify-between group hover:border-[#e4a4bd] luxury-transition">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] block mb-1">
                        UDEMY ACCREDITATION • 13 TOTAL HOURS
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#262626]">
                        Become a Product Manager
                      </h3>
                      <p className="text-xs text-[#262626]/60 font-semibold mt-1">
                        Instructors: Cole Mercer &amp; Evan Kimbrell
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-[#e4a4bd] text-[#262626] flex items-center justify-center font-bold">
                      ✓
                    </div>
                  </div>

                  {/* Certificate Image Preview */}
                  <div
                    onClick={() => setSelectedCert('udemy')}
                    className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black/5 cursor-pointer border border-[#262626]/10 mb-6 group-hover:shadow-md luxury-transition"
                  >
                    <img
                      src="./certificates/udemy_pm_certificate.jpg"
                      alt="Udemy PM Certificate - Suraiya C H"
                      className="w-full h-full object-cover img-luxury-hover"
                    />
                    <div className="absolute inset-0 bg-[#262626]/30 opacity-0 group-hover:opacity-100 luxury-transition flex items-center justify-center">
                      <span className="bg-[#fdf8f3] text-[#262626] text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect Full Certificate</span>
                      </span>
                    </div>
                  </div>

                  <ul className="text-xs text-[#262626]/80 space-y-2 font-medium mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>PRD authoring, user story mapping &amp; cross-functional alignment</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Prioritization matrices (RICE, Kano Model, MoSCoW)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Product analytics, funnel drop-offs, and retention optimization</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#262626]/10 flex items-center justify-between text-[11px] font-bold text-[#262626]/60">
                  <span>Certificate ID: UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161</span>
                  <span className="text-[#b35478]">Sept 2026</span>
                </div>
              </div>
            </RevealUp>

            {/* Cert 2: UniAthena / Cambridge Digital Marketing */}
            <RevealUp delay={200}>
              <div className="bg-[#fdf8f3] rounded-[24px] p-8 border border-[#262626]/10 shadow-lg flex flex-col justify-between group hover:border-[#e4a4bd] luxury-transition">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] block mb-1">
                        CAMBRIDGE INTL QUALIFICATIONS (UK)
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#262626]">
                        Basics of Digital Marketing
                      </h3>
                      <p className="text-xs text-[#262626]/60 font-semibold mt-1">
                        UniAthena in partnership with Cambridge International Qualifications, UK
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-[#e4a4bd] text-[#262626] flex items-center justify-center font-bold">
                      ✓
                    </div>
                  </div>

                  {/* Certificate Image Preview */}
                  <div
                    onClick={() => setSelectedCert('uniathena')}
                    className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black/5 cursor-pointer border border-[#262626]/10 mb-6 group-hover:shadow-md luxury-transition"
                  >
                    <img
                      src="./certificates/uniathena_marketing_certificate.jpg"
                      alt="UniAthena Cambridge Digital Marketing Certificate - Suraiya C H"
                      className="w-full h-full object-cover img-luxury-hover"
                    />
                    <div className="absolute inset-0 bg-[#262626]/30 opacity-0 group-hover:opacity-100 luxury-transition flex items-center justify-center">
                      <span className="bg-[#fdf8f3] text-[#262626] text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect Full Certificate</span>
                      </span>
                    </div>
                  </div>

                  <ul className="text-xs text-[#262626]/80 space-y-2 font-medium mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Full customer acquisition, activation, and retention mechanics</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Multi-channel allocation, campaign budgeting &amp; segmentation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#b35478]" />
                      <span>Verified blockchain authentication ID: 4622-3917-8644</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#262626]/10 flex items-center justify-between text-[11px] font-bold text-[#262626]/60">
                  <span>Blockchain ID: 4622-3917-8644</span>
                  <span className="text-[#b35478]">Sept 2026</span>
                </div>
              </div>
            </RevealUp>
          </div>
        </div>
      </section>

      {/* 6. LEADERSHIP & COMMUNICATION */}
      <section id="leadership" className="py-28 px-6 md:px-12 max-w-[1720px] mx-auto w-full">
        <RevealUp>
          <div className="label-utility text-[#b35478] mb-4">
            [ LEADERSHIP, STRATEGY &amp; STAKEHOLDER COMMUNICATION ]
          </div>
        </RevealUp>

        <RevealUp delay={100}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#262626] leading-[0.85]">
              LEADERSHIP &amp;
              <br />
              COMMUNICATION.
            </h2>
            <p className="text-sm md:text-base text-[#262626]/75 max-w-[32em] font-medium leading-relaxed mt-4 md:mt-0">
              Crucial qualities for both Product Managers and Engineers: clarity of thought,
              unwavering resilience under pressure, and the poise to rally teams toward a vision.
            </p>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Item 1: National Level Tug of War Captaincy */}
          <RevealUp delay={100}>
            <div className="p-10 rounded-[28px] bg-[#f5f0eb] border border-[#262626]/10 flex flex-col justify-between h-full hover:bg-[#e4a4bd] luxury-transition group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#fdf8f3] flex items-center justify-center text-[#b35478] mb-6 shadow-sm group-hover:text-[#262626] luxury-transition">
                  <Trophy className="w-7 h-7" />
                </div>

                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] group-hover:text-[#262626] block mb-2">
                  NATIONAL CHAMPIONSHIP ATHLETICS
                </span>

                <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] mb-4">
                  Team Captain — National Tug of War Championship
                </h3>

                <p className="text-sm text-[#262626]/80 leading-relaxed font-medium">
                  Led team strategy, synchronized execution, and team morale under national-level
                  competitive pressure at age 14. Learned firsthand that success in any team project
                  relies on rhythm, mutual accountability, and decisive tactical shifts under pressure.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#262626]/15 text-xs font-bold uppercase tracking-wider text-[#262626]/70">
                Grit • Strategic Coordination • High-Stakes Focus
              </div>
            </div>
          </RevealUp>

          {/* Item 2: Toastmasters International */}
          <RevealUp delay={200}>
            <div className="p-10 rounded-[28px] bg-[#f5f0eb] border border-[#262626]/10 flex flex-col justify-between h-full hover:bg-[#e4a4bd] luxury-transition group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#fdf8f3] flex items-center justify-center text-[#b35478] mb-6 shadow-sm group-hover:text-[#262626] luxury-transition">
                  <Mic className="w-7 h-7" />
                </div>

                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] group-hover:text-[#262626] block mb-2">
                  STRUCTURED PUBLIC SPEAKING
                </span>

                <h3 className="text-3xl font-black uppercase tracking-tight text-[#262626] mb-4">
                  Active Member — Toastmasters International
                </h3>

                <p className="text-sm text-[#262626]/80 leading-relaxed font-medium">
                  Regularly practicing structured impromptu communication, persuasive presentation,
                  and constructive feedback in an international peer-led forum. Equipped with the
                  executive poise to pitch product roadmaps, lead team sprint reviews, and align
                  cross-functional stakeholders.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#262626]/15 text-xs font-bold uppercase tracking-wider text-[#262626]/70">
                Executive Presence • Persuasive Storytelling • Active Listening
              </div>
            </div>
          </RevealUp>
        </div>
      </section>

      {/* 7. WHY HIRE SURAIYA C H FOR YOUR INTERNSHIP */}
      <section className="py-24 px-6 md:px-12 max-w-[1720px] mx-auto w-full">
        <RevealUp>
          <div className="p-10 md:p-16 rounded-[32px] bg-[#e4a4bd] text-[#262626] relative overflow-hidden shadow-2xl">
            <div className="max-w-[1000px]">
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-[#262626]/80 block mb-4">
                [ THE CANDIDATE VALUE PROPOSITION ]
              </span>

              <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-[0.95] mb-8">
                HIGH AGENCY. TECHNICAL GROUNDING. PRODUCT OBSESSION.
              </h3>

              <p className="text-lg md:text-2xl font-medium leading-relaxed mb-6 text-[#262626]/90">
                You get an intern who doesn’t require hand-holding: I can write software, inspect
                pull requests, map customer journeys, write clean PRDs, and rally a team toward
                measurable results.
              </p>

              <p className="text-base md:text-xl font-medium leading-relaxed text-[#262626]/85">
                Whether you need a <b>Technical Product Management (APM / TPM) Intern</b> who can
                work shoulder-to-shoulder with engineering, or a <b>Full-Stack Web Development
                Intern</b> who truly cares about the end-user experience, I’m ready to contribute
                from Day 1.
              </p>
            </div>
          </div>
        </RevealUp>
      </section>

      {/* 8. CONTACT & FOOTER */}
      <footer id="contact" className="bg-[#f5f0eb] pt-24 pb-12 px-6 md:px-12 w-full border-t border-[#262626]/10">
        <div className="max-w-[1720px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20">
            {/* Left 6 cols: Direct Outreach */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#b35478] block mb-2">
                  LET'S CONNECT
                </span>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-[#262626] leading-none mb-6">
                  OPEN FOR
                  <br />
                  INTERNSHIP.
                </h2>
                <p className="text-base text-[#262626]/75 font-medium leading-relaxed max-w-[32em] mb-8">
                  Available for Product Management (APM / TPM) and Web Development / Software
                  Engineering internships (Hybrid / Remote / Bengaluru).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 bg-[#262626] text-white text-xs font-black uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-all duration-300 hover:bg-[#b35478] hover:shadow-lg cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Mail className="w-4 h-4" />}
                  <span>{copiedEmail ? 'Email Copied!' : 'suraiyach7@gmail.com'}</span>
                </button>

                <a
                  href="tel:8618507870"
                  className="inline-flex items-center gap-2 bg-[#fdf8f3] border border-[#262626]/20 text-[#262626] text-xs font-black uppercase tracking-[0.2em] px-6 py-4 rounded-full transition-all duration-300 hover:border-[#262626] no-underline"
                >
                  <Phone className="w-4 h-4" />
                  <span>+91 8618507870</span>
                </a>
              </div>
            </div>

            {/* Right 6 cols: Directory & Profiles */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-12">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] underline underline-offset-8 decoration-2 decoration-[#b35478] mb-8">
                  DIRECT CHANNELS
                </h4>
                <ul className="space-y-4 list-none p-0 m-0 text-sm font-bold text-[#262626]">
                  <li className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#b35478]" />
                    <a
                      href="mailto:suraiyach7@gmail.com"
                      className="hover:text-[#b35478] transition-colors no-underline text-[#262626]"
                    >
                      suraiyach7@gmail.com
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#b35478]" />
                    <a
                      href="tel:8618507870"
                      className="hover:text-[#b35478] transition-colors no-underline text-[#262626]"
                    >
                      +91 8618507870
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Github className="w-4 h-4 text-[#b35478]" />
                    <a
                      href="https://github.com/suraiyach"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#b35478] transition-colors no-underline text-[#262626]"
                    >
                      github.com/suraiyach
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-[#262626]/70">
                    <Compass className="w-4 h-4 text-[#b35478]" />
                    <span>Bengaluru, Karnataka (BMSIT&amp;M)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b35478] underline underline-offset-8 decoration-2 decoration-[#b35478] mb-8">
                  DOCUMENTS &amp; CREDENTIALS
                </h4>
                <ul className="space-y-4 list-none p-0 m-0">
                  <li>
                    <a
                      href="./resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-wider text-[#262626] hover:text-[#b35478] transition-colors no-underline flex items-center justify-between py-1 border-b border-[#262626]/10"
                    >
                      <span>PM &amp; SWE Résumé (PDF)</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#b35478]" />
                    </a>
                  </li>
                  <li>
                    <button
                      onClick={() => setSelectedCert('udemy')}
                      className="w-full text-left text-xs font-bold uppercase tracking-wider text-[#262626] hover:text-[#b35478] transition-colors no-underline flex items-center justify-between py-1 border-b border-[#262626]/10 cursor-pointer"
                    >
                      <span>Udemy PM Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#b35478]" />
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setSelectedCert('uniathena')}
                      className="w-full text-left text-xs font-bold uppercase tracking-wider text-[#262626] hover:text-[#b35478] transition-colors no-underline flex items-center justify-between py-1 border-b border-[#262626]/10 cursor-pointer"
                    >
                      <span>Cambridge Marketing Cert</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#b35478]" />
                    </button>
                  </li>
                  <li>
                    <a
                      href="https://cgckgmyyvztgvpvokiff.supabase.co"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-wider text-[#262626] hover:text-[#b35478] transition-colors no-underline flex items-center justify-between py-1 border-b border-[#262626]/10"
                    >
                      <span>Supabase Cloud Endpoint</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#b35478]" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-[#262626]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] font-bold uppercase tracking-[0.2em] text-[#262626]/50">
            <div>
              © {new Date().getFullYear()} SURAIYA C H • B.E. COMPUTER SCIENCE &amp; ENGINEERING (BMSIT&amp;M)
            </div>

            <div className="flex items-center gap-4">
              <span>BENGALURU, KARNATAKA</span>
              <span>•</span>
              <a href="#hero" className="hover:text-[#262626] transition-colors no-underline">
                BACK TO TOP ↑
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* CERTIFICATE LIGHTBOX MODAL */}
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
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-sm text-gray-700 transition-colors"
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
