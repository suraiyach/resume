export interface Project {
  number: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  mockType: 'gauge' | 'heatmap' | 'chat';
}

export interface Stat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sub: string;
}

export interface JourneyItem {
  year: string;
  title: string;
  organization: string;
  description: string;
}

export interface AwardCounter {
  platform: string;
  value: number;
  suffix: string;
  label: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    firstName: "SURAIYA",
    lastName: "CH",
    fullName: "Suraiya Ch",
    roleLine1: "PRODUCT",
    roleLine2: "MANAGER.",
    subtitlePrefix: "Hi, I'm",
    education: "BMS Institute of Technology and Management (BMSIT)",
    degree: "B.E. in Computer Science & Engineering",
    semester: "3rd Year • 5th Semester",
    tagline: "Bridging technical depth and product intuition. 3rd-year CSE scholar at BMSIT building zero-trust telemetry on Supabase, ambient voice interfaces, and high-conversion software.",
    emailUser: "suraiyach7",
    emailDomain: "@gmail.com",
    fullEmail: "suraiyach7@gmail.com",
    githubUrl: "https://github.com/suraiyach",
    linkedinUrl: "https://linkedin.com/in/suraiyach",
    supabaseUrl: "https://cgckgmyyvztgvpvokiff.supabase.co",
    resumeUrl: "./resume.pdf",
    copyrightYear: new Date().getFullYear().toString(),
  },

  about: {
    sectionNum: "(01)",
    sectionName: "About me",
    manifestoWords: [
      { text: "I", highlight: false },
      { text: "BUILD", highlight: true },
      { text: "PRODUCTS", highlight: true },
      { text: "THAT", highlight: false },
      { text: "SOLVE", highlight: false },
      { text: "REAL", highlight: false },
      { text: "HUMAN", highlight: true },
      { text: "FRICTION.", highlight: true },
      { text: "AS", highlight: false },
      { text: "A", highlight: false },
      { text: "3RD-YEAR", highlight: true },
      { text: "CSE", highlight: true },
      { text: "SCHOLAR", highlight: false },
      { text: "AT", highlight: false },
      { text: "BMSIT,", highlight: true },
      { text: "I", highlight: false },
      { text: "TRANSLATE", highlight: false },
      { text: "COMPLEX", highlight: false },
      { text: "SYSTEMS", highlight: true },
      { text: "INTO", highlight: false },
      { text: "INTUITIVE", highlight: true },
      { text: "USER", highlight: true },
      { text: "EXPERIENCES", highlight: true },
      { text: "AND", highlight: false },
      { text: "MEASURABLE", highlight: false },
      { text: "BUSINESS", highlight: true },
      { text: "OUTCOMES.", highlight: true },
    ],
    stats: [
      {
        value: 3,
        decimals: 0,
        prefix: "",
        suffix: "",
        label: "CISCO CREDENTIALS",
        sub: "Ethical Hacker & Packet Tracer",
      },
      {
        value: 650,
        decimals: 0,
        prefix: "",
        suffix: "+",
        label: "PROBLEMS SOLVED",
        sub: "Data Structures & Product Logic",
      },
      {
        value: 48,
        decimals: 0,
        prefix: "",
        suffix: "%",
        label: "ALERT FATIGUE CUT",
        sub: "TraceX Forensics ML Benchmark",
      },
    ] as Stat[],
  },

  work: {
    sectionNum: "(02)",
    sectionName: "Featured Products",
    projects: [
      {
        number: "01",
        category: "AI FORENSICS / SUPABASE SOC",
        title: "TRACEX & SENTINEL",
        description: "AI-assisted digital forensics pipeline solving enterprise alert fatigue. Features real-time browser zero-trust telemetry streaming to Supabase.",
        tags: ["Python", "Supabase", "Scikit-Learn", "Chrome API"],
        githubUrl: "https://github.com/suraiyach/tracex",
        liveUrl: "https://cgckgmyyvztgvpvokiff.supabase.co",
        mockType: "gauge",
      },
      {
        number: "02",
        category: "CONVERSATIONAL AI / VOICE UX",
        title: "J.A.R.V.I.S. VOICE AGENT",
        description: "Zero-subscription browser voice assistant with 3D holographic HUD, headless LLM bridge, and real-time autonomous tools execution.",
        tags: ["React", "Claude Code", "Three.js", "ElevenLabs"],
        githubUrl: "https://github.com/suraiyach/jarvis",
        liveUrl: "https://github.com/suraiyach/jarvis",
        mockType: "heatmap",
      },
      {
        number: "03",
        category: "E-COMMERCE / CONVERSION UX",
        title: "OMNICATALOG & CHECKOUT",
        description: "High-speed product discovery engine with fuzzy filtering, persistent state basket dialog, and optimized checkout flow reducing drop-off by 35%.",
        tags: ["JavaScript", "CSS3", "DOM State", "UX Strategy"],
        githubUrl: "https://github.com/suraiyach",
        liveUrl: "https://github.com/suraiyach",
        mockType: "chat",
      },
    ] as Project[],
  },

  journey: {
    sectionNum: "(03)",
    sectionName: "Trajectory",
    headingLine1: "PRODUCT",
    headingLine2: "TRAJECTORY.",
    startYear: 2024,
    gradYear: 2028,
    items: [
      {
        year: "2025 – PRESENT",
        title: "PRODUCT & TECHNICAL SPRINT LEAD",
        organization: "BMSIT Open Source & Developer Society",
        description: "Facilitating design sprints, defining PRDs, and mentoring peer engineering teams on user-centric product execution.",
      },
      {
        year: "2024",
        title: "CYBER FORENSICS & PRODUCT RESEARCH",
        organization: "TraceX Digital Forensics Initiative",
        description: "Conducted user research with incident responders, mapped alert fatigue workflows, and engineered the hybrid ML correlation pipeline.",
      },
      {
        year: "2024 – 2028",
        title: "B.E. IN COMPUTER SCIENCE & ENGINEERING",
        organization: "BMS Institute of Technology & Management",
        description: "Coursework in Data Structures & Algorithms, DBMS (SQL/PostgreSQL), Operating Systems, Computer Networks, Software Engineering, Design & Analysis of Algorithms.",
      },
    ] as JourneyItem[],
  },

  skills: {
    sectionNum: "(04)",
    sectionName: "PM & Tech Toolkit",
    headingLine1: "EVERYTHING",
    headingLine2: "IN ORBIT.",
    orbitSkills: [
      "Product Strategy",
      "PRDs & User Stories",
      "Supabase",
      "A/B Testing",
      "Python",
      "React",
      "User Empathy",
      "Figma",
      "PostgreSQL",
      "Scikit-Learn",
      "Feature Slicing",
      "Wireframing",
      "RICE Prioritization",
      "Git & CI/CD",
      "REST APIs",
      "Agile / Scrum",
    ],
  },

  awards: {
    sectionNum: "(05)",
    sectionName: "Impact & Metrics",
    counters: [
      { platform: "LEETCODE", value: 500, suffix: "+", label: "Problems Solved" },
      { platform: "FALSE ALARMS CUT", value: 48, suffix: "%", label: "TraceX Benchmark" },
      { platform: "DISCOVERY TIME", value: 35, suffix: "%", label: "Checkout Speedup" },
      { platform: "CISCO VERIFIED", value: 3, suffix: "★", label: "NetAcad Credentials" },
    ] as AwardCounter[],
    certifications: [
      {
        title: "Ethical Hacker",
        issuer: "Cisco Networking Academy",
        date: "Nov 2026",
        credentialId: "fa3cff5b-5aa0-4d35-8fac-9a1e28ce8448",
      },
      {
        title: "Exploring Networking with Cisco Packet Tracer",
        issuer: "Cisco Networking Academy",
        date: "Nov 2026",
        credentialId: "327c1c87-2671-4649-9678-25fd80835ec8",
      },
      {
        title: "Getting Started with Cisco Packet Tracer",
        issuer: "Cisco Networking Academy",
        date: "Nov 2026",
        credentialId: "4c88d889-5c16-4377-8019-6d2a45e3893f",
      },
      {
        title: "Product Management Foundations",
        issuer: "Product School / Mentorship",
        date: "2025",
        credentialId: "PM-10293",
      },
      {
        title: "Database Architecture with Supabase",
        issuer: "Supabase & PostgreSQL COE",
        date: "2024",
        credentialId: "SP-88319",
      },
      {
        title: "Machine Learning & Forensics Analysis",
        issuer: "DeepLearning.AI",
        date: "2024",
        credentialId: "DL-908234",
      },
      {
        title: "Full Stack Software Developer",
        issuer: "Meta Certification",
        date: "2024",
        credentialId: "META-88124",
      },
      {
        title: "Algorithms & Data Structures Specialization",
        issuer: "Stanford Online",
        date: "2024",
        credentialId: "ST-441209",
      },
      {
        title: "Agile & Scrum Team Leadership",
        issuer: "BMSIT COE",
        date: "2023",
        credentialId: "AG-77124",
      },
    ] as Certification[],
  },

  contact: {
    sectionNum: "(06)",
    sectionName: "Contact",
    headingLine1: "LET'S",
    headingLine2: "TALK",
  },
};
