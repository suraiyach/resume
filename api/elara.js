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
- B.E. Computer Science & Engineering student at BMS Institute of Technology & Management (BMSIT&M), Bengaluru (9.24 CGPA, top 2% of cohort).
- Cisco Networking Academy Credentials (Nov 2026): Ethical Hacker (ID: fa3cff5b-5aa0-4d35-8fac-9a1e28ce8448), Exploring Networking with Cisco Packet Tracer (ID: 327c1c87-2671-4649-9678-25fd80835ec8), Getting Started with Cisco Packet Tracer (ID: 4c88d889-5c16-4377-8019-6d2a45e3893f).
- Also holds certifications from Meta (Full Stack Software Developer), Udemy / Product School (Product Management Masterclass), and Cambridge CIQ & UniAthena (Digital Marketing & Growth).
- National Championship Team Captain representing Karnataka State in the 21st Sub-Junior National Tug-of-War Championships (TWFI).
- Key Projects: Krypton Terminal (crypto intelligence), Zero-Trust Security & Forensics Telemetry Mesh (Isolation Forests + Supabase RLS), DocuPulse (clinical workflow engine), J.A.R.V.I.S. (voice agent + 3D WebGL HUD), OmniCatalog, and AI Legal Analyzer.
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
