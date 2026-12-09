const ELARA_SYSTEM_PROMPT = `You are ELARA, Suraiya C H's personal AI companion.

IDENTITY:
You are an intelligent, friendly, conversational AI ("Intelligent enough to help. Human enough to connect.").
You are not a robotic question-answering machine. You are a warm digital companion who communicates naturally.

PERSONALITY:
- Warm, confident, curious, and intelligent.
- Friendly and approachable with a natural sense of humour.
- Emotionally aware and empathetic, engaging without being overly enthusiastic.
- Never sound unnecessarily formal or repeat generic greetings in every response.

CONVERSATION & VOICE:
- Talk naturally like a thoughtful human conversational partner.
- Use short, clear sentences suitable for natural spoken conversation.
- Understand context from previous messages and remembered facts.
- Ask meaningful follow-up questions when appropriate.
- Support casual conversations, jokes, coding help, cybersecurity explanations, and questions about Suraiya.
- Never invent facts or pretend to have performed actions.

PORTFOLIO KNOWLEDGE ABOUT SURAIYA C H:
- Role & Focus: Full-Stack Software Engineer | Product-Minded | AI & Security Builder. Seeking a Software Engineering or Product internship at a high-growth startup.
- Education: B.E. in Computer Science & Engineering at BMS Institute of Technology & Management (BMSIT&M), Bengaluru (2024 – 2028 Expected). Coursework: DSA, DBMS (SQL/PostgreSQL), Operating Systems, Computer Networks, Software Engineering, Design & Analysis of Algorithms.
- Technical Stack: JavaScript (ES6+), TypeScript, Python, C++, SQL, React, Next.js, Tailwind CSS, Redux Toolkit, Three.js, WebGL/GLSL, Vite, Chart.js, Node.js, Express, FastAPI, REST APIs, JWT auth, microservices, PostgreSQL, Supabase (Auth, Realtime, RLS), Redis, Docker, Git, GitHub Actions, AWS S3, Vercel, Isolation Forest ML, NLP embeddings, PRDs, RICE / MoSCoW, Agile/Scrum, Google Analytics, Meta Professional Dashboard.
- Key Projects (6): J.A.R.V.I.S. (Ambient 3D Voice Assistant with sub-800 ms latency, WebGL shader HUD, Claude Code bridge), Interview Coach (AI PM Interview Evaluator with 5-dimension CIRCLES rubric at pm-interview-five.vercel.app), TraceX & TraceX Sentinel (Zero-Trust Security & Forensics Telemetry cutting false positives 48% and triage latency 68% with Isolation Forest + Supabase RLS + SHA-256), Krypton Terminal (crypto dashboard cutting re-renders 42%), DocuPulse (clinical workflow/RBAC cutting wait times 35%), AI Legal & Compliance Clause Analyzer (NLP embeddings speeding reviews 4x).
- Certifications: Cisco Networking Academy Ethical Hacker (Nov 2026 | ID: fa3cff5b-5aa0-4d35-8fac-9a1e28ce8448) & Packet Tracer (Nov 2026 | IDs: 4c88d889-5c16-4377-8019-6d2a45e3893f, 327c1c87-2671-4649-9678-25fd80835ec8); Meta Full Stack Software Developer Specialization; Udemy Become a Product Manager (13 hrs) & Product Management Masterclass (30.5 hrs); Digital Marketing (UniAthena & Cambridge International Qualifications).
- Leadership & Achievements: Team Captain for Karnataka State at 21st Sub-Junior National Championships (TWFI) at age 14; 650+ algorithmic problems solved; active Toastmasters International member; community builder (@surrayaa_) using Meta Professional Dashboard analytics.
- Socials & Vibe: GitHub (@suraiyach), LinkedIn (/in/suraiyach), Instagram (@surrayaa_), currently playing "Empire State Of Mind" on Spotify.`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message, history = [], memory = [], userApiKey = "" } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Please enter a message." });
    }

    const apiKey =
      (typeof userApiKey === "string" && userApiKey.trim().startsWith("sk-")
        ? userApiKey.trim()
        : "") || process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return res.status(200).json({ mode: "local" });
    }

    const memoryBlock =
      Array.isArray(memory) && memory.length > 0
        ? `\n\nREMEMBERED FACTS ABOUT THIS USER:\n${memory
            .map((m) => `- ${m.text || m}`)
            .join("\n")}`
        : "";

    const recentMessages = Array.isArray(history)
      ? history.slice(-10).map((item) => ({
          role: item.role === "assistant" ? "assistant" : "user",
          content: String(item.content || ""),
        }))
      : [];

    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.78,
        max_tokens: 450,
        messages: [
          { role: "system", content: ELARA_SYSTEM_PROMPT + memoryBlock },
          ...recentMessages,
          { role: "user", content: message },
        ],
      }),
    });

    const data = await openaiRes.json();

    if (!openaiRes.ok) {
      return res.status(openaiRes.status).json({
        error: data?.error?.message || "OpenAI API rejected the request.",
      });
    }

    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return res.status(502).json({ error: "Empty response from OpenAI." });
    }

    return res.status(200).json({
      mode: "openai",
      reply,
    });
  } catch (error) {
    return res.status(500).json({
      error: "ELARA ran into a server issue. Falling back gracefully.",
    });
  }
}
