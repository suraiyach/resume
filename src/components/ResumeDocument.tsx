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
            Suraiya Ch
          </h1>
          <p className="text-base font-semibold text-neutral-700 mb-2">
            Product Manager • Full Stack Developer • AI Forensics Researcher
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-neutral-600">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3 text-neutral-500" />
              Bengaluru, India
            </span>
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
              LinkedIn
            </a>
            <span>•</span>
            <a
              href="https://github.com/suraiyach"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-orange-600 transition-colors"
            >
              <Github className="size-3 text-neutral-500" />
              GitHub
            </a>
            <span>•</span>
            <a
              href="https://cgckgmyyvztgvpvokiff.supabase.co"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-orange-600 transition-colors"
            >
              <Globe className="size-3 text-neutral-500" />
              Portfolio
            </a>
          </div>
        </header>

        {/* ===================================================================
            SECTION 1: TECHNICAL SKILLS
            =================================================================== */}
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2.5">
            Technical Skills
          </h2>
          <div className="text-xs leading-relaxed space-y-1 text-neutral-800">
            <p>
              <span className="font-semibold text-neutral-900">Languages: </span>
              Python, JavaScript (ES6+), TypeScript, SQL (PostgreSQL), HTML5, CSS3, C++
            </p>
            <p>
              <span className="font-semibold text-neutral-900">Developer Tools: </span>
              VS Code, Cursor, Postman, Git, GitHub, Chrome DevTools, Supabase Studio, Figma, Docker
            </p>
            <p>
              <span className="font-semibold text-neutral-900">Technologies / Frameworks: </span>
              React.js, Next.js, Node.js, Express.js, Supabase, PostgreSQL, Scikit-Learn, Tailwind CSS, Three.js, REST APIs, Agile / Scrum
            </p>
            <p>
              <span className="font-semibold text-neutral-900">Networking &amp; Cybersecurity (Cisco): </span>
              Cisco Packet Tracer, Ethical Hacking, Vulnerability Assessment, TCP/IP Routing &amp; Switching, Zero-Trust Telemetry
            </p>
          </div>
        </section>

        {/* ===================================================================
            SECTION 2: EDUCATION
            =================================================================== */}
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2.5">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs mb-1">
            <div className="font-bold text-neutral-900 text-sm">
              BMS Institute of Technology &amp; Management (BMSIT)
            </div>
            <div className="font-semibold text-neutral-600">
              2023 – 2027
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs text-neutral-700">
            <div>
              Bachelor of Engineering in Computer Science &amp; Engineering – <span className="font-bold text-neutral-900">CGPA: 9.24</span> (Top 2% of Class)
            </div>
            <div className="text-neutral-500">
              Bengaluru, India
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 3: EXPERIENCE
            =================================================================== */}
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2.5">
            Experience
          </h2>

          {/* Role 1 */}
          <div className="mb-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs mb-0.5">
              <div className="font-bold text-neutral-900 text-sm">
                BMSIT Open Source &amp; Developer Society
              </div>
              <div className="font-semibold text-neutral-600">
                08 2024 – Present
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs text-neutral-700 font-medium mb-1.5">
              <div className="italic">Product &amp; Technical Sprint Lead</div>
              <div className="text-neutral-500">Bengaluru, India</div>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-1 text-neutral-700 leading-normal">
              <li>
                Directing product roadmaps and agile sprint cadences for <span className="font-semibold text-neutral-900">50+ student engineers</span> across collaborative campus developer initiatives and open-source releases.
              </li>
              <li>
                Facilitating bi-weekly design sprints, authoring PRDs, conducting backlog refinement, and feature slicing—accelerating contributor delivery cycle by <span className="font-semibold text-neutral-900">40%</span>.
              </li>
              <li>
                Spearheaded the migration of community workflow tooling to Next.js and Supabase, implementing custom role-based access control (RBAC) and real-time synchronization.
              </li>
              <li>
                Mentored peer developers on logic building, debugging, zero-trust telemetry patterns, and user-centric software execution.
              </li>
            </ul>
          </div>

          {/* Role 2 */}
          <div className="mb-2">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs mb-0.5">
              <div className="font-bold text-neutral-900 text-sm">
                TraceX Digital Forensics Initiative
              </div>
              <div className="font-semibold text-neutral-600">
                01 2024 – 12 2024
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs text-neutral-700 font-medium mb-1.5">
              <div className="italic">Cyber Forensics &amp; Product Researcher</div>
              <div className="text-neutral-500">Bengaluru, India</div>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-1 text-neutral-700 leading-normal">
              <li>
                Conducted qualitative interviews with incident response analysts to isolate high-frequency enterprise alert fatigue bottlenecks and repetitive triage patterns.
              </li>
              <li>
                Engineered an automated anomaly triage engine using Scikit-Learn and Python, reducing false-positive triage overhead by <span className="font-semibold text-neutral-900">48%</span> across 50,000+ benchmark events.
              </li>
              <li>
                Architected low-latency browser telemetry streaming client capturing DOM, HTTP, and extension hooks directly into Supabase PostgreSQL tables.
              </li>
              <li>
                Synthesized experimental findings into actionable product specifications and presented telemetry whitepapers to faculty and industry mentors.
              </li>
            </ul>
          </div>
        </section>

        {/* ===================================================================
            SECTION 4: PROJECTS
            =================================================================== */}
        <section className="mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2.5">
            Projects
          </h2>

          {/* Project 1 */}
          <div className="mb-3.5">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">
                TraceX &amp; Sentinel – AI Forensics &amp; Supabase SOC Pipeline
              </span>
              <span className="text-neutral-500 font-medium">Python, Supabase, Scikit-Learn</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>
                Engineered an AI-assisted digital forensics pipeline solving enterprise alert fatigue through real-time zero-trust browser telemetry streaming.
              </li>
              <li>
                Trained Isolation Forest and Random Forest anomaly models reaching <span className="font-semibold text-neutral-900">99.2% benchmark recall</span> on suspicious process hooks.
              </li>
              <li>
                Designed real-time incident triage dashboards connected to Supabase PostgreSQL triggers for immediate alert notifications.
              </li>
            </ul>
          </div>

          {/* Project 2 */}
          <div className="mb-3.5">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">
                J.A.R.V.I.S. – Autonomous Voice Agent &amp; 3D Holographic HUD
              </span>
              <span className="text-neutral-500 font-medium">React, Three.js, Claude API, ElevenLabs</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>
                Built an ambient zero-subscription browser voice assistant with a real-time audio-reactive 3D WebGL holographic visualizer HUD.
              </li>
              <li>
                Orchestrated sub-300ms audio streaming with speech synthesis and dynamic LLM tool calling (calendar, system lookups, GitHub).
              </li>
              <li>
                Engineered headless agent orchestration with automated fallback routing across multiple inference providers.
              </li>
            </ul>
          </div>

          {/* Project 3 */}
          <div className="mb-3.5">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">
                OmniCatalog &amp; Conversion Engine – E-Commerce UX Architecture
              </span>
              <span className="text-neutral-500 font-medium">JavaScript, React, CSS3, DOM State</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>
                Developed a high-velocity product discovery engine with sub-millisecond Levenshtein fuzzy filtering and persistent DOM state basket dialog.
              </li>
              <li>
                A/B tested checkout flow optimizations, reducing cart abandonment and checkout drop-off by <span className="font-semibold text-neutral-900">35%</span>.
              </li>
              <li>
                Engineered zero-dependency cart state machines operating under 4ms latency with full WCAG 2.1 AA accessibility compliance.
              </li>
            </ul>
          </div>

          {/* Project 4 */}
          <div className="mb-2">
            <div className="flex items-baseline justify-between text-xs mb-0.5">
              <span className="font-bold text-neutral-900 text-[13px]">
                Craft &amp; Vector UI – Kinetic UI &amp; Scaffolding Tooling
              </span>
              <span className="text-neutral-500 font-medium">TypeScript, Node.js, Tailwind CSS, GSAP</span>
            </div>
            <ul className="list-disc list-outside ml-4 text-xs space-y-0.5 text-neutral-700 leading-normal">
              <li>
                Crafted uncommon motion-driven UI components with physics-based spring curves and 60fps hardware acceleration.
              </li>
              <li>
                Built CLI tools automating developer scaffolding for Next.js, Vite, and Express with configurable databases and authentication.
              </li>
            </ul>
          </div>
        </section>

        {/* ===================================================================
            SECTION 5: CISCO CREDENTIALS, CERTIFICATIONS & HONORS
            =================================================================== */}
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2">
            Cisco Credentials, Certifications &amp; Honors
          </h2>
          <div className="text-xs text-neutral-700 leading-relaxed space-y-1">
            <p>
              • <span className="font-bold text-neutral-900">Cisco Networking Academy (Nov 2026): </span>
              Ethical Hacker (ID: fa3cff5b-5aa0-4d35-8fac-9a1e28ce8448), Exploring Networking with Cisco Packet Tracer (ID: 327c1c87-2671-4649-9678-25fd80835ec8), Getting Started with Cisco Packet Tracer (ID: 4c88d889-5c16-4377-8019-6d2a45e3893f).
            </p>
            <p>
              • <span className="font-bold text-neutral-900">Product &amp; Software Certifications: </span>
              Meta Full Stack Software Developer Specialization, The Product Management Masterclass (Udemy), Executive Diploma in Digital Marketing &amp; Growth (Cambridge CIQ &amp; UniAthena).
            </p>
            <p>
              • <span className="font-bold text-neutral-900">650+ Problems Solved: </span>
              Data structures, algorithms, graph theory, and dynamic programming across competitive coding platforms.
            </p>
            <p>
              • <span className="font-bold text-neutral-900">National Championship Team Captain: </span>
              Represented Karnataka State as Team Captain at the 21st Sub-Junior National Championships (Tug-of-War Federation of India, Recognized by Ministry of Youth Affairs &amp; Sports, Govt. of India).
            </p>
            <p>
              • <span className="font-bold text-neutral-900">Academic Excellence Award: </span>
              Sustained 9.24 CGPA rank in top 2% of BMSIT Computer Science &amp; Engineering cohort.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ResumeDocument;
