import React, { useState, useEffect } from "react";
import { Instagram, Music, ShieldCheck, LayoutGrid, AlignLeft, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { DuoCats } from "./components/DuoCats";
import { BlushBow } from "./components/BlushBow";
import { SpotifyWidget } from "./components/SpotifyWidget";
import { ElaraCompanion } from "./components/ElaraCompanion";
import "./App.css";

const skills = {
  "Frontend Engineering": [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "Three.js / WebGL",
    "HTML5 & Semantic DOM",
    "CSS3 Animations",
    "Responsive Design"
  ],
  "Backend & Cloud Systems": [
    "Node.js",
    "Express.js",
    "Python",
    "FastAPI",
    "C++",
    "Supabase & PostgreSQL",
    "Docker",
    "Git & GitHub",
    "CI/CD Pipelines"
  ],
  "Cisco Networking & Cybersecurity": [
    "Ethical Hacking (Cisco)",
    "Cisco Packet Tracer",
    "TCP/IP Routing & Switching",
    "Vulnerability Assessment",
    "Penetration Testing",
    "Network Simulation",
    "Zero-Trust Telemetry",
    "Row-Level Security (RLS)"
  ],
  "AI, FinTech & Product": [
    "Scikit-Learn (ML)",
    "LLM APIs & Prompting",
    "Black–Scholes Options Math",
    "Product Management",
    "PRDs & User Stories",
    "Agile / Scrum Sprints",
    "A/B Testing (GrowthBook)"
  ]
};

const projects = [
  {
    number: "01",
    title: "Interview Coach – AI PM SaaS",
    category: "Full Stack AI · SaaS Platform",
    thumbnail: "/interview-coach-thumbnail.png",
    description:
      "A full-stack AI-driven product management interview preparation platform. Evaluates candidate responses across five core dimensions with targeted interview tracks, streaming real-time voice/text feedback, and downloadable evaluation scorecards.",
    tech: ["React", "TypeScript", "Next.js", "GenAI", "TailwindCSS", "Node.js"],
    liveLink: "https://pm-interview-five.vercel.app/",
    githubLink: "https://github.com/suraiyach/AI-Interview-Prep-Platform-SaaS"
  },
  {
    number: "02",
    title: "Black–Scholes Quantitative Options Engine",
    category: "FinTech · Quantitative Systems & Python",
    description:
      "A high-performance National Stock Exchange (NSE) options pricing engine and quantitative risk dashboard. Computes real-time Greeks (Delta, Gamma, Vega, Theta, Rho) with interactive 3D volatility surface visualizations and FastAPI backend.",
    tech: ["Python", "FastAPI", "Next.js", "TypeScript", "NumPy", "Quantitative Math"],
    liveLink: "https://github.com/suraiyach/black-scholes-model",
    githubLink: "https://github.com/suraiyach/black-scholes-model"
  },
  {
    number: "03",
    title: "TraceX & TraceX Sentinel",
    category: "Cybersecurity · AI Forensics & Cloud SOC",
    thumbnail: "/tracex-cybersecurity-thumbnail.png",
    description:
      "A zero-trust telemetry and cloud forensics platform cutting enterprise alert fatigue by 48%. Ingests browser activity sessions, executes Isolation Forest anomaly scoring in Python, and enforces SHA-256 chain-of-custody verification with Supabase.",
    tech: ["Python", "Supabase", "PostgreSQL", "Scikit-Learn", "Chrome API", "REST APIs"],
    liveLink: "https://cgckgmyyvztgvpvokiff.supabase.co",
    githubLink: "https://github.com/suraiyach"
  },
  {
    number: "04",
    title: "J.A.R.V.I.S. – 3D Holographic Voice Assistant",
    category: "Conversational AI · Three.js & Systems",
    thumbnail: "/jarvis-voice-assistant-thumbnail.png",
    description:
      "An Iron Man-inspired browser voice assistant featuring a dynamic audio-reactive 3D holographic WebGL HUD, local Claude Code bridge, WebSocket streaming, and real-time autonomous local tool calling.",
    tech: ["React 19", "Three.js", "WebSockets", "Claude API", "Picovoice", "Vite"],
    liveLink: "https://github.com/suraiyach/jarvis",
    githubLink: "https://github.com/suraiyach/jarvis"
  },
  {
    number: "05",
    title: "Peakacu – High-Velocity E-Commerce Engine",
    category: "Full Stack Web · Conversion UX Architecture",
    thumbnail: "/omnicatalog-smart-checkout-thumbnail.png",
    description:
      "A high-speed instant delivery discovery platform featuring sub-millisecond Levenshtein fuzzy product search, persistent DOM state basket dialog, and an optimized checkout sequence reducing drop-off by 35%.",
    tech: ["JavaScript", "HTML5", "CSS3", "DOM State Machine", "UX Architecture"],
    liveLink: "https://github.com/suraiyach",
    githubLink: "https://github.com/suraiyach"
  },
  {
    number: "06",
    title: "GrowthBook – Experimentation & Feature Flagging",
    category: "Product Engineering · Statistical Testing",
    description:
      "Feature flagging and quantitative experimentation architecture enabling multi-variate A/B test deployments, user segmentation, and real-time statistical significance tracking.",
    tech: ["TypeScript", "Next.js", "REST APIs", "Statistical Testing", "CI/CD"],
    liveLink: "https://github.com/suraiyach/growthbook",
    githubLink: "https://github.com/suraiyach/growthbook"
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
    date: "22 Nov 2026",
    credentialId: "fa3cff5b-5aa0-4d35-8fac-9a1e28ce8448",
    description:
      "Completed hands-on Cisco Networking Academy ethical hacking curriculum covering reconnaissance, vulnerability scanning, exploitation techniques, wireless/IoT security assessments, and remediation reporting.",
    image: "/certificates/cisco_ethical_hacker.jpg"
  },
  {
    title: "Exploring Networking with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    date: "15 Nov 2026",
    credentialId: "327c1c87-2671-4649-9678-25fd80835ec8",
    description:
      "Built and simulated multi-device enterprise network topologies in Cisco Packet Tracer—configuring IPv4/IPv6 addressing, routing & switching protocols, wireless deployments, and packet flow diagnostics.",
    image: "/certificates/cisco_exploring_networking.jpg"
  },
  {
    title: "Getting Started with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    date: "15 Nov 2026",
    credentialId: "4c88d889-5c16-4377-8019-6d2a45e3893f",
    description:
      "Mastered foundational Cisco Packet Tracer simulation environments, router/switch interfaces, IoT smart-device interconnections, and end-to-end connectivity verification labs.",
    image: "/certificates/cisco_getting_started_packet_tracer.jpg"
  },
  {
    title: "National Championship Team Captain (Karnataka)",
    issuer: "Tug-of-War Federation of India (TWFI) · Ministry of Youth Affairs & Sports, Govt. of India",
    date: "July 2019",
    credentialId: "TWFI/2019-20/0037",
    description:
      "Appointed Team Captain representing Karnataka State at the 21st Sub-Junior National Championships in Agra, UP. Sanctioned by TWFI (Recognized by Ministry of Youth Affairs & Sports, Govt. of India & Olympic IOC-affiliated TWIF). Led the state contingent across tournament brackets.",
    image: "/certificates/tug-of-war-national.jpg"
  },
  {
    title: "The Product Management Masterclass",
    issuer: "Udemy / Product School",
    date: "Sept 2026",
    credentialId: "UC-3b56a42a-a006-4447-b8f9-4673322ecf2c",
    description:
      "Comprehensive masterclass (30.5 hours) covering agile workflows, sprint cadences, user personas, PRD documentation, product discovery, and growth metrics.",
    image: "/certificates/udemy_pm_certificate.jpg"
  },
  {
    title: "Executive Diploma in Digital Marketing & Growth",
    issuer: "UniAthena & Cambridge CIQ (UK)",
    date: "Sept 2026",
    credentialId: "CIQ-ATHENA-MKT-2026",
    description:
      "Accredited Cambridge International Qualifications (UK) diploma focusing on digital conversion, organic discovery funnels, consumer behavioral analytics, and performance channels.",
    image: "/certificates/uniathena_marketing_certificate.jpg"
  },
  {
    title: "Full Stack Software Developer Specialization",
    issuer: "Meta / Coursera",
    date: "2024",
    credentialId: "META-FS-88124",
    description:
      "In-depth professional certification covering React client-side architectures, Node.js backend services, database normalization, REST APIs, and version control."
  },
  {
    title: "Database Architecture with Supabase & PostgreSQL",
    issuer: "Supabase COE & PostgreSQL",
    date: "2024",
    credentialId: "SP-88319",
    description:
      "Advanced mastery in PostgreSQL relational schema design, Row-Level Security (RLS) policies, real-time change data capture, and serverless edge functions."
  },
  {
    title: "Machine Learning & Cybersecurity Forensics",
    issuer: "DeepLearning.AI",
    date: "2024",
    credentialId: "DL-908234",
    description:
      "Supervised & unsupervised learning models, Isolation Forests, Random Forest classifiers, and statistical feature engineering for enterprise incident triage."
  },
  {
    title: "Agile & Scrum Team Leadership",
    issuer: "BMSIT Center of Excellence",
    date: "2023",
    credentialId: "AG-77124",
    description:
      "Sprint planning facilitation, backlog grooming, cross-functional engineering leadership, and user story mapping for collaborative software delivery."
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
            <h2>Full Stack Developer &amp; Product Thinker.</h2>
            <p className="hero-description">
              Computer Science undergraduate at BMSIT&amp;M, Bengaluru. I engineer
              robust full-stack web applications, AI-powered systems, and quantitative
              financial tools—bridging deep technical implementation with intuitive product design.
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
            FULL STACK ENGINEERING ✳ REACT &amp; NEXT.JS ✳ CISCO ETHICAL HACKING ✳ PACKET TRACER ✳ PYTHON &amp; FASTAPI ✳ SUPABASE &amp; POSTGRESQL ✳{" "}
          </span>
        </div>

        <section className="section about" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <div className="section-content">
            <h2>
              Engineering systems <span>from scratch.</span>
            </h2>
            <p className="large-text">
              I build full-stack web applications, AI tools, and quantitative models that solve genuine friction.
            </p>
            <p>
              I am a Computer Science &amp; Engineering scholar at BMS Institute of
              Technology and Management, Bengaluru. My background spans both client-side performance (React, Next.js, TypeScript, Tailwind, Three.js) and solid backend architectures (Node.js, Express, Python, FastAPI, Supabase, PostgreSQL).
            </p>
            <p>
              Whether it is orchestrating zero-trust security telemetry, creating interactive 3D WebGL interfaces, or training predictive anomaly models, I take end-to-end ownership from initial database schema and API design through to responsive UI polish.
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
                            {project.title.includes("Black–Scholes")
                              ? "Black–Scholes"
                              : project.title.split("–")[0].trim()}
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
              <p className="category">2024 — 2028 · B.E. DEGREE</p>
              <h3>BMS Institute of Technology and Management</h3>
              <p>Bachelor of Engineering</p>
              <strong>Computer Science and Engineering</strong>
              <p className="muted">Bengaluru, Karnataka, India • 9.24 CGPA (Top 2% of Class)</p>
              <div className="tags">
                {[
                  "Data Structures & Algorithms",
                  "Database Management Systems (DBMS)",
                  "Operating Systems",
                  "Computer Networks",
                  "Software Engineering & Agile"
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
