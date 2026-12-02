import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Brain,
  Settings,
  X,
  Trash2,
  Plus,
  Square,
  Sparkles,
} from "lucide-react";
import {
  ChatMessage,
  MemoryItem,
  extractNewMemories,
  generateLocalElaraReply,
  loadHistory,
  loadMemories,
  loadSavedApiKey,
  loadVoicePreference,
  saveApiKey,
  saveHistory,
  saveMemories,
  saveVoicePreference,
} from "../utils/elaraBrain";

interface ElaraCompanionProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

const STARTER_PROMPTS = [
  "Tell me about Suraiya & her Cisco certs",
  "Explain ethical hacking simply",
  "What do you remember about me?",
  "Tell me a programmer joke",
];

function pickNaturalFemaleVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferred = [
    "Samantha",
    "Google UK English Female",
    "Microsoft Zira",
    "Karen",
    "Victoria",
    "Veena",
    "Rishi",
    "Tessa",
  ];
  for (const name of preferred) {
    const match = voices.find((v) => v.name.includes(name));
    if (match) return match;
  }
  const enIn = voices.find((v) => v.lang.startsWith("en-IN"));
  if (enIn) return enIn;
  return voices.find((v) => v.lang.startsWith("en")) || voices[0];
}

export const ElaraCompanion: React.FC<ElaraCompanionProps> = ({ isOpen, onOpenChange }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadHistory());
  const [memories, setMemories] = useState<MemoryItem[]>(() => loadMemories());
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(() => loadVoicePreference());
  const [showMemory, setShowMemory] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [newMemoryDraft, setNewMemoryDraft] = useState("");
  const [apiKeyDraft, setApiKeyDraft] = useState<string>(() => loadSavedApiKey());
  const [savedApiKey, setSavedApiKey] = useState<string>(() => loadSavedApiKey());
  const [brainMode, setBrainMode] = useState<"local" | "openai">(() =>
    loadSavedApiKey() ? "openai" : "local"
  );

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    saveHistory(messages);
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  useEffect(() => {
    saveMemories(memories);
  }, [memories]);

  useEffect(() => {
    // Preload speech voices in Safari/Chrome
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.stop();
    };
  }, []);

  const stopSpeaking = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const speakText = (text: string) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    const clean = text.replace(/[•✦✳↗♡🚀🐾✨]/g, "").trim();
    if (!clean) return;

    const utterance = new SpeechSynthesisUtterance(clean);
    const voice = pickNaturalFemaleVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = 1.02;
    utterance.pitch = 1.08;
    utterance.lang = voice?.lang || "en-IN";
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || isThinking) return;

    stopSpeaking();
    setInput("");

    // Extract & store long-term memory automatically
    const freshMemories = extractNewMemories(text, memories);
    const nextMemories = freshMemories.length ? [...memories, ...freshMemories] : memories;
    if (freshMemories.length) {
      setMemories(nextMemories);
    }

    const userMsg: ChatMessage = {
      id: `${Date.now()}-u`,
      role: "user",
      content: text,
      timestamp: Date.now(),
    };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setIsThinking(true);

    try {
      let replyText = "";
      let usedSource: "openai" | "local" = "local";

      try {
        const res = await fetch("/api/elara", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            history: messages.slice(-8).map((m) => ({ role: m.role, content: m.content })),
            memory: nextMemories.map((m) => m.text),
            userApiKey: savedApiKey,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data.mode === "openai" && data.reply) {
            replyText = data.reply;
            usedSource = "openai";
            setBrainMode("openai");
          }
        }
      } catch {
        // Gracefully fall back to built-in ELARA brain
      }

      if (!replyText) {
        replyText = generateLocalElaraReply(text, nextMemories, updatedHistory);
        usedSource = "local";
      }

      const botMsg: ChatMessage = {
        id: `${Date.now()}-a`,
        role: "assistant",
        content: replyText,
        timestamp: Date.now(),
        source: usedSource,
      };
      setMessages((prev) => [...prev, botMsg]);
      speakText(replyText);
    } finally {
      setIsThinking(false);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    // Allow interrupting ELARA mid-sentence cleanly
    stopSpeaking();

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      const fallbackMsg: ChatMessage = {
        id: `${Date.now()}-sys`,
        role: "assistant",
        content:
          "Voice input needs Chrome, Edge, or Safari's speech recognition enabled. Feel free to type right here—I can still speak replies aloud!",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      setIsListening(false);
      if (transcript.trim()) {
        sendMessage(transcript);
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const handleToggleVoiceOutput = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    saveVoicePreference(next);
    if (!next) stopSpeaking();
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newMemoryDraft.trim();
    if (!cleaned) return;
    setMemories((prev) => [
      ...prev,
      { id: `${Date.now()}`, text: cleaned, createdAt: Date.now() },
    ]);
    setNewMemoryDraft("");
  };

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    saveApiKey(apiKeyDraft);
    setSavedApiKey(apiKeyDraft.trim());
    setBrainMode(apiKeyDraft.trim() ? "openai" : "local");
    setShowSettings(false);
  };

  const statusLabel = isListening
    ? "Listening..."
    : isSpeaking
    ? "Speaking..."
    : isThinking
    ? "Thinking..."
    : brainMode === "openai"
    ? "OpenAI Connected"
    : "AI online";

  return (
    <>
      {/* Floating Minimal White & Lavender Launcher Pill */}
      {!isOpen && (
        <button
          type="button"
          className="elara-launcher"
          onClick={() => onOpenChange(true)}
          aria-label="Open ELARA AI Companion"
        >
          <span className="elara-launcher-orb" aria-hidden="true" />
          <span className="elara-launcher-text">
            <strong>ELARA ✦</strong>
            <small>Ask AI · Voice</small>
          </span>
        </button>
      )}

      {/* Full Minimal White & Lavender ChatGPT-Style ELARA Modal */}
      {isOpen && (
        <div
          className="elara-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="ELARA Personal AI Companion"
          onClick={() => onOpenChange(false)}
        >
          <div className="elara-shell" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <header className="elara-header">
              <div className="elara-brand">
                <div className={`elara-header-orb ${isSpeaking || isListening ? "active" : ""}`} />
                <div>
                  <div className="elara-logo">ELARA ✦</div>
                  <div className="elara-status">
                    <span className={`elara-status-dot ${isListening ? "listening" : isSpeaking ? "speaking" : ""}`} />
                    <span>{statusLabel}</span>
                  </div>
                </div>
              </div>

              <div className="elara-toolbar">
                {isSpeaking && (
                  <button
                    type="button"
                    className="elara-tool-btn elara-interrupt-btn"
                    onClick={stopSpeaking}
                    title="Interrupt ELARA"
                  >
                    <Square size={12} />
                    <span>Stop</span>
                  </button>
                )}

                <button
                  type="button"
                  className={`elara-tool-btn ${voiceEnabled ? "on" : ""}`}
                  onClick={handleToggleVoiceOutput}
                  title={voiceEnabled ? "Mute ELARA voice" : "Enable ELARA voice"}
                >
                  {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                  <span className="elara-hide-sm">{voiceEnabled ? "Voice On" : "Muted"}</span>
                </button>

                <button
                  type="button"
                  className={`elara-tool-btn ${showMemory ? "on" : ""}`}
                  onClick={() => {
                    setShowMemory((p) => !p);
                    setShowSettings(false);
                  }}
                  title="Manage ELARA long-term memory"
                >
                  <Brain size={14} />
                  <span className="elara-hide-sm">Memory ({memories.length})</span>
                </button>

                <button
                  type="button"
                  className={`elara-tool-btn ${showSettings ? "on" : ""}`}
                  onClick={() => {
                    setShowSettings((p) => !p);
                    setShowMemory(false);
                  }}
                  title="Connect OpenAI API Key"
                >
                  <Settings size={14} />
                </button>

                <button
                  type="button"
                  className="elara-close-btn"
                  onClick={() => {
                    stopSpeaking();
                    onOpenChange(false);
                  }}
                  aria-label="Close ELARA"
                >
                  <X size={16} />
                </button>
              </div>
            </header>

            {/* Long-Term Memory Panel */}
            {showMemory && (
              <div className="elara-subpanel">
                <div className="elara-subpanel-head">
                  <strong>
                    <Brain size={14} /> Long-Term Memory
                  </strong>
                  {memories.length > 0 && (
                    <button
                      type="button"
                      className="elara-text-btn"
                      onClick={() => setMemories([])}
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <p className="elara-subpanel-hint">
                  ELARA remembers your name, preferences, and notes across visits. Add or remove items anytime:
                </p>
                <form className="elara-subpanel-form" onSubmit={handleAddMemory}>
                  <input
                    type="text"
                    value={newMemoryDraft}
                    onChange={(e) => setNewMemoryDraft(e.target.value)}
                    placeholder="e.g., I'm preparing for cybersecurity interviews"
                  />
                  <button type="submit" aria-label="Add memory">
                    <Plus size={14} />
                  </button>
                </form>
                <div className="elara-memory-list">
                  {memories.length === 0 ? (
                    <span className="elara-empty-note">
                      No saved memories yet. Say "My name is..." or "Remember that..." in chat!
                    </span>
                  ) : (
                    memories.map((m) => (
                      <div key={m.id} className="elara-memory-chip">
                        <span>{m.text}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setMemories((prev) => prev.filter((item) => item.id !== m.id))
                          }
                          aria-label="Forget memory"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* OpenAI Brain Settings Panel */}
            {showSettings && (
              <div className="elara-subpanel">
                <div className="elara-subpanel-head">
                  <strong>
                    <Sparkles size={14} /> Connect OpenAI Brain (Optional)
                  </strong>
                </div>
                <p className="elara-subpanel-hint">
                  ELARA works out of the box right now! To switch to live OpenAI GPT replies, paste an
                  OpenAI API key below (saved only in your browser) or set <code>OPENAI_API_KEY</code> on Vercel.
                </p>
                <form className="elara-subpanel-form" onSubmit={handleSaveApiKey}>
                  <input
                    type="password"
                    value={apiKeyDraft}
                    onChange={(e) => setApiKeyDraft(e.target.value)}
                    placeholder="sk-..."
                  />
                  <button type="submit">Save</button>
                </form>
                {messages.length > 0 && (
                  <button
                    type="button"
                    className="elara-text-btn"
                    style={{ marginTop: "8px" }}
                    onClick={() => {
                      setMessages([]);
                      setShowSettings(false);
                    }}
                  >
                    Clear conversation history
                  </button>
                )}
              </div>
            )}

            {/* Main Chat Canvas */}
            <div className="elara-main">
              {messages.length === 0 ? (
                <div className="elara-welcome">
                  <div className={`elara-orb ${isListening ? "listening" : isSpeaking ? "speaking" : ""}`} />
                  <h3>Hello, I&apos;m ELARA.</h3>
                  <p className="elara-subtitle">
                    Your personal AI companion. Intelligent enough to help, human enough to connect.
                  </p>
                  <div className="elara-starter-grid">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        className="elara-starter-chip"
                        onClick={() => sendMessage(prompt)}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="elara-messages">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`elara-msg ${msg.role === "user" ? "user" : "bot"}`}
                    >
                      <div className="elara-msg-text">{msg.content}</div>
                      {msg.role === "assistant" && (
                        <button
                          type="button"
                          className="elara-replay-btn"
                          onClick={() => speakText(msg.content)}
                          title="Speak aloud"
                          aria-label="Speak reply aloud"
                        >
                          <Volume2 size={12} />
                        </button>
                      )}
                    </div>
                  ))}
                  {isThinking && (
                    <div className="elara-msg bot elara-thinking">
                      <span />
                      <span />
                      <span />
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Footer Input & Voice Bar */}
            <footer className="elara-footer">
              <div className="elara-input-wrap">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  placeholder={isListening ? "Listening... speak naturally" : "Talk to ELARA..."}
                  aria-label="Message ELARA"
                />
                <button
                  type="button"
                  className={`elara-circle-btn ${isListening ? "mic-active" : ""}`}
                  onClick={toggleListening}
                  title={isListening ? "Stop listening" : "Speak to ELARA"}
                  aria-label="Voice input"
                >
                  {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                </button>
                <button
                  type="button"
                  className="elara-circle-btn send"
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isThinking}
                  title="Send message"
                  aria-label="Send message"
                >
                  <Send size={17} />
                </button>
              </div>
            </footer>
          </div>
        </div>
      )}
    </>
  );
};
