import React from 'react';
import { Download, Printer, ExternalLink, Mail, Phone, MapPin, Globe, Github, Linkedin, ArrowLeft } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';

interface ResumeDocumentProps {
  onBack?: () => void;
}

export const ResumeDocument: React.FC<ResumeDocumentProps> = ({ onBack }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F5F5F3] dark:bg-[#0A0C0E] py-8 sm:py-12 px-4 sm:px-6 transition-colors duration-200">
      {/* Top Action Bar (hidden when printing) */}
      <div className="max-w-4xl mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition shadow-xs"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back</span>
            </button>
          )}
          <div>
            <h1 className="font-serif-instrument italic text-3xl sm:text-4xl text-neutral-900 dark:text-neutral-100">
              Resume
            </h1>
            <p className="text-xs text-neutral-500 mt-0.5">
              View and download my professional resume.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-100 transition shadow-sm"
          >
            <Printer className="size-3.5" />
            <span>Print / Save PDF</span>
          </button>
          <a
            href="./resume.pdf"
            download="Suraiya_Ch_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-orange-600 hover:bg-orange-500 text-white transition shadow-sm"
          >
            <Download className="size-3.5" />
            <span>Download</span>
          </a>
        </div>
      </div>

      {/* The Printable Resume Sheet (Modeled exactly after Mohan's Resume) */}
      <div className="max-w-4xl mx-auto bg-white text-[#111827] shadow-xl sm:rounded-lg p-8 sm:p-14 font-sans border border-neutral-200/80 print:shadow-none print:border-none print:p-0 print:m-0 print:max-w-full">
        
        {/* ===================================================================
            HEADER: NAME, TITLE & CONTACT
            =================================================================== */}
        <header className="border-b border-neutral-300 pb-5 mb-5 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 mb-1">
            SURAIYA C H
          </h1>
          <p className="text-base font-semibold text-neutral-700 mb-2">
            Full-Stack Software Engineer • Product-Minded • AI &amp; Security Builder
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-neutral-600">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3 text-neutral-500" />
              Bengaluru, India
            </span>
            <span>•</span>
            <span>+91 86185 07870</span>
            <span>•</span>
            <a
              href="mailto:suraiyach7@gmail.com"
              className="inline-flex items-center gap-1 hover:text-orange-600 transition-colors"
            >
              <Mail className="size-3 text-neutral-500" />
              suraiyach7@gmail.com
            </a>
            <span>•</span>
            <a
              href="https://linkedin.com/in/suraiyach"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-orange-600 transition-colors"
            >
              <Linkedin className="size-3 text-neutral-500" />
              linkedin.com/in/suraiyach
            </a>
            <span>•</span>
            <a
              href="https://github.com/suraiyach"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-orange-600 transition-colors"
            >
              <Github className="size-3 text-neutral-500" />
              github.com/suraiyach
            </a>
            <span>•</span>
            <a
              href="https://resume-taupe-pi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-orange-600 transition-colors"
            >
              <Globe className="size-3 text-neutral-500" />
              resume-taupe-pi.vercel.app
            </a>
          </div>
        </header>

        {/* SUMMARY */}
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2">
            Summary
          </h2>
          <p className="text-xs leading-relaxed text-neutral-800">
            Computer Science &amp; Engineering undergraduate seeking a Software Engineering or Product internship at a high-growth startup. Ships full-stack products end to end (React/TypeScript frontends, FastAPI/Supabase backends, ML anomaly detection, 3D/voice interfaces), paired with PRDs, RICE prioritization, funnel analysis, Cisco-certified Ethical Hacker skills, and 650+ solved algorithmic problems.
          </p>
        </section>

        {/* EDUCATION */}
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2.5">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs mb-1">
            <div className="font-bold text-neutral-900 text-sm">
              BMS Institute of Technology &amp; Management (BMSIT&amp;M), Bengaluru
            </div>
            <div className="font-semibold text-neutral-600">
              2024 – 2028 (Expected)
            </div>
          </div>
          <div className="text-xs text-neutral-700 space-y-0.5">
            <div className="font-medium text-neutral-800">B.E. in Computer Science &amp; Engineering</div>
            <div>
              <span className="font-semibold text-neutral-900">Coursework: </span>
              Data Structures &amp; Algorithms, DBMS (SQL/PostgreSQL), Operating Systems, Computer Networks, Software Engineering, Design &amp; Analysis of Algorithms
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2.5">
            Technical Skills
          </h2>
          <div className="text-xs leading-relaxed space-y-1 text-neutral-800">
            <p><span className="font-semibold text-neutral-900">Languages: </span>JavaScript (ES6+), TypeScript, Python, C++, SQL, HTML5, CSS3</p>
            <p><span className="font-semibold text-neutral-900">Frontend: </span>React, Next.js, Tailwind CSS, Redux Toolkit, Three.js, WebGL / GLSL, Vite, Chart.js</p>
            <p><span className="font-semibold text-neutral-900">Backend &amp; APIs: </span>Node.js, Express, FastAPI, REST API design, JWT authentication, microservices</p>
            <p><span className="font-semibold text-neutral-900">Data &amp; Cloud: </span>PostgreSQL, Supabase (Auth, Realtime, RLS), Redis, Docker, Git, GitHub Actions, AWS S3, Vercel</p>
            <p><span className="font-semibold text-neutral-900">AI / ML: </span>Isolation Forest anomaly detection, NLP embeddings, LLM integration, prompt-driven evaluation</p>
            <p><span className="font-semibold text-neutral-900">Security &amp; Networking: </span>Ethical hacking, vulnerability assessment, TCP/IP, Cisco Packet Tracer, zero-trust telemetry</p>
            <p><span className="font-semibold text-neutral-900">Product &amp; Growth: </span>PRDs &amp; user stories, RICE / MoSCoW, user journey mapping, Agile/Scrum, Google Analytics, Meta Professional Dashboard</p>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2.5">
            Projects
          </h2>

          <div className="mb-3">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">J.A.R.V.I.S. — Ambient 3D Voice Assistant</span>
              <span className="text-neutral-500 font-medium">React, Vite, Three.js, custom GLSL, Claude</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>Built voice-activated ambient intelligence achieving sub-800 ms perceived response latency with a custom WebGL shader HUD and streaming audio.</li>
              <li>Integrated a headless local Claude Code bridge removing dependency on paid inference API keys.</li>
            </ul>
          </div>

          <div className="mb-3">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">Interview Coach — AI PM Interview Evaluator</span>
              <span className="text-neutral-500 font-medium">React, TypeScript, GenAI, Tailwind, Vercel</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>Evaluates product-sense answers across 5 dimensions (CIRCLES framework, analytical rigor, trade-off rationale, metric anchoring) at pm-interview-five.vercel.app.</li>
              <li>Ships real-time AI feedback, company-specific tracks (Google APM, Stripe, Uber), metric gap analysis, and downloadable scorecards.</li>
            </ul>
          </div>

          <div className="mb-3">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">TraceX &amp; TraceX Sentinel — Zero-Trust Security &amp; Forensics Telemetry</span>
              <span className="text-neutral-500 font-medium">Python, FastAPI, Supabase, PostgreSQL, Chrome Extension</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>Engineered SIEM-style audit platform &amp; Chrome extension streaming telemetry to Supabase with RLS policies, Isolation Forest anomaly detection, and SHA-256 chain-of-custody validation.</li>
              <li>Regrouped events into 15-minute activity sessions, cutting false positives by 48% and breach triage latency by 68%.</li>
            </ul>
          </div>

          <div className="mb-3">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">Krypton Terminal — Crypto Market Intelligence Workspace</span>
              <span className="text-neutral-500 font-medium">React, TypeScript, FastAPI, Chart.js, CoinGecko API</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>Built high-frequency crypto dashboard featuring sub-second polling, candlestick charts, and algorithmic volatility alerts.</li>
              <li>Optimized client state management architecture cutting unnecessary re-renders by 42% under heavy live-feed load.</li>
            </ul>
          </div>

          <div className="mb-3">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">DocuPulse — Clinical &amp; Patient Workflow Engine</span>
              <span className="text-neutral-500 font-medium">Next.js, TypeScript, PostgreSQL, AWS S3, Tailwind</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>Streamlined appointment scheduling, digital records, doctor workflows, and RBAC, with an automated triage algorithm reducing simulated clinic wait times by 35%.</li>
            </ul>
          </div>

          <div className="mb-3">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">Cognitive Fuzzer — Adaptive Security Fuzzing Framework</span>
              <span className="text-neutral-500 font-medium">Python, FastAPI, SQLite, Chart.js, ReportLab, Slack API</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>Built feedback-driven fuzzing platform combining a 5-strategy mutation engine, UCB1 + epsilon-greedy bandit selector, and SHA-256 deduplicated corpus with FastAPI/SQLAlchemy/SQLite persistence, live Chart.js dashboard, PDF/JSON/CSV/HTML reports, and Slack webhook alerts (github.com/suraiyach/Cognitive-Fuzzer).</li>
            </ul>
          </div>

          <div className="mb-3">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">AI Legal &amp; Compliance Clause Analyzer</span>
              <span className="text-neutral-500 font-medium">React, Python, FastAPI, NLP Embeddings, PostgreSQL</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>Extracts liability and indemnity clauses from 50+ page documents using vector similarity and risk-scoring classifiers, speeding reviews 4x.</li>
            </ul>
          </div>

          <div className="mb-1">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">Stand-In — AI Delegate for Google Meet (Fork)</span>
              <span className="text-neutral-500 font-medium">TypeScript, Chrome MV3, Hono, Web Audio API, Gemini Live API, Vitest</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>Forked &amp; validated caption-driven Google Meet AI delegate (github.com/suraiyach/The_citadel_of_meet; upstream: Sambhram1) featuring getUserMedia Web Audio mic switching, single-use ephemeral Gemini tokens, chrome-extension:// origin checks, local PDF parsing (unpdf), and incremental meeting memory; verified 74 Vitest unit tests &amp; strict TypeScript build.</li>
            </ul>
          </div>
        </section>

        {/* CERTIFICATIONS & LEADERSHIP */}
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2">
            Certifications &amp; Leadership
          </h2>
          <div className="text-xs text-neutral-700 leading-relaxed space-y-1">
            <p>
              • <span className="font-bold text-neutral-900">Cisco Networking Academy (Nov 2026): </span>
              Ethical Hacker (ID: fa3cff5b-5aa0-4d35-8fac-9a1e28ce8448: recon, exploitation, penetration testing), Getting Started &amp; Exploring Networking with Cisco Packet Tracer (IDs: 4c88d889-5c16-4377-8019-6d2a45e3893f, 327c1c87-2671-4649-9678-25fd80835ec8).
            </p>
            <p>
              • <span className="font-bold text-neutral-900">Full Stack, Product &amp; Growth: </span>
              Meta Full Stack Software Developer Specialization (Meta / Coursera); Product Management on Udemy (Become a Product Manager 13 hrs, UC-daf9585c-0119-41a3-8c3c-9a38ee6b4161; PM Masterclass 30.5 hrs, UC-3b56a42a-a006-4447-b8f9-4673322ecf2c); Digital Marketing (UniAthena &amp; Cambridge International Qualifications).
            </p>
            <p>
              • <span className="font-bold text-neutral-900">Team Captain, Karnataka State (21st Sub-Junior National Championships, TWFI): </span>
              Led team strategy and morale at national level at age 14.
            </p>
            <p>
              • <span className="font-bold text-neutral-900">Algorithmic Problem Solving &amp; Communication: </span>
              Solved 650+ DSA challenges; active Toastmasters International member training in structured impromptu speaking; community builder (@surrayaa_) growing organic engagement with Meta Professional Dashboard analytics.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ResumeDocument;
