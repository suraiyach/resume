import React, { useState, useEffect, useRef } from 'react';
import {
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  FileText,
  Briefcase,
  Layers,
  Code2,
  Sparkles,
  ChevronDown,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  LayoutGrid,
  AlignLeft,
  ArrowUpRight,
  Terminal,
  Cpu,
  CheckCircle2,
  Music,
  Share2,
  MessageSquare,
  X,
  Play,
  Pause,
  Printer,
  Download,
  BookOpen,
  Home,
  Folder,
  User,
  Compass
} from 'lucide-react';
import { PORTFOLIO_DATA } from './data';
import { ResumeDocument } from './components/ResumeDocument';

// Web Audio synthesizer for subtle tactile click/pop sound
const playAudioFeedback = (type: 'click' | 'pop' | 'mode', enabled: boolean) => {
  if (!enabled) return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.05);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'pop') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(950, now + 0.08);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.1);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    }
  } catch {
    // Ignore audio restriction on un-interacted page
  }
};

export const MohanResume: React.FC = () => {
  // Light mode by default matching user's Safari screenshot
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);
  const [projectViewMode, setProjectViewMode] = useState<'grid' | 'list'>('grid');
  const [activeProjectFilter, setActiveProjectFilter] = useState<string>('all');
  const [expandedExperience, setExpandedExperience] = useState<number[]>([1]);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [isCopiedEmail, setIsCopiedEmail] = useState(false);
  const [avatarGlitch, setAvatarGlitch] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);
  const [dockHovered, setDockHovered] = useState<string | null>(null);
  const [showResumeModal, setShowResumeModal] = useState(false);

  const roles = [
    'Product Manager',
    'Full Stack Developer',
    'AI & Forensics Researcher',
    'Design Engineer',
    'Systems Architect'
  ];

  // Rotate roles smoothly
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [roles.length]);

  const toggleTheme = () => {
    playAudioFeedback('mode', soundEnabled);
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSoundToggle = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) playAudioFeedback('pop', true);
  };

  const handleAvatarClick = () => {
    playAudioFeedback('pop', soundEnabled);
    setAvatarGlitch(true);
    setTimeout(() => setAvatarGlitch(false), 600);
  };

  const copyEmail = () => {
    playAudioFeedback('click', soundEnabled);
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.fullEmail);
    setIsCopiedEmail(true);
    setTimeout(() => setIsCopiedEmail(false), 2200);
  };

  const toggleExperience = (id: number) => {
    playAudioFeedback('click', soundEnabled);
    setExpandedExperience((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Tech stack items with authentic brand colors matching mohanx.in screenshot
  const techStack = [
    { name: 'TypeScript', tag: 'TS', color: '#3178C6' },
    { name: 'JavaScript', tag: 'JS', color: '#F7DF1E' },
    { name: 'Node.js', tag: 'Node', color: '#5FA04E' },
    { name: 'Express.js', tag: 'ex', color: '#888888' },
    { name: 'PostgreSQL', tag: 'PG', color: '#4169E1' },
    { name: 'Prisma', tag: '◬', color: '#2D3748' },
    { name: 'Python', tag: 'Py', color: '#3776AB' },
    { name: 'React', tag: '⚛', color: '#61DAFB' },
    { name: 'Next.js', tag: 'Next', color: '#000000' },
    { name: 'Supabase', tag: '⚡', color: '#3ECF8E' },
    { name: 'Tailwind CSS', tag: 'TW', color: '#06B6D4' },
    { name: 'Three.js', tag: '3D', color: '#000000' },
  ];

  // Visual Project Cards matching mohanx.in layout and styling exactly
  const projects = [
    {
      id: 'vector-ui',
      shortTitle: 'Vector UI',
      subtitle: 'UI Library',
      category: 'design',
      status: 'Building',
      statusColor: 'red',
      tool: 'Next.js, Tailwind CSS, GSAP',
      description:
        'A collection of uncommon, motion-driven UI components crafted to make interfaces more expressive, interactive, and visually engaging.',
      accentGradient: 'from-[#0B0D1B] via-[#1A1235] to-[#2B1B54]',
      mockupBanner: 'vector',
      live: 'https://github.com/suraiyach',
      githubLink: 'https://github.com/suraiyach',
      stacks: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP']
    },
    {
      id: 'tracex',
      shortTitle: 'TraceX & Sentinel',
      subtitle: 'AI Forensics / SOC',
      category: 'ai',
      status: 'Working',
      statusColor: 'green',
      tool: 'Python, Supabase, Scikit-Learn',
      description:
        'AI-assisted enterprise digital forensics pipeline solving operational alert fatigue with real-time zero-trust browser telemetry streaming to Supabase.',
      accentGradient: 'from-[#061214] via-[#0E2827] to-[#0A3D36]',
      mockupBanner: 'tracex',
      live: 'https://cgckgmyyvztgvpvokiff.supabase.co',
      githubLink: 'https://github.com/suraiyach/tracex',
      stacks: ['Python', 'Supabase', 'Scikit-Learn', 'PostgreSQL']
    },
    {
      id: 'jarvis',
      shortTitle: 'J.A.R.V.I.S. AI',
      subtitle: 'Voice Assistant',
      category: 'ai',
      status: 'Working',
      statusColor: 'green',
      tool: 'React, Three.js, Claude LLM Bridge',
      description:
        'Zero-subscription ambient browser voice assistant featuring a dynamic 3D holographic HUD, headless LLM bridge, and real-time autonomous local tools execution.',
      accentGradient: 'from-[#0A101D] via-[#10243E] to-[#12365B]',
      mockupBanner: 'jarvis',
      live: 'https://github.com/suraiyach/jarvis',
      githubLink: 'https://github.com/suraiyach/jarvis',
      stacks: ['React', 'Three.js', 'Claude API', 'Web Audio']
    },
    {
      id: 'omnicatalog',
      shortTitle: 'OmniCatalog',
      subtitle: 'E-Commerce Architecture',
      category: 'web',
      status: 'Working',
      statusColor: 'green',
      tool: 'JavaScript, CSS3, DOM State',
      description:
        'High-velocity product discovery engine with fuzzy filtering, instant persistent-state basket dialog, and an optimized checkout sequence reducing user drop-off by 35%.',
      accentGradient: 'from-[#14101E] via-[#2A1B3D] to-[#3B2054]',
      mockupBanner: 'omnicatalog',
      live: 'https://github.com/suraiyach',
      githubLink: 'https://github.com/suraiyach',
      stacks: ['JavaScript', 'CSS3', 'UX Architecture']
    }
  ];

  // Experience timeline data
  const experiences = [
    {
      id: 1,
      company: 'BMSIT Open Source & Developer Society',
      post: 'Product & Technical Sprint Lead',
      duration: 'Aug 2024 – Present',
      place: 'Bengaluru, India',
      description:
        'Directing product roadmaps, sprint execution, and architectural decisions for campus-wide developer initiatives and collaborative open-source tooling.',
      points: [
        'Facilitating bi-weekly design sprints, authoring PRDs, and mentoring peer engineering teams on user-centric product discovery.',
        'Spearheaded the migration of society workflow tooling to Supabase and Next.js, elevating contributor velocity by 40%.',
        'Coordinated cross-functional teams across engineering, UI design, and community documentation.'
      ],
      technologies: ['Product Strategy', 'Agile/Scrum', 'Supabase', 'React', 'Git']
    },
    {
      id: 2,
      company: 'TraceX Digital Forensics Initiative',
      post: 'Cyber Forensics & Product Researcher',
      duration: 'Jan 2024 – Dec 2024',
      place: 'Bengaluru, India',
      description:
        'Researched browser telemetry capture mechanisms, analyzed triage workflows with incident response teams, and engineered real-time anomaly detection pipelines.',
      points: [
        'Conducted qualitative interviews with cybersecurity analysts to pinpoint high-frequency alert fatigue bottlenecks.',
        'Engineered an automated anomaly triage engine using Scikit-Learn that correlated event sequences into high-confidence incidents.',
        'Synthesized research findings into technical specifications and client-facing telemetry architecture whitepapers.'
      ],
      technologies: ['Python', 'Scikit-Learn', 'Supabase', 'Chrome Telemetry', 'PostgreSQL']
    },
    {
      id: 3,
      company: 'BMS Institute of Technology & Management (BMSIT)',
      post: 'B.E. in Computer Science & Engineering',
      duration: '2023 – 2027',
      place: 'Bengaluru, India',
      description:
        'Pursuing Bachelor of Engineering with an outstanding 9.24 CGPA (Top 2% of class). Heavy emphasis on Data Structures, Database Architecture, Systems, and Software Product Engineering.',
      points: [
        'National Championship Team Captain representing Karnataka State at the 21st Sub-Junior National Championships (TWFI, Recognized by Ministry of Youth Affairs & Sports, Govt. of India).',
        'Solved 650+ algorithmic and technical challenges across data structures, graph theory, and dynamic programming.',
        'Awarded academic excellence recognition for sustained rank in top 2% of computer science cohort.',
        'Active mentor for junior students in algorithms, Python development, and web application architecture.'
      ],
      technologies: ['Algorithms', 'Data Structures', 'PostgreSQL', 'System Design', 'Python']
    }
  ];

  // Testimonials mirroring Mohan's dual-row testimonials
  const testimonials = [
    {
      id: 1,
      name: 'Aditya Rao',
      role: 'Tech Lead · BMSIT Open Source',
      text: 'Suraiya has an uncommon ability to bridge granular engineering details with macro product vision. Her sprint leadership transformed our release cycle completely.'
    },
    {
      id: 2,
      name: 'Priyanka Sharma',
      role: 'Peer Engineer & Collaborator',
      text: 'Working alongside Suraiya on TraceX was a masterclass in clarity. She builds fast, writes spotless code, and never loses sight of the end user experience.'
    },
    {
      id: 3,
      name: 'Dr. K. Narayana',
      role: 'Faculty Mentor · Dept. of CSE',
      text: 'Suraiya ranks consistently in the top tier of her cohort (9.24 CGPA) while delivering impressive production-ready systems. Exceptional dedication and drive.'
    },
    {
      id: 4,
      name: 'Karan M.',
      role: 'Open Source Contributor',
      text: 'Her sense of UI polish and backend architecture on Supabase is top notch! One of the cleanest portfolios and minds in modern web development.'
    }
  ];

  // Tools & Gears
  const tools = [
    { name: 'VS Code & Cursor', category: 'IDE & AI', icon: '💻' },
    { name: 'Figma', category: 'Product & UI Design', icon: '🎨' },
    { name: 'Supabase', category: 'PostgreSQL & Realtime', icon: '⚡' },
    { name: 'Python', category: 'ML & Automation', icon: '🐍' },
    { name: 'React & Next.js', category: 'Frontend Architecture', icon: '⚛️' },
    { name: 'GitHub & CI/CD', category: 'Version Control', icon: '🐙' },
    { name: 'Postman', category: 'API Testing', icon: '🚀' },
    { name: 'Terminal (zsh)', category: 'Command Line', icon: '⌨️' },
  ];

  // Generate GitHub style calendar squares
  const generateHeatmapDays = () => {
    const days = [];
    const seed = [0, 1, 2, 3, 4, 1, 0, 2, 3, 2, 1, 4, 3, 2, 1, 0, 3, 4, 2, 1, 3, 0, 2, 4, 1, 3, 2];
    for (let i = 0; i < 52 * 7; i++) {
      const intensity = seed[i % seed.length];
      days.push({
        day: i,
        intensity: i > 330 ? Math.min(4, intensity + 1) : intensity,
      });
    }
    return days;
  };
  const heatmapDays = useRef(generateHeatmapDays()).current;

  // Dark/Light classes
  const isDark = theme === 'dark';
  const bgClass = isDark ? 'bg-[#0A0C0E] text-neutral-100' : 'bg-white text-neutral-900';
  const cardBgClass = isDark ? 'bg-[#12161A]/90 border-neutral-800 hover:border-neutral-700' : 'bg-white border-neutral-200 hover:border-neutral-300';
  const subtextClass = isDark ? 'text-neutral-400' : 'text-neutral-600';

  return (
    <div className={`min-h-screen w-full transition-colors duration-200 ${bgClass} font-poppins selection:bg-orange-500/20 selection:text-orange-500 relative pb-32`}>
      
      {/* Container */}
      <div className="relative z-10 mx-auto max-w-3xl px-5 py-8 sm:px-6 md:py-14">

        {/* ===================================================================
            HERO SECTION
            =================================================================== */}
        <section id="hero" className="mb-12 sm:mb-16">
          {/* Top Status Bar: Available for freelance + HIRE ME button */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10">
            <div className={`inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium border ${
              isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-300' : 'bg-neutral-50 border-neutral-200 text-neutral-700'
            }`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for freelance</span>
            </div>

            <a
              href={`mailto:${PORTFOLIO_DATA.personal.fullEmail}?subject=Project%20Inquiry%20for%20Suraiya`}
              onClick={() => playAudioFeedback('click', soundEnabled)}
              className="group inline-flex items-center gap-2 rounded-full bg-orange-600 hover:bg-orange-500 text-white px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all shadow-sm hover:shadow-md animate-shake"
            >
              <span>HIRE ME</span>
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Hero Avatar & Identity Header */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 mb-6">
            {/* Interactive Avatar */}
            <div className="relative group shrink-0 cursor-pointer select-none" onClick={handleAvatarClick}>
              <div className={`relative size-24 sm:size-28 rounded-full overflow-hidden ring-4 ${
                isDark ? 'ring-neutral-800' : 'ring-neutral-200'
              } transition-all duration-300 shadow-md`}>
                <div className="size-full bg-gradient-to-tr from-orange-600 via-amber-600 to-rose-700 flex items-center justify-center text-white text-3xl font-bold tracking-tight">
                  <span className="font-serif-instrument italic text-4xl">SC</span>
                </div>
              </div>

              {/* Verified Beacon on Avatar */}
              <div className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-1 shadow-md border-2 border-white dark:border-neutral-900">
                <CheckCircle2 className="size-3.5 fill-white text-blue-500" />
              </div>
            </div>

            {/* Title, Role, and Bio */}
            <div className="text-center md:text-left flex-1 min-w-0">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <h1 className="font-serif-instrument italic text-3xl sm:text-4xl font-normal text-neutral-900 dark:text-neutral-100">
                  {PORTFOLIO_DATA.personal.fullName}
                </h1>
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 fill-current text-[#1D9BF0] shrink-0"
                  role="img"
                  aria-label="Verified account"
                >
                  <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .495.083.965.238 1.4-1.272.65-2.147 2.02-2.147 3.6 0 1.457.748 2.795 1.867 3.48-.05.19-.083.39-.083.595 0 2.21 1.71 3.998 3.818 3.998.47 0 .92-.084 1.336-.25.62 1.333 1.926 2.25 3.437 2.25s2.817-.917 3.437-2.25c.415-.165.866-.25 1.336-.25 2.11 0 3.818-1.79 3.818-4 0-.205-.034-.405-.084-.595 1.12-.685 1.868-2.023 1.868-3.48zm-11.454 4.34-3.32-3.32 1.415-1.415 1.905 1.905 4.775-4.775 1.415 1.415-6.19 6.19z" />
                </svg>
              </div>

              {/* Animated Cycling Profession Tag */}
              <div className="my-2 flex items-center justify-center md:justify-start gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                <span>I'm a</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100 transition-all duration-300">
                  {roles[activeRoleIndex]}
                </span>
                <span>&amp;</span>
                <span className="text-orange-600 font-medium">Design Engineer</span>
              </div>

              <p className={`text-sm leading-relaxed max-w-xl ${subtextClass}`}>
                Love building digital products, creating content &amp; a polymath. 3rd-year CSE scholar at BMSIT bridging product and technical depth.
              </p>

              {/* Social and Action Buttons Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-2">
                <a
                  href={PORTFOLIO_DATA.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playAudioFeedback('click', soundEnabled)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                    isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:bg-neutral-800' : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  <Github className="size-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PORTFOLIO_DATA.personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playAudioFeedback('click', soundEnabled)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                    isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:bg-neutral-800' : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  <Linkedin className="size-3.5 text-blue-500" />
                  <span>LinkedIn</span>
                </a>

                <button
                  onClick={copyEmail}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                    isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:bg-neutral-800' : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  <Mail className="size-3.5 text-orange-500" />
                  <span>{isCopiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
                </button>

                <button
                  onClick={() => {
                    playAudioFeedback('click', soundEnabled);
                    setShowResumeModal(true);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                    isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:bg-neutral-800' : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  <FileText className="size-3.5 text-emerald-500" />
                  <span>Resume</span>
                </button>
              </div>
            </div>
          </div>

          {/* Spotify Live Activity Card */}
          <div className={`mt-5 rounded-xl p-3 border transition-all ${
            isDark ? 'bg-neutral-900/60 border-neutral-800' : 'bg-neutral-50/80 border-neutral-200'
          }`}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="size-10 rounded-lg bg-emerald-600/10 border border-emerald-500/20 shrink-0 flex items-center justify-center">
                  <Music className="size-5 text-emerald-500" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono uppercase text-emerald-500 font-semibold">
                      Listening on Spotify
                    </span>
                    <div className="flex items-end gap-0.5 h-3">
                      <div className="w-0.5 bg-emerald-500 eq-bar-1" />
                      <div className="w-0.5 bg-emerald-500 eq-bar-2" />
                      <div className="w-0.5 bg-emerald-500 eq-bar-3" />
                      <div className="w-0.5 bg-emerald-500 eq-bar-4" />
                    </div>
                  </div>
                  <p className="truncate text-xs font-medium text-neutral-900 dark:text-neutral-100">
                    The Nights • Avicii
                  </p>
                </div>
              </div>
              <span className="text-xs text-neutral-400 font-mono">Spotify</span>
            </div>
          </div>
        </section>

        {/* ===================================================================
            TECH STACK SECTION (EXACTLY MATCHING USER SCREENSHOT)
            =================================================================== */}
        <section id="stack" className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="font-mono text-neutral-400 text-lg font-normal">&lt;/&gt;</span>
            <h2 className="font-serif-instrument italic text-3xl sm:text-4xl font-normal text-neutral-900 dark:text-neutral-100 tracking-tight">
              Tech Stack
            </h2>
          </div>

          {/* Horizontal Row of Badges matching screenshot */}
          <div className="relative w-full overflow-hidden py-2 mask-fade-x">
            <div className="flex flex-wrap items-center gap-2.5">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border select-none transition-transform hover:scale-105 ${
                    isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-200' : 'bg-white border-neutral-200 text-neutral-700 shadow-xs'
                  }`}
                >
                  <span
                    className="size-4 rounded flex items-center justify-center font-bold text-[10px] text-white"
                    style={{ backgroundColor: tech.color }}
                  >
                    {tech.tag[0]}
                  </span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            PROJECTS SECTION (EXACTLY MATCHING USER SCREENSHOT)
            =================================================================== */}
        <section id="projects" className="mb-14 sm:mb-20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">📁</span>
              <h2 className="font-serif-instrument italic text-3xl sm:text-4xl font-normal text-neutral-900 dark:text-neutral-100 tracking-tight">
                Projects
              </h2>
            </div>

            {/* List and Grid view toggles matching screenshot */}
            <div className="flex items-center gap-3 text-neutral-400">
              <button
                onClick={() => {
                  playAudioFeedback('click', soundEnabled);
                  setProjectViewMode('list');
                }}
                className={`transition-colors ${projectViewMode === 'list' ? 'text-neutral-900 dark:text-white' : 'hover:text-neutral-600'}`}
                title="List view"
              >
                <AlignLeft className="size-5" />
              </button>
              <button
                onClick={() => {
                  playAudioFeedback('click', soundEnabled);
                  setProjectViewMode('grid');
                }}
                className={`transition-colors ${projectViewMode === 'grid' ? 'text-neutral-900 dark:text-white' : 'hover:text-neutral-600'}`}
                title="Grid view"
              >
                <LayoutGrid className="size-5" />
              </button>
            </div>
          </div>

          {/* Grid View matching screenshot */}
          {projectViewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    playAudioFeedback('pop', soundEnabled);
                    setSelectedProject(p);
                  }}
                  className="group cursor-pointer flex flex-col justify-between"
                >
                  {/* Visual Graphic Banner (identical to screenshot) */}
                  <div className={`relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-3.5 bg-gradient-to-br ${p.accentGradient} p-6 flex flex-col justify-between shadow-sm border border-neutral-200/60 dark:border-neutral-800 transition-all duration-300 group-hover:scale-[1.01] group-hover:shadow-md`}>
                    
                    {/* Top row of banner */}
                    <div className="flex items-center justify-between text-xs text-white/70">
                      <span className="font-mono font-medium text-[11px] tracking-wider uppercase">
                        {p.shortTitle}
                      </span>
                      <div className="size-7 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                        <ArrowUpRight className="size-4" />
                      </div>
                    </div>

                    {/* Center graphic inside banner */}
                    <div className="my-auto text-center">
                      <h4 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-1">
                        {p.shortTitle}
                      </h4>
                      <p className="text-xs text-white/70 max-w-xs mx-auto line-clamp-1 font-medium">
                        {p.subtitle} • {p.tool.split(',')[0]}
                      </p>
                    </div>

                    {/* Bottom row of banner */}
                    <div className="flex items-center justify-between text-[11px] text-white/60 font-mono">
                      <span>Interactive Demo</span>
                      <span>Explore ↗</span>
                    </div>
                  </div>

                  {/* Card Content under banner */}
                  <div>
                    {/* Title + Arrow */}
                    <div className="flex items-center justify-between mb-0.5">
                      <h3 className="font-serif-instrument italic text-2xl font-normal text-neutral-900 dark:text-neutral-100 group-hover:text-orange-600 transition-colors">
                        {p.shortTitle}
                      </h3>
                      <ArrowUpRight className="size-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                    </div>

                    {/* Subtitle */}
                    <p className="text-xs text-neutral-500 font-medium mb-2">
                      {p.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed mb-3 line-clamp-2">
                      {p.description}
                    </p>

                    {/* Bottom row: Stack badges + Status pill */}
                    <div className="flex items-center justify-between pt-1">
                      {/* Circular stack icons */}
                      <div className="flex items-center -space-x-1">
                        {p.stacks.slice(0, 3).map((stack, idx) => (
                          <div
                            key={idx}
                            title={stack}
                            className="size-5 rounded-full bg-neutral-200 dark:bg-neutral-800 border-2 border-white dark:border-neutral-900 flex items-center justify-center text-[9px] font-bold text-neutral-700 dark:text-neutral-300"
                          >
                            {stack[0]}
                          </div>
                        ))}
                      </div>

                      {/* Status Pill matching screenshot */}
                      {p.statusColor === 'red' ? (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-red-300 dark:border-red-800/60 bg-red-50 dark:bg-red-950/40 text-[11px] font-medium text-red-600 dark:text-red-400">
                          <span className="size-1.5 rounded-full bg-red-500" />
                          <span>Building</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/40 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                          <span className="size-1.5 rounded-full bg-emerald-500" />
                          <span>Working</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* List View */
            <div className="flex flex-col gap-3">
              {projects.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    playAudioFeedback('pop', soundEnabled);
                    setSelectedProject(p);
                  }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${cardBgClass}`}
                >
                  <div>
                    <h3 className="font-serif-instrument italic text-xl text-neutral-900 dark:text-neutral-100">
                      {p.shortTitle}
                    </h3>
                    <p className="text-xs text-neutral-500">{p.subtitle} • {p.tool}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-emerald-600">{p.status}</span>
                    <ArrowUpRight className="size-4 text-neutral-400" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ===================================================================
            EXPERIENCE SECTION
            =================================================================== */}
        <section id="experience" className="mb-14 sm:mb-20">
          <div className="flex items-center gap-2 mb-6">
            <Briefcase className="size-4 text-orange-500" />
            <h2 className="font-serif-instrument italic text-3xl sm:text-4xl font-normal text-neutral-900 dark:text-neutral-100 tracking-tight">
              Experience
            </h2>
          </div>

          <div className="relative pl-6 space-y-6">
            <div className="absolute top-2 bottom-2 left-2 w-px bg-neutral-200 dark:bg-neutral-800" />

            {experiences.map((exp) => {
              const isOpen = expandedExperience.includes(exp.id);
              return (
                <article key={exp.id} className="relative group">
                  <span className="absolute -left-6 top-2 size-2.5 rounded-full bg-neutral-400 group-hover:bg-orange-500 ring-4 ring-white dark:ring-[#0A0C0E] transition-all" />

                  <div className={`rounded-xl p-4 sm:p-5 border transition-all ${cardBgClass}`}>
                    <div
                      onClick={() => toggleExperience(exp.id)}
                      className="cursor-pointer flex items-start justify-between gap-4"
                    >
                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100">
                          {exp.post}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-400 mt-0.5">
                          {exp.company}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right">
                          <span className="block font-mono text-xs text-neutral-400">
                            {exp.duration}
                          </span>
                          <span className="block text-[11px] text-neutral-500">
                            {exp.place}
                          </span>
                        </div>
                        <ChevronDown
                          className={`size-4 text-neutral-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </div>

                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm leading-relaxed space-y-2.5">
                        <p className={subtextClass}>{exp.description}</p>
                        <ul className="space-y-1 list-disc list-inside text-neutral-600 dark:text-neutral-300">
                          {exp.points.map((pt, i) => (
                            <li key={i}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            GITHUB CONTRIBUTIONS & LOGIC
            =================================================================== */}
        <section id="activity" className="mb-14 sm:mb-20">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="font-serif-instrument italic text-3xl sm:text-4xl font-normal text-neutral-900 dark:text-neutral-100 tracking-tight">
              GitHub Activity
            </h2>
            <a
              href={PORTFOLIO_DATA.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-neutral-400 hover:text-orange-500 inline-flex items-center gap-1"
            >
              @suraiyach <ExternalLink className="size-3" />
            </a>
          </div>

          <div className={`rounded-xl p-4 sm:p-5 border ${cardBgClass}`}>
            <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-neutral-200 dark:border-neutral-800 text-center">
              <div>
                <div className="font-mono text-xl font-bold text-neutral-900 dark:text-neutral-100">650+</div>
                <div className="text-[11px] text-neutral-500">Problems Solved</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-emerald-600">42 Days</div>
                <div className="text-[11px] text-neutral-500">Active Streak</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-orange-600">9.24</div>
                <div className="text-[11px] text-neutral-500">BMSIT CGPA (Top 2%)</div>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="grid grid-rows-7 grid-flow-col gap-1 min-w-[580px]">
                {heatmapDays.map((d, index) => {
                  const colors = isDark
                    ? ['bg-neutral-800/50', 'bg-emerald-950/80', 'bg-emerald-800', 'bg-emerald-600', 'bg-emerald-400']
                    : ['bg-neutral-100', 'bg-emerald-100', 'bg-emerald-300', 'bg-emerald-500', 'bg-emerald-600'];
                  return (
                    <div
                      key={index}
                      className={`size-2.5 rounded-xs ${colors[d.intensity]}`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            TESTIMONIALS
            =================================================================== */}
        <section id="testimonials" className="mb-14 sm:mb-20">
          <h2 className="font-serif-instrument italic text-3xl sm:text-4xl font-normal text-neutral-900 dark:text-neutral-100 tracking-tight mb-4">
            Testimonials
          </h2>

          <div className="relative w-full overflow-hidden mask-fade-x py-2 space-y-3">
            <div className="animate-marquee gap-3">
              {[...testimonials, ...testimonials].map((t, idx) => (
                <div
                  key={`t1-${idx}`}
                  className={`w-72 sm:w-80 p-4 rounded-xl border text-xs shrink-0 select-none ${cardBgClass}`}
                >
                  <p className={`leading-relaxed mb-3 italic ${subtextClass}`}>
                    "{t.text}"
                  </p>
                  <div>
                    <h4 className="font-bold text-neutral-900 dark:text-neutral-100">{t.name}</h4>
                    <p className="font-mono text-[10px] text-orange-600">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            FOOTER SECTION
            =================================================================== */}
        <footer id="contact" className="pt-12 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase mb-3 font-semibold">
                Have a project in mind?
              </p>
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.fullEmail}?subject=Collaboration%20with%20Suraiya`}
                onClick={() => playAudioFeedback('click', soundEnabled)}
                className="group inline-flex items-center gap-2 text-4xl sm:text-6xl font-serif-instrument italic font-normal tracking-tight text-neutral-900 dark:text-neutral-100 hover:text-orange-600 transition-colors"
              >
                <span>Let's talk</span>
                <ArrowUpRight className="size-8 sm:size-10 text-neutral-400 group-hover:text-orange-600 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>

            <p className={`max-w-xs text-xs sm:text-sm leading-relaxed ${subtextClass}`}>
              Building things for the web, exploring ideas, and figuring things out along the way.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500">
            <div>
              Designed &amp; built with intention • © {new Date().getFullYear()} Suraiya Ch
            </div>
            <div className="flex items-center gap-4">
              <a href={PORTFOLIO_DATA.personal.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-orange-600">GitHub</a>
              <a href={PORTFOLIO_DATA.personal.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-orange-600">LinkedIn</a>
              <a href={`mailto:${PORTFOLIO_DATA.personal.fullEmail}`} className="hover:text-orange-600">Email</a>
            </div>
          </div>
        </footer>

      </div>

      {/* ===================================================================
          MACOS-STYLE INTERACTIVE FLOATING DOCK (EXACTLY MATCHING SCREENSHOT)
          =================================================================== */}
      <nav
        aria-label="Main navigation"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex h-13 items-center gap-2.5 rounded-full px-3.5 py-1.5 shadow-xl backdrop-blur-md border transition-all ${
          isDark
            ? 'bg-neutral-900/90 border-neutral-700 text-neutral-200'
            : 'bg-white/95 border-neutral-200/90 text-neutral-800 shadow-md'
        }`}
      >
        {/* 1. Home */}
        <button
          onClick={() => {
            playAudioFeedback('click', soundEnabled);
            const el = document.getElementById('hero');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="size-9 rounded-full flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-transform hover:scale-115"
          title="Home"
        >
          <Home className="size-4" />
        </button>

        {/* 2. Projects */}
        <button
          onClick={() => {
            playAudioFeedback('click', soundEnabled);
            const el = document.getElementById('projects');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="size-9 rounded-full flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-transform hover:scale-115"
          title="Projects"
        >
          <Folder className="size-4" />
        </button>

        {/* 3. Blog */}
        <button
          onClick={() => {
            playAudioFeedback('click', soundEnabled);
            const el = document.getElementById('testimonials');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="size-9 rounded-full flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-transform hover:scale-115"
          title="Blog / Insights"
        >
          <BookOpen className="size-4" />
        </button>

        {/* 4. Resume */}
        <button
          onClick={() => {
            playAudioFeedback('click', soundEnabled);
            setShowResumeModal(true);
          }}
          className="size-9 rounded-full flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-transform hover:scale-115"
          title="View Resume Sheet"
        >
          <FileText className="size-4" />
        </button>

        {/* 5. Contact */}
        <button
          onClick={() => {
            playAudioFeedback('click', soundEnabled);
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="size-9 rounded-full flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-transform hover:scale-115"
          title="Contact"
        >
          <User className="size-4" />
        </button>

        {/* 6. Side Quests / Stack */}
        <button
          onClick={() => {
            playAudioFeedback('click', soundEnabled);
            const el = document.getElementById('stack');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="size-9 rounded-full flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-transform hover:scale-115"
          title="Side Quests"
        >
          <Sparkles className="size-4" />
        </button>

        {/* Divider Line */}
        <div className="h-5 w-px bg-neutral-300 dark:bg-neutral-700 mx-0.5" />

        {/* 7. Dark/Light Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="size-9 rounded-full flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-transform hover:scale-115"
          title="Toggle Dark/Light Mode"
        >
          {isDark ? <Sun className="size-4 text-amber-400" /> : <Moon className="size-4" />}
        </button>
      </nav>

      {/* ===================================================================
          RESUME MODAL SHEET (When clicking Resume on Dock or Hero)
          =================================================================== */}
      {showResumeModal && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="relative w-full max-w-4xl max-h-[94vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-neutral-200">
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-neutral-200 px-6 py-3.5 flex items-center justify-between">
              <span className="font-serif-instrument italic text-xl font-normal text-neutral-900">
                Suraiya Ch — Professional Resume
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 text-white hover:bg-neutral-800"
                >
                  <Printer className="size-3.5" />
                  <span>Print PDF</span>
                </button>
                <button
                  onClick={() => setShowResumeModal(false)}
                  className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-8">
              <ResumeDocument onBack={() => setShowResumeModal(false)} />
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          PROJECT DETAILS MODAL
          =================================================================== */}
      {selectedProject && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className={`relative w-full max-w-lg rounded-2xl p-6 border shadow-2xl ${
            isDark ? 'bg-[#12161A] border-neutral-700 text-neutral-100' : 'bg-white border-neutral-200 text-neutral-900'
          }`}>
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <X className="size-4" />
            </button>

            <span className="text-xs font-mono tracking-wider uppercase text-orange-600 font-semibold">
              {selectedProject.subtitle}
            </span>
            <h3 className="font-serif-instrument italic text-3xl font-normal mt-1 mb-2">
              {selectedProject.shortTitle}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              {selectedProject.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {selectedProject.stacks.map((s: string) => (
                <span key={s} className="text-xs font-mono px-2.5 py-1 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                  {s}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-3 border-t border-neutral-200 dark:border-neutral-800">
              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold"
                >
                  <span>Live Preview</span>
                  <ExternalLink className="size-3.5" />
                </a>
              )}
              {selectedProject.githubLink && (
                <a
                  href={selectedProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-semibold"
                >
                  <Github className="size-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MohanResume;
