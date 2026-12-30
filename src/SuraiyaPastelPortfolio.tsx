import React, { useState, useEffect } from "react";
import { Instagram, Music, ShieldCheck, LayoutGrid, AlignLeft, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { DuoCats } from "./components/DuoCats";
import { BlushBow } from "./components/BlushBow";
import { SpotifyWidget } from "./components/SpotifyWidget";
import { ElaraCompanion } from "./components/ElaraCompanion";
import "./App.css";

const skills = {
  "Languages & Frontend": [
    "JavaScript (ES6+)",
    "TypeScript",
    "Python",
    "C++",
    "SQL",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Redux Toolkit",
    "Three.js",
    "WebGL / GLSL",
    "Vite",
    "Chart.js",
    "HTML5 / CSS3"
  ],
  "Backend & APIs": [
    "Node.js",
    "Express",
    "FastAPI",
    "REST API Design",
    "JWT Authentication",
    "Microservices",
    "WebSockets"
  ],
  "Data & Cloud": [
    "PostgreSQL",
    "Supabase (Auth, Realtime, RLS)",
    "Redis",
    "Docker",
    "Git",
    "GitHub Actions",
    "AWS S3",
    "Vercel"
  ],
  "AI / ML": [
    "Isolation Forest Anomaly Detection",
    "NLP Embeddings",
    "LLM Integration",
    "Prompt-Driven Evaluation"
  ],
  "Security & Networking": [
    "Ethical Hacking (Cisco)",
    "Vulnerability Assessment",
    "TCP/IP",
    "Cisco Packet Tracer",
    "Zero-Trust Telemetry"
  ],
  "Product & Growth": [
    "PRDs & User Stories",
    "RICE / MoSCoW",
    "User Journey Mapping",
    "Agile / Scrum",
    "Google Analytics",
    "Meta Professional Dashboard"
  ]
};

const projects = [
  {
    number: "01",
    title: "J.A.R.V.I.S. — Ambient 3D Voice Assistant",
    category: "Ambient 3D AI · WebGL & Voice Systems",
    thumbnail: "/jarvis-voice-assistant-thumbnail.png",
    description:
      "Voice-activated ambient intelligence system achieving sub-800 ms perceived response latency with a custom WebGL shader HUD, streaming audio pipeline, and a headless local Claude Code bridge eliminating paid API dependencies.",
    tech: ["React", "Vite", "Three.js", "WebGL / GLSL", "Claude"],
    liveLink: "https://github.com/suraiyach/jarvis",
    githubLink: "https://github.com/suraiyach/jarvis"
  },
  {
    number: "02",
    title: "Interview Coach — AI PM Interview Evaluator",
    category: "Full Stack GenAI · Product Evaluation SaaS",
    thumbnail: "/interview-coach-thumbnail.png",
    description:
      "Full-stack platform evaluating product-sense answers across 5 dimensions (CIRCLES, analytical rigor, trade-off rationale, metric anchoring) with real-time AI feedback, company-specific tracks (Google APM, Stripe, Uber), metric gap analysis, and downloadable scorecards.",
    tech: ["React", "TypeScript", "GenAI", "Tailwind", "Vercel"],
    liveLink: "https://pm-interview-five.vercel.app/",
    githubLink: "https://github.com/suraiyach/AI-Interview-Prep-Platform-SaaS"
  },
  {
    number: "03",
    title: "TraceX & TraceX Sentinel — Zero-Trust Security & Forensics Telemetry",
    category: "Cybersecurity · AI Forensics & Cloud SOC",
    thumbnail: "/tracex-cybersecurity-thumbnail.png",
    description:
      "SIEM-style audit platform and Chrome extension streaming real-time telemetry to Supabase with RLS policies, Isolation Forest anomaly detection, and SHA-256 chain-of-custody validation—regrouping events into 15-min sessions to cut false positives by 48% and breach triage latency by 68%.",
    tech: ["Python", "FastAPI", "Supabase", "PostgreSQL", "Chrome Extension"],
    liveLink: "https://cgckgmyyvztgvpvokiff.supabase.co",
    githubLink: "https://github.com/suraiyach"
  },
  {
    number: "04",
    title: "Krypton Terminal — Crypto Market Intelligence Workspace",
    category: "FinTech · High-Frequency Market Intelligence",
    description:
      "High-frequency crypto dashboard featuring sub-second polling, candlestick charts, and algorithmic volatility alerts. Designed a responsive state management architecture cutting unnecessary re-renders by 42% under heavy live-feed load.",
    tech: ["React", "TypeScript", "FastAPI", "Chart.js", "CoinGecko API"],
    liveLink: "https://github.com/suraiyach",
    githubLink: "https://github.com/suraiyach"
  },
  {
    number: "05",
    title: "DocuPulse — Clinical & Patient Workflow Engine",
    category: "HealthTech · Full-Stack Workflow & RBAC",
    description:
      "Clinical operations app streamlining appointment scheduling, digital records, doctor workflows, and role-based access control (RBAC), with an automated triage algorithm reducing simulated clinic wait times by 35%.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "AWS S3", "Tailwind"],
    liveLink: "https://github.com/suraiyach",
    githubLink: "https://github.com/suraiyach"
  },
  {
    number: "06",
    title: "AI Legal & Compliance Clause Analyzer",
    category: "Applied NLP · Automated Contract Auditing",
    description:
      "Automated contract audit pipeline extracting critical liability and indemnity clauses from 50+ page legal documents using vector similarity embeddings and risk-scoring classifiers, accelerating reviews 4x.",
    tech: ["React", "Python", "FastAPI", "NLP Embeddings", "PostgreSQL"],
    liveLink: "https://github.com/suraiyach",
    githubLink: "https://github.com/suraiyach"
  },
  {
    number: "07",
    title: "Cognitive Fuzzer — Adaptive Security Fuzzing Framework",
    category: "Cybersecurity · Automated Testing & Bandit Loop",
    thumbnail: "/cognitive-fuzzer-thumbnail.png",
    description:
      "Feedback-driven security fuzzing platform combining a 5-strategy mutation engine, UCB1 + epsilon-greedy bandit selector, and SHA-256 deduplicated corpus with FastAPI/SQLAlchemy/SQLite persistence, live Chart.js dashboard, ReportLab PDF/JSON/CSV/HTML reports, and Slack webhook alerts.",
    tech: ["Python", "FastAPI", "SQLite", "Chart.js", "ReportLab", "Slack API"],
    liveLink: "https://github.com/suraiyach/Cognitive-Fuzzer",
    githubLink: "https://github.com/suraiyach/Cognitive-Fuzzer"
  },
  {
    number: "08",
    title: "Stand-In — AI Delegate for Google Meet (Fork)",
    category: "Browser AI · Real-Time Voice & Security (Upstream: Sambhram1)",
    description:
      "Forked and locally verified caption-driven Google Meet AI delegate with getUserMedia Web Audio mic switching, single-use ephemeral Gemini Live tokens, chrome-extension:// origin checks, local PDF extraction (unpdf), and incremental meeting memory. Verified 74 Vitest unit tests and strict TypeScript build.",
    tech: ["TypeScript", "Chrome MV3", "Hono", "Web Audio API", "Gemini Live API", "Vitest"],
    liveLink: "https://github.com/suraiyach/The_citadel_of_meet",
    githubLink: "https://github.com/suraiyach/The_citadel_of_meet"
  }
];

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  description: string;
  image?: string;
}

const certificates: Certificate[] = [
  {
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    date: "Nov 2026",
    credentialId: "fa3cff5b-5aa0-4d35-8fac-9a1e28ce8448",
    description:
      "Completed Cisco Networking Academy hands-on Ethical Hacker certification covering reconnaissance, vulnerability scanning, exploitation techniques, penetration testing, and remediation reporting.",
    image: "/certificates/cisco_ethical_hacker.jpg"
  },
  {
    title: "Exploring Networking with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    date: "Nov 2026",
    credentialId: "327c1c87-2671-4649-9678-25fd80835ec8",
    description:
      "Built and simulated multi-device enterprise network topologies in Cisco Packet Tracer—configuring TCP/IP addressing, routing & switching protocols, wireless deployments, and packet flow diagnostics.",
    image: "/certificates/cisco_exploring_networking.jpg"
  },
  {
    title: "Getting Started with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    date: "Nov 2026",
    credentialId: "4c88d889-5c16-4377-8019-6d2a45e3893f",
    description:
      "Mastered foundational Cisco Packet Tracer simulation environments, router/switch interfaces, smart-device interconnections, and end-to-end connectivity verification labs.",
    image: "/certificates/cisco_getting_started_packet_tracer.jpg"
  },
  {
    title: "National Championship Team Captain (Karnataka State)",
    issuer: "21st Sub-Junior National Championships (TWFI)",
    date: "Age 14 · National",
    credentialId: "TWFI/2019-20/0037",
    description:
      "Led Karnataka State as Team Captain at the 21st Sub-Junior National Championships (TWFI), directing team strategy, coordination, and morale at national level—alongside 650+ DSA challenges solved, Toastmasters International speaking training, and organic community growth (@surrayaa_).",
    image: "/certificates/tug-of-war-national.jpg"
  },
  {
    title: "Become a Product Manager & PM Masterclass",
    issuer: "Udemy",
    date: "Sept 2026",
    credentialId: "UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161 | UC-3b56a42a-a006-4447-b8f9-4673322ecf2c",
    description:
      "Dual Product Management credentials: Become a Product Manager (13 hrs, UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161) and The Product Management Masterclass (30.5 hrs, UC-3b56a42a-a006-4447-b8f9-4673322ecf2c) covering PRDs, RICE/MoSCoW prioritization, Agile/Scrum, and growth metrics.",
    image: "/certificates/udemy_pm_certificate.jpg"
  },
  {
    title: "Digital Marketing Certification",
    issuer: "UniAthena & Cambridge International Qualifications",
    date: "Sept 2026",
    credentialId: "CIQ-ATHENA-MKT-2026",
    description:
      "Joint certification from UniAthena & Cambridge International Qualifications (CIQ, UK) focused on digital conversion funnels, organic discovery analytics, and growth experimentation.",
    image: "/certificates/uniathena_marketing_certificate.jpg"
  },
  {
    title: "Meta Full Stack Software Developer Specialization",
    issuer: "Meta / Coursera",
    date: "2025",
    credentialId: "META-FS-SPEC",
    description:
      "Comprehensive full-stack software engineering specialization covering React frontends, Node.js backend services, REST APIs, relational databases, and cloud deployment."
  },
  {
    title: "Toastmasters International & 650+ DSA Milestone",
    issuer: "Toastmasters International & Engineering Practice",
    date: "Ongoing",
    credentialId: "LEADERSHIP-DSA-650",
    description:
      "Active Toastmasters International member training in structured impromptu speaking and constructive feedback delivery, paired with 650+ solved algorithmic challenges across data structures, graph theory, and dynamic programming."
  }
];

export const SuraiyaPastelPortfolio: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [isElaraOpen, setIsElaraOpen] = useState<boolean>(false);
  const [isBannerMuted, setIsBannerMuted] = useState<boolean>(true);
  const [projectLayout, setProjectLayout] = useState<"grid" | "list">("grid");
  const [profilePic] = useState<string>("/profile-red.jpg");
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('suraiya_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem('suraiya_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`site ${theme === 'dark' ? 'dark-theme' : ''}`} data-theme={theme}>
      <nav className="navbar">
        <a href="#home" className="logo" style={{ display: 'inline-flex', alignItems: 'center' }}>
          suraiya<span>.</span>
          <BlushBow size={32} rotate={10} style={{ marginLeft: '6px' }} />
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-actions">
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <a
            className="nav-cta"
            href="/Suraiya_CH_Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume ↗
          </a>
        </div>
      </nav>

      <main>
        {/* Top Cover Banner (Inspired by reference top banner + Hire Me callout) */}
        <div className="top-banner-band">
          <div className="top-banner-inner">
            <div className="hire-me-callout" aria-hidden="true">
              <span>HIRE ME</span>
              <svg width="48" height="36" viewBox="0 0 48 36" fill="none">
                <path
                  d="M6 4C8 18 20 26 42 28M42 28L34 22M42 28L35 33"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="top-banner-frame">
              <video
                src="/top-banner.mp4"
                poster="/top-banner.jpg"
                autoPlay
                loop
                muted={isBannerMuted}
                playsInline
                className="top-banner-media"
              />
              <button
                type="button"
                className="top-banner-sound-btn"
                onClick={() => setIsBannerMuted((m) => !m)}
                aria-label={isBannerMuted ? "Unmute banner video" : "Mute banner video"}
                title={isBannerMuted ? "Unmute sound" : "Mute sound"}
              >
                {isBannerMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>
            </div>
          </div>
        </div>

        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="dot"></span>
              AVAILABLE FOR FULL STACK &amp; INTERNSHIP ROLES
            </div>
            <p className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <BlushBow size={26} rotate={-8} />
              <span>HELLO, I'M</span>
            </p>
            <h1>
              Suraiya <span>C H.</span>
            </h1>
            <h2>Full-Stack Software Engineer | Product-Minded | AI &amp; Security Builder.</h2>
            <p className="hero-description">
              Computer Science &amp; Engineering student at BMSIT&amp;M, Bengaluru shipping full-stack products
              end to end—from React/TypeScript UIs and FastAPI/Supabase backends to ML anomaly detection
              and 3D WebGL voice interfaces, paired with PRDs, RICE prioritization, and Cisco-certified security.
            </p>
            <div className="hero-buttons">
              <a className="primary-btn" href="#projects">
                Explore my work ↗
              </a>
              <button
                type="button"
                className="elara-hero-btn"
                onClick={() => setIsElaraOpen(true)}
              >
                <span className="elara-hero-orb" aria-hidden="true" />
                <span>Talk to ELARA ✦</span>
              </button>
              <a className="secondary-btn" href="#contact">
                Let's connect
              </a>
            </div>

            {/* Quick Hero Social Pills */}
            <div className="hero-social-links">
              <a
                href="https://github.com/suraiyach"
                target="_blank"
                rel="noreferrer"
                className="hero-social-pill"
              >
                <span>GitHub ↗</span>
              </a>
              <a
                href="https://linkedin.com/in/suraiyach"
                target="_blank"
                rel="noreferrer"
                className="hero-social-pill"
              >
                <span>LinkedIn ↗</span>
              </a>
              <a
                href="https://www.instagram.com/surrayaa_/"
                target="_blank"
                rel="noreferrer"
                className="hero-social-pill hero-social-instagram"
              >
                <Instagram size={14} />
                <span>@surrayaa_ ↗</span>
              </a>
              <a
                href="#spotify"
                className="hero-social-pill hero-social-spotify"
              >
                <Music size={14} />
                <span>Spotify ♪</span>
              </a>
              <a
                href="/Suraiya_CH_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="hero-social-pill"
              >
                <span>Resume PDF ↗</span>
              </a>
            </div>

            <div className="hero-meta">
              <span>📍 Bengaluru, India</span>
              <span>Computer Science &amp; Engineering · BMSIT&amp;M</span>
            </div>

            {/* Spotify Connect & Empire State Of Mind Player */}
            <SpotifyWidget theme={theme} />
          </div>

          <div className="profile-side">
            <div className="profile-frame">
              {/* Pinterest-Worthy Aesthetic Blush Pink Ribbon Bow */}
              <BlushBow size={82} rotate={-14} className="profile-bow-accent" />
              <img
                src={profilePic}
                alt="Suraiya CH - Full Stack Developer & Team Captain"
                title="Suraiya CH"
              />
              <span className="profile-star">✳</span>
            </div>
            <div className="profile-note">
              <span>currently building</span>
              <strong>Ideas into impact ♡</strong>
            </div>

            {/* Two Cute SVG Cat Companions: Ginger Loaf Cat & Curious Siamese Kitten */}
            <DuoCats />
          </div>
        </section>

        <div className="ticker">
          <span>
            FULL-STACK ENGINEERING ✳ REACT &amp; TYPESCRIPT ✳ FASTAPI &amp; SUPABASE ✳ AI &amp; ML ✳ CISCO ETHICAL HACKER ✳ PRDs &amp; RICE ✳{" "}
          </span>
        </div>

        <section className="section about" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <div className="section-content">
            <h2>
              Engineering systems <span>end to end.</span>
            </h2>
            <p className="large-text">
              Seeking a Software Engineering or Product internship at a high-growth startup where I can ship reliable full-stack products with product clarity.
            </p>
            <p>
              I am a Computer Science &amp; Engineering undergraduate at BMS Institute of
              Technology &amp; Management (BMSIT&amp;M), Bengaluru (2024 – 2028 Expected). I ship complete products spanning responsive React, Next.js, TypeScript, and Three.js / WebGL interfaces alongside Node.js, FastAPI, Supabase (Auth, Realtime, RLS), and PostgreSQL backends.
            </p>
            <p>
              Beyond code, I pair engineering execution with product rigor—writing PRDs, applying RICE / MoSCoW prioritization, and analyzing conversion funnels—backed by 650+ algorithmic problems solved, Cisco Ethical Hacker certification, Toastmasters International speaking training, and national-level team captaincy.
            </p>
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="section-label">02 / MY TOOLKIT</div>
          <div className="section-content">
            <h2>
              Full Stack <span>Tech Stack.</span>
            </h2>
            <div className="skill-grid">
              {Object.entries(skills).map(([category, items]) => (
                <div className="skill-card" key={category}>
                  <h3>{category}</h3>
                  <div className="tags">
                    {items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-label">03 / SELECTED WORK</div>
          <div className="section-content">
            <div className="projects-header-row">
              <h2>
                Featured <span>Projects &amp; Code.</span>
              </h2>
              <div className="projects-layout-toggle" role="group" aria-label="Projects layout toggle">
                <button
                  type="button"
                  className={projectLayout === "list" ? "active" : ""}
                  onClick={() => setProjectLayout("list")}
                  aria-label="List view"
                  title="List view"
                >
                  <AlignLeft size={16} />
                </button>
                <button
                  type="button"
                  className={projectLayout === "grid" ? "active" : ""}
                  onClick={() => setProjectLayout("grid")}
                  aria-label="Grid view"
                  title="Grid view"
                >
                  <LayoutGrid size={16} />
                </button>
              </div>
            </div>

            {projectLayout === "grid" ? (
              <div className="project-grid-view">
                {projects.map((project, idx) => (
                  <article className="project-grid-card" key={project.number}>
                    <a
                      href={project.liveLink || project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="project-thumb project-grid-thumb"
                    >
                      {project.thumbnail ? (
                        <img
                          src={project.thumbnail}
                          alt={`${project.title} preview thumbnail`}
                          loading="lazy"
                        />
                      ) : (
                        <div className={`project-thumb-mesh ${idx % 2 === 0 ? "mesh-a" : "mesh-b"}`}>
                          <span>
                            {project.title.split(/[–—]/)[0].trim()}
                          </span>
                        </div>
                      )}
                    </a>

                    <div className="project-grid-head">
                      <h3>{project.title}</h3>
                      {(project.liveLink || project.githubLink) && (
                        <a
                          href={project.liveLink || project.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          className="project-grid-arrow"
                          aria-label={`Open ${project.title}`}
                        >
                          <ArrowUpRight size={17} />
                        </a>
                      )}
                    </div>

                    <p className="project-grid-sub">{project.category}</p>
                    <p className="project-grid-desc">{project.description}</p>

                    <div className="project-grid-footer">
                      <div className="project-grid-tags">
                        {project.tech.slice(0, 4).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          className="project-grid-status"
                        >
                          <span className="status-dot" />
                          <span>GitHub ↗</span>
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="project-list">
                {projects.map((project) => (
                  <article className="project-card" key={project.number}>
                    <span className="project-number">{project.number}</span>
                    <div className="project-info">
                      {project.thumbnail && (
                        <div className="project-thumb">
                          <img
                            src={project.thumbnail}
                            alt={`${project.title} preview thumbnail`}
                            loading="lazy"
                          />
                        </div>
                      )}
                      <p className="category">{project.category}</p>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="tags">
                        {project.tech.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>

                      <div className="project-links">
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link-primary"
                          >
                            Explore Live ↗
                          </a>
                        )}
                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link-github"
                          >
                            <span>GitHub</span>
                            <span>↗</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 04 / CERTIFICATIONS SECTION */}
        <section className="section certificates" id="certificates">
          <div className="section-label">04 / CERTIFICATIONS</div>
          <div className="section-content">
            <h2>
              Accreditations &amp; <span>Verified Skills.</span>
            </h2>
            <div className="cisco-connected-banner">
              <div className="cisco-banner-left">
                <span className="cisco-badge-icon">
                  <ShieldCheck size={16} />
                </span>
                <div>
                  <strong>Cisco Networking Academy Connected</strong>
                  <span>3 verified credentials · Ethical Hacker &amp; Packet Tracer Labs</span>
                </div>
              </div>
              <a
                href="https://www.netacad.com"
                target="_blank"
                rel="noreferrer"
                className="cisco-banner-link"
              >
                Cisco NetAcad ↗
              </a>
            </div>
            <div className="cert-grid">
              {certificates.map((cert) => (
                <div className="cert-card" key={cert.credentialId}>
                  <div>
                    <div className="cert-header">
                      <span className="cert-issuer">{cert.issuer}</span>
                      <span className="cert-date">{cert.date}</span>
                    </div>
                    <h3>{cert.title}</h3>
                    <p className="cert-desc">{cert.description}</p>
                  </div>
                  
                  <div className="cert-footer">
                    <span className="cert-id">ID: {cert.credentialId}</span>
                    <button
                      className="cert-inspect-btn"
                      onClick={() => setSelectedCert(cert)}
                    >
                      <span>Inspect Credential</span>
                      <span>↗</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section education" id="education">
          <div className="section-label">05 / EDUCATION</div>
          <div className="section-content">
            <h2>
              Academic <span>Foundation.</span>
            </h2>
            <div className="education-card">
              <p className="category">2024 — 2028 (EXPECTED) · B.E. DEGREE</p>
              <h3>BMS Institute of Technology &amp; Management (BMSIT&amp;M)</h3>
              <p>Bachelor of Engineering</p>
              <strong>Computer Science &amp; Engineering</strong>
              <p className="muted">Bengaluru, Karnataka, India</p>
              <div className="tags">
                {[
                  "Data Structures & Algorithms",
                  "DBMS (SQL/PostgreSQL)",
                  "Operating Systems",
                  "Computer Networks",
                  "Software Engineering",
                  "Design & Analysis of Algorithms"
                ].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">06 / GET IN TOUCH</p>
          <h2>
            Have a project or opportunity?
            <br />
            <span>Let's collaborate.</span>
          </h2>
          <p>
            I am currently open to full-stack engineering roles, internships, and technical collaborations.
          </p>
          <a className="primary-btn" href="mailto:suraiyach7@gmail.com">
            Say hello ↗
          </a>
          <div className="contact-links">
            <a href="mailto:suraiyach7@gmail.com">Email</a>
            <a
              href="https://github.com/suraiyach"
              target="_blank"
              rel="noreferrer"
            >
              GitHub (@suraiyach)
            </a>
            <a
              href="https://linkedin.com/in/suraiyach"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/surrayaa_/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram (@surrayaa_)
            </a>
            <a
              href="https://open.spotify.com/track/2igwFfvr1OAGX9SKDCPBwO"
              target="_blank"
              rel="noreferrer"
            >
              Spotify (Empire State Of Mind)
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo" style={{ display: 'inline-flex', alignItems: 'center' }}>
          suraiya<span>.</span>
          <BlushBow size={32} rotate={10} style={{ marginLeft: '6px' }} />
        </a>
        <p>Full Stack Developer • Designed with curiosity and a little bit of pink ♡</p>
        <p>© {new Date().getFullYear()} Suraiya C H</p>
      </footer>

      {/* ELARA ✦ Personal AI Companion (Minimal White & Lavender + Voice & Memory) */}
      <ElaraCompanion isOpen={isElaraOpen} onOpenChange={setIsElaraOpen} />

      {/* Interactive Certificate Inspection Modal */}
      {selectedCert && (
        <div className="cert-modal-backdrop" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setSelectedCert(null)}>
              ✕
            </button>
            <div className="cert-header">
              <span className="cert-issuer">{selectedCert.issuer}</span>
              <span className="cert-date">{selectedCert.date}</span>
            </div>
            <h2>{selectedCert.title}</h2>
            <p className="cert-desc">{selectedCert.description}</p>
            
            {selectedCert.image ? (
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="cert-modal-image"
              />
            ) : (
              <div style={{
                background: "var(--pink-soft)",
                padding: "24px",
                borderRadius: "12px",
                margin: "16px 0",
                border: "1px dashed var(--pink)"
              }}>
                <p style={{ fontSize: "13px", color: "var(--muted)" }}>
                  Verified digital credential issued under institutional verification standards.
                </p>
              </div>
            )}
            
            <div className="cert-footer">
              <span className="cert-id">Credential Verification ID: {selectedCert.credentialId}</span>
              {selectedCert.image && (
                <a
                  href={selectedCert.image}
                  target="_blank"
                  rel="noreferrer"
                  className="primary-btn"
                  style={{ padding: "8px 16px", fontSize: "11px" }}
                >
                  Open Full Image ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuraiyaPastelPortfolio;
