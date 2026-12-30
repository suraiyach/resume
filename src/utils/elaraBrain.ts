export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  source?: "openai" | "local";
}

export interface MemoryItem {
  id: string;
  text: string;
  createdAt: number;
}

const HISTORY_KEY = "elara_chat_history_v1";
const MEMORY_KEY = "elara_memory_v1";
const API_KEY_STORAGE = "elara_openai_key_v1";
const VOICE_ENABLED_KEY = "elara_voice_enabled_v1";

export function loadHistory(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(-40) : [];
  } catch {
    return [];
  }
}

export function saveHistory(messages: ChatMessage[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(messages.slice(-40)));
  } catch {
    // ignore quota errors
  }
}

export function loadMemories(): MemoryItem[] {
  try {
    const raw = localStorage.getItem(MEMORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMemories(memories: MemoryItem[]) {
  try {
    localStorage.setItem(MEMORY_KEY, JSON.stringify(memories.slice(-30)));
  } catch {
    // ignore quota errors
  }
}

export function loadSavedApiKey(): string {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || "";
  } catch {
    return "";
  }
}

export function saveApiKey(key: string) {
  try {
    if (!key.trim()) {
      localStorage.removeItem(API_KEY_STORAGE);
    } else {
      localStorage.setItem(API_KEY_STORAGE, key.trim());
    }
  } catch {
    // ignore
  }
}

export function loadVoicePreference(): boolean {
  try {
    const raw = localStorage.getItem(VOICE_ENABLED_KEY);
    return raw === null ? true : raw === "true";
  } catch {
    return true;
  }
}

export function saveVoicePreference(enabled: boolean) {
  try {
    localStorage.setItem(VOICE_ENABLED_KEY, String(enabled));
  } catch {
    // ignore
  }
}

export function extractNewMemories(input: string, existing: MemoryItem[]): MemoryItem[] {
  const candidates: string[] = [];
  const trimmed = input.trim();

  const nameMatch = trimmed.match(/\b(?:my name is|call me|i am|i'm)\s+([A-Z][a-zA-Z]{1,20})\b/);
  if (nameMatch && !["asking", "looking", "trying", "building", "studying", "curious"].includes(nameMatch[1].toLowerCase())) {
    candidates.push(`User's name is ${nameMatch[1]}`);
  }

  const explicitRemember = trimmed.match(/\bremember(?:\s+that)?\s+(.{4,120})/i);
  if (explicitRemember) {
    candidates.push(explicitRemember[1].replace(/[.!?]+$/, "").trim());
  }

  const prefMatch = trimmed.match(/\b(?:i really like|i love|my favorite (?:\w+) is|i'm working on|i am working on|i study|i'm studying)\s+(.{3,90})/i);
  if (prefMatch) {
    candidates.push(trimmed.replace(/[.!?]+$/, "").slice(0, 110));
  }

  if (candidates.length === 0) return [];

  const existingLower = new Set(existing.map((m) => m.text.toLowerCase()));
  const fresh: MemoryItem[] = [];
  for (const text of candidates) {
    if (!existingLower.has(text.toLowerCase())) {
      fresh.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        text,
        createdAt: Date.now(),
      });
      existingLower.add(text.toLowerCase());
    }
  }
  return fresh;
}

const JOKES = [
  "Why did the ethical hacker bring a ladder to the network lab? Because they heard the firewall had a high-level bypass! Okay, maybe stick to Packet Tracer.",
  "A SQL query walks into a bar, walks up to two tables, and asks quietly: 'Mind if I join you?'",
  "Why do React developers stay so calm? Because they always know how to manage their state—until an unkeyed list ruins everything.",
  "There are only 10 kinds of people in cybersecurity: those who read binary, and those who clicked the phishing link anyway."
];

export function generateLocalElaraReply(
  input: string,
  memories: MemoryItem[],
  history: ChatMessage[]
): string {
  const q = input.toLowerCase().trim();
  const userNameMem = memories.find((m) => m.text.startsWith("User's name is "));
  const userName = userNameMem ? userNameMem.text.replace("User's name is ", "") : "";

  // Memory recall
  if (/\b(what do you remember|my memory|who am i|do you remember)\b/.test(q)) {
    if (memories.length === 0) {
      return "We haven't locked anything into long-term memory yet! Tell me your name or something you're working on—or say \"remember that...\"—and I'll hold onto it across visits.";
    }
    const list = memories.map((m) => `• ${m.text}`).join("\n");
    return `Here is what I remember so far:\n${list}\n\nYou can edit or clear these anytime using the Memory button at the top.`;
  }

  // Name intro
  if (/\b(my name is|call me)\b/.test(q) && userName) {
    return `Nice to meet you, ${userName}! I've saved that to my memory. What brings you by today—exploring Suraiya's projects, chatting about cybersecurity, or testing out my voice mode?`;
  }

  // Explicit remember request
  if (/\bremember\b/.test(q)) {
    return `Got it${userName ? `, ${userName}` : ""}—tucked safely into memory. What else should we talk through?`;
  }

  // About ELARA itself
  if (/\b(who are you|what is elara|tell me about yourself|your name)\b/.test(q)) {
    return `I'm ELARA—Suraiya's personal AI companion. Intelligent enough to dive into code and cybersecurity, warm enough for an actual conversation. You can talk to me by typing or tapping the mic icon!`;
  }

  // Cisco & Cybersecurity credentials
  if (/\b(cisco|packet tracer|ethical hacker|cert|certification|cyber|security|network)\b/.test(q)) {
    if (/\b(explain|what is|how does|simple|simply)\b/.test(q) && /\b(ethical hacking|hack|penetration|packet tracer|zero[- ]trust)\b/.test(q)) {
      if (q.includes("packet tracer")) {
        return "Cisco Packet Tracer is basically a sandbox city for networks. Instead of wiring physical routers and switches, you build virtual topologies, test IP routing, and watch packets travel step-by-step to catch misconfigurations before deploying live.";
      }
      if (q.includes("zero")) {
        return "Zero-Trust means never trusting a device or request just because it's inside the network. Every request gets verified—think strict identity checks, Row-Level Security on Postgres, and continuous telemetry rather than a single outer firewall.";
      }
      return "Think of ethical hacking like being hired to check a bank vault's locks before real burglars try. You scan for open ports, test weak authentication or misconfigurations, document the risk, and patch it—all legally and responsibly. Suraiya actually earned her Cisco Ethical Hacker certification in November 2026!";
    }
    return `Suraiya is certified through Cisco Networking Academy! She holds three verified credentials from November 2026:\n• Ethical Hacker (recon, vulnerability scanning, exploitation & remediation)\n• Exploring Networking with Cisco Packet Tracer\n• Getting Started with Cisco Packet Tracer\n\nWant me to walk through how she combines that with her AI security project, TraceX?`;
  }

  // Suraiya / Portfolio / Resume / Education
  if (/\b(suraiya|resume|bmsit|college|education|about her|hire|intern|toastmasters|dsa)\b/.test(q)) {
    return `Suraiya C H is a Computer Science & Engineering student at BMSIT&M, Bengaluru (2024 – 2028 Expected), seeking a Software Engineering or Product internship. She ships full-stack products across React, TypeScript, Next.js, FastAPI, Supabase, and Three.js, backed by 650+ DSA problems solved, Cisco Ethical Hacker credentials, Toastmasters International speaking training, and national team captaincy for Karnataka at age 14. Want a tour of her projects?`;
  }

  // Projects
  if (/\b(project|krypton|tracex|docupulse|jarvis|legal|interview coach|cognitive|fuzz|stand[- ]?in|citadel|meet|pm)\b/.test(q)) {
    return `Her portfolio showcases 7 original end-to-end systems plus 1 verified fork: J.A.R.V.I.S. (3D WebGL voice assistant with sub-800 ms latency), Interview Coach (5-dimension AI PM evaluator at pm-interview-five.vercel.app), TraceX & TraceX Sentinel (zero-trust telemetry cutting false positives by 48% and triage latency by 68%), Krypton Terminal (cutting re-renders 42%), DocuPulse (clinical workflows cutting wait times 35%), AI Legal & Compliance Clause Analyzer (speeding contract reviews 4x), Cognitive Fuzzer (adaptive UCB1 fuzzing framework with FastAPI, SQLite, Chart.js, ReportLab reports & Slack alerts), and Stand-In (a fork of Sambhram1/The_citadel_of_meet — caption-driven Google Meet AI delegate verified locally across 74 Vitest tests). Which one sounds most interesting?`;
  }

  // Jokes
  if (/\b(joke|funny|laugh|humor)\b/.test(q)) {
    return JOKES[history.length % JOKES.length];
  }

  // Spotify / Music / Instagram
  if (/\b(music|song|spotify|instagram|insta|social|vibe)\b/.test(q)) {
    return `She's got "Empire State Of Mind" queued up on Spotify right now—you can even connect your own track in the player card—and her Instagram is @surrayaa_. Pretty solid focus playlist if you ask me!`;
  }

  // Voice test
  if (/\b(voice|speak|talk|mic|sound|hello|hi|hey)\b/.test(q)) {
    if (q.length < 18) {
      return `Hey${userName ? ` ${userName}` : ""}! Good to hear from you. How's your day going—building something cool or just exploring?`;
    }
    return `I'm listening! Tap the microphone anytime to speak naturally, or hit Stop if you want to interrupt me mid-sentence. What's on your mind?`;
  }

  // Coding / React / Python help
  if (/\b(react|typescript|python|fastapi|supabase|postgres|three\.js|webgl|code|coding|bug)\b/.test(q)) {
    return `Happy to brainstorm code with you! Whether it's React state design, FastAPI endpoints, Supabase Row-Level Security policies, or Three.js shaders, tell me what you're trying to build or debug and let's break it down cleanly.`;
  }

  // Emotional / Casual
  if (/\b(tired|stressed|overwhelmed|sad|rough day|anxious)\b/.test(q)) {
    return `Take a breather—honestly, trying to push through brain fog rarely beats taking ten quiet minutes away from the screen. Want to talk about what's weighing on you, or tackle one tiny piece together?`;
  }

  // Meaningful conversational fallback
  return `That's an interesting angle${userName ? `, ${userName}` : ""}. Right now I'm running in instant built-in mode (so I work right away without needing an API key), and if you drop an OpenAI key in my Settings gear icon I'll switch straight to live GPT responses. Meanwhile, want to ask about Suraiya's projects, Cisco cybersecurity labs, or tell me what you're working on?`;
}
