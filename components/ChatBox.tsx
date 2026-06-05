"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessagesSquare, X, User, Terminal, RotateCcw } from "lucide-react";
import { faqs, chatGreeting, type QA } from "@/lib/faq";

type Msg = { role: "user" | "bot"; content: string; typing?: boolean };

export default function ChatBox() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", content: chatGreeting },
  ]);
  const [asked, setAsked] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Let other components open the box via a custom event.
  useEffect(() => {
    const handler = () => setOpen(true);
    document.addEventListener("open-chat", handler);
    return () => document.removeEventListener("open-chat", handler);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  function ask(item: QA) {
    if (busy) return;
    setBusy(true);
    setAsked((prev) => new Set(prev).add(item.q));
    setMessages((m) => [...m, { role: "user", content: item.q }]);

    // Brief "typing" indicator, then typewriter-reveal the answer.
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", content: "", typing: true }]);
      let i = 0;
      const full = item.a;
      const interval = setInterval(() => {
        i += 3; // characters per tick
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = {
            role: "bot",
            content: full.slice(0, i),
            typing: i < full.length,
          };
          return copy;
        });
        if (i >= full.length) {
          clearInterval(interval);
          setBusy(false);
        }
      }, 12);
    }, 350);
  }

  function reset() {
    setMessages([{ role: "bot", content: chatGreeting }]);
    setAsked(new Set());
    setBusy(false);
  }

  const remaining = faqs.filter((f) => !asked.has(f.q));

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
        onClick={() => setOpen((o) => !o)}
        aria-label="Open query chat box"
        className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-violet text-base-900 shadow-[0_0_30px_-5px_rgba(34,211,238,0.6)] transition-transform hover:scale-110"
      >
        {/* rotating conic glow ring */}
        <span className="pointer-events-none absolute -inset-1 -z-10 rounded-2xl bg-[conic-gradient(from_0deg,#22d3ee,#a855f7,#3b82f6,#22d3ee)] opacity-60 blur-[6px] [animation:spin_6s_linear_infinite]" />
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessagesSquare className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="fixed bottom-24 right-4 z-50 flex h-[min(72vh,580px)] w-[min(92vw,400px)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-base-800/95 shadow-2xl backdrop-blur-xl"
          >
            {/* neon top border */}
            <div className="h-[2px] w-full bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-blue" />

            {/* Header */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan to-accent-violet text-base-900">
                <Terminal className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-white">Quick Chat</p>
                <p className="flex items-center gap-1.5 font-mono text-[11px] text-gray-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                  pick a question · instant answers
                </p>
              </div>
              <button
                onClick={reset}
                aria-label="Reset chat"
                className="ml-auto rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-white/5 hover:text-accent-cyan"
                title="Start over"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 ${
                    m.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                      m.role === "user"
                        ? "bg-white/10 text-gray-300"
                        : "bg-gradient-to-br from-accent-cyan to-accent-violet text-base-900"
                    }`}
                  >
                    {m.role === "user" ? (
                      <User className="h-4 w-4" />
                    ) : (
                      <Terminal className="h-4 w-4" />
                    )}
                  </span>
                  <div
                    className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "rounded-tr-sm bg-accent-blue/20 text-gray-100"
                        : "rounded-tl-sm border border-white/5 bg-white/[0.06] text-gray-200"
                    }`}
                  >
                    {m.content}
                    {m.typing && (
                      <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-accent-cyan align-middle" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Question chips */}
            <div className="border-t border-white/10 bg-white/[0.03] p-3">
              {remaining.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {remaining.map((f) => (
                    <button
                      key={f.q}
                      disabled={busy}
                      onClick={() => ask(f)}
                      className="rounded-full border border-white/10 bg-base-900 px-3 py-1.5 text-left text-xs text-gray-300 transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan disabled:opacity-40"
                    >
                      {f.q}
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  onClick={reset}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-3 py-2 text-xs font-medium text-accent-cyan transition-colors hover:bg-accent-cyan/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Ask again
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
