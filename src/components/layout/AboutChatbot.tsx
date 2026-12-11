"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, Trash2, Copy, Check, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PixelBot, nextExpression, type BotExpression } from "../home/Logo";
import EnhancedMarkdown from "../primitives/Markdown";

// ─── Types ─────────────────────────────────────────────────────────

type Message = {
  role: "user" | "ai";
  content: string;
  time: string;
};

const stamp = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

/** Small copy-to-clipboard button shown on hover over AI bubbles. */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label="Copy message"
      title="Copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          setCopied(false);
        }
      }}
      className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border hairline bg-background text-muted-foreground opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100 hover:border-foreground hover:text-foreground"
    >
      {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
    </button>
  );
}

type ChatState = "idle" | "loading" | "error";

// ─── Component ─────────────────────────────────────────────────────

const GREETINGS = [
  "Ask me anything ✦",
  "Who is Bhumit?",
  "See his AI projects",
  "Check his certifications",
];

const SUGGESTIONS = [
  "Introduce Bhumit.",
  "What is Bhumit's tech stack?",
  "Tell me about his AI projects.",
  "Where is he studying?",
  "How can I contact?",
  "What's his github, linkedin profile?",
  "What are his certifications?"
];

export function AboutChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>("");
  const [chatState, setChatState] = useState<ChatState>("idle");
  const [stream, setStream] = useState<string>("");
  const [threadId] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const existing = localStorage.getItem("portfolio_threadId");
      if (existing) return existing;
      const fresh = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      localStorage.setItem("portfolio_threadId", fresh);
      return fresh;
    } catch {
      return null;
    }
  });
  const [launching, setLaunching] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [greetingIdx, setGreetingIdx] = useState(0);
  const [showGreeting, setShowGreeting] = useState(false);
  const [expression, setExpression] = useState<BotExpression>("normal");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Playful launch: the bot hops + spins, then the panel slides in. */
  const handleLaunch = () => {
    if (launching || isOpen) return;
    setLaunching(true);
    window.setTimeout(() => {
      setIsOpen(true);
      setHasOpened(true);
      setLaunching(false);
    }, 480);
  };

  /* Rotating greeting bubble above the launcher — pops in for a few
     seconds, then ducks away, cycling phrases. */
  useEffect(() => {
    if (isOpen) return;
    let hideTimer: number;
    const cycle = () => {
      setShowGreeting(true);
      hideTimer = window.setTimeout(() => {
        setShowGreeting(false);
        setGreetingIdx((i) => (i + 1) % GREETINGS.length);
      }, 3200);
    };
    const first = window.setTimeout(cycle, 2500);
    const loop = window.setInterval(cycle, 9000);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(hideTimer);
      window.clearInterval(loop);
    };
  }, [isOpen]);

  // Auto-scroll to bottom

  const handleSend = async (s: string = input) => {
    setChatState("loading");
    setMessages((prev) => [...prev, { role: "user", content: s, time: stamp() }]);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ thread: threadId , query: s }),
      });
      const parts: string[] = [];
      if (!res.body) return;
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        parts.push(decoder.decode(value));
        setChatState("idle");
        setStream(parts.join(""));
      }
      setMessages((prev) => [...prev, { role: "ai", content: parts.join(""), time: stamp() }]);
    } catch {
      setChatState("error");
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "Something went wrong. Please try again in a moment.", time: stamp() },
      ]);
    } finally {
      setChatState("idle");
      setStream("");
      setInput("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend();
  };
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, stream]);


  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);
 
  return (
    <>
      {/* ─── Floating Toggle Button ─────────────────────────────── */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0, opacity: 0, rotate: 12 }}
            transition={{ type: "spring", damping: 18, stiffness: 320 }}
            className="fixed right-6 bottom-6 z-50"
          >
            {/* rotating greeting bubble */}
            <AnimatePresence>
              {showGreeting && !launching && (
                <motion.div
                  key={greetingIdx}
                  initial={{ opacity: 0, y: 8, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.9 }}
                  transition={{ type: "spring", damping: 22, stiffness: 320 }}
                  className="pointer-events-none absolute right-1 bottom-full mb-3 origin-bottom-right rounded-2xl rounded-br-sm border hairline bg-background px-3.5 py-2 font-mono text-[11px] whitespace-nowrap text-foreground shadow-lg"
                  aria-hidden
                >
                  {GREETINGS[greetingIdx]}
                  <span className="absolute right-4 -bottom-1 h-2.5 w-2.5 rotate-45 border-r border-b hairline bg-background" />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.06, rotate: -3 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleLaunch}
              className="group relative flex h-14 cursor-pointer items-center justify-center rounded-2xl border hairline bg-background px-3 shadow-xl transition-colors hover:bg-muted/50"
              aria-label="Open chat with Bhumit's assistant"
            >
              <div className="h-8 w-8 shrink-0">
                <PixelBot
                  size={44}
                  launching={launching}
                  expression={launching ? "excited" : "normal"}
                  isTyping={chatState === "loading"}
                  onClick={handleLaunch}
                />
              </div>
              {/* label expands out of the button on hover */}
              <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:ml-2.5 group-hover:max-w-[120px] group-hover:opacity-100">
                <span className="text-sm font-medium">Chat</span>
              </span>
              {/* unread dot until first open */}
              {!hasOpened && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-background bg-emerald-500" />
                </span>
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Side Panel (pushes content, not overlay) ───────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop for mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
            />

            {/* Chat Panel - slides from right, fixed width */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 z-50 flex h-[100dvh] w-full max-w-[420px] flex-col overflow-hidden border-l hairline bg-background shadow-2xl md:rounded-l-[28px]"
            >
              {/* Header */}
              <div className="flex shrink-0 items-center justify-between border-b hairline bg-secondary/60 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div
                    className="relative flex h-10 w-10 items-center justify-center rounded-xl border hairline bg-background"
                    title="Click the bot to change its mood"
                  >
                    <div className="h-7 w-7">
                      <PixelBot
                        size={34}
                        expression={chatState === "loading" ? "excited" : expression}
                        isTyping={chatState === "loading"}
                        onClick={() => setExpression((e) => nextExpression(e))}
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold tracking-tight">
                      Bhumit&apos;s Assistant
                    </h3>
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {chatState === "loading" ? "Thinking…" : "Online · replies instantly"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-all hover:bg-background hover:text-foreground active:scale-90 cursor-pointer disabled:opacity-30"
                    onClick={() => {
                      setMessages([]);
                      setStream("");
                    }}
                    disabled={messages.length === 0}
                    title="Clear conversation"
                    aria-label="Clear conversation"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-all hover:bg-background hover:text-foreground active:scale-90 cursor-pointer"
                    aria-label="Close chat"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
                {/* Welcome / empty state */}
                {messages.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="pt-4"
                  >
                    <div className="mx-auto h-[72px] w-[72px]">
                      <PixelBot size={72} expression="happy" />
                    </div>
                    <h4 className="font-display mt-4 text-center text-lg font-medium tracking-tight">
                      Hey, I&apos;m Bhumit&apos;s assistant <span aria-hidden>✦</span>
                    </h4>
                    <p className="mx-auto mt-2 max-w-[280px] text-center text-sm leading-relaxed text-muted-foreground">
                      Ask me about his projects, stack, studies or how to reach him.
                    </p>
                    <p className="mt-7 mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      <Sparkles size={12} /> Try asking
                    </p>
                    <div className="space-y-2">
                      {SUGGESTIONS.map((s, i) => (
                        <motion.button
                          key={s}
                          type="button"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15 + i * 0.06, duration: 0.35 }}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSend(s)}
                          className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border hairline bg-background px-4 py-3 text-left text-sm transition-colors duration-200 hover:border-foreground/50 hover:bg-secondary/60"
                        >
                          <span>{s}</span>
                          <ArrowUpRight
                            size={15}
                            className="shrink-0 text-muted-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                          />
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {messages.map((m, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className={`group flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {m.role === "ai" && (
                      <span
                        aria-hidden
                        className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-foreground text-paper"
                      >
                        <Sparkles size={12} />
                      </span>
                    )}
                    <div className={`flex max-w-[85%] flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                      <div
                        className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          m.role === "user"
                            ? "rounded-br-sm bg-foreground text-paper"
                            : "rounded-tl-sm border hairline bg-secondary/50"
                        }`}
                      >
                        {m.role === "ai" ? (
                          <EnhancedMarkdown content={m.content} />
                        ) : (
                          m.content
                        )}
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5 px-1">
                        {m.role === "ai" && <CopyButton text={m.content} />}
                        <span className="font-mono text-[10px] text-muted-foreground/70">
                          {m.time}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Streaming reply */}
                {stream && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start gap-2.5"
                  >
                    <span
                      aria-hidden
                      className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-foreground text-paper"
                    >
                      <Sparkles size={12} />
                    </span>
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm border hairline bg-secondary/50 px-4 py-3 text-sm leading-relaxed">
                      <EnhancedMarkdown content={stream} />
                      <motion.span
                        aria-hidden
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.9, repeat: Infinity }}
                        className="ml-1 inline-block h-3.5 w-[2px] translate-y-0.5 bg-foreground"
                      />
                    </div>
                  </motion.div>
                )}
                {/* Typing indicator */}
                {chatState === "loading" && !stream && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start gap-2.5"
                  >
                    <span
                      aria-hidden
                      className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-foreground text-paper"
                    >
                      <Sparkles size={12} />
                    </span>
                    <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border hairline bg-secondary/50 px-4 py-3.5">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: i * 0.15,
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form
                onSubmit={handleSubmit}
                className="shrink-0 border-t hairline bg-secondary/40 px-4 pt-3 pb-4"
              >
                <div className="flex items-center gap-2 rounded-full border hairline bg-background py-1.5 pr-1.5 pl-4 shadow-sm transition-colors duration-200 focus-within:border-foreground/60">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Bhumit…"
                    disabled={chatState === "loading"}
                    aria-label="Message"
                    className="flex-1 bg-transparent py-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || chatState === "loading"}
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-foreground text-paper transition-all duration-200 hover:scale-105 active:scale-90 disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:scale-100"
                    aria-label="Send message"
                  >
                    <Send size={14} />
                  </button>
                </div>
                <p className="mt-2.5 text-center font-mono text-[10px] tracking-wide text-muted-foreground/70">
                  Press Enter to send · answers from Bhumit&apos;s portfolio
                </p>
              </form>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
