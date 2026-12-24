"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import ChatMessage, { type Msg } from "./ChatMessage";
import { api, errorMessage } from "@/lib/api";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useLang } from "@/i18n/useLang";

// Floating Harvest Assistant: a button in the corner that opens a small chat.
// Guests can type, but a buyer sign-in is required to get an answer, so a guest
// gets a friendly greeting that points to sign-in instead of calling the API.
export default function AssistantWidget() {
  const { t } = useLang();
  const { user, role, loading } = useCurrentUser();
  const reduce = useReducedMotion();
  const canChat = Boolean(user) && role === "user";

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [thinking, setThinking] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, thinking, open]);

  // Close on Escape for keyboard users.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(question: string) {
    const q = question.trim();
    if (!q || thinking) return;

    if (!canChat) {
      setMessages((m) => [...m, { role: "user", text: q }, { role: "assistant", text: t("widget.greetGuest") }]);
      setText("");
      return;
    }

    const history = messages;
    setMessages([...history, { role: "user", text: q }]);
    setText("");
    setThinking(true);
    try {
      const res = await api<{ reply: string }>("/ai/chat", { method: "POST", auth: true, body: { message: q, history } });
      setMessages((m) => [...m, { role: "assistant", text: res.reply }]);
    } catch (e) {
      const message = errorMessage(e);
      setMessages((m) => [...m, { role: "assistant", text: message }]);
      toast.error(message);
    } finally {
      setThinking(false);
    }
  }

  const ideas = [t("widget.idea1"), t("widget.idea2"), t("widget.idea3")];

  return (
    <>
      {/* Launcher button, bottom-right on every screen, above the safe area on phones. */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t("widget.close") : t("widget.open")}
        aria-expanded={open}
        initial={false}
        animate={reduce ? {} : { y: [0, -6, 0] }}
        transition={reduce ? {} : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-[60] grid h-14 w-14 place-items-center rounded-full bg-forest-600 text-white shadow-lg shadow-forest-900/30 ring-1 ring-white/20 transition-colors hover:bg-forest-700"
      >
        {/* Soft pulsing halo for a bit of depth. */}
        {!reduce && !open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-forest-500/40" aria-hidden="true" />
        )}
        <span className="relative">
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={t("widget.title")}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed z-[60] flex flex-col overflow-hidden bg-paper shadow-2xl ring-1 ring-line
              inset-x-0 bottom-0 h-[82svh] rounded-t-2xl
              sm:inset-x-auto sm:bottom-[max(5.5rem,env(safe-area-inset-bottom))] sm:right-6 sm:h-[32rem] sm:w-[23rem] sm:rounded-2xl"
          >
            <header className="flex items-center gap-3 bg-forest-600 px-4 py-3 text-white">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/15">
                <Sparkles className="h-5 w-5 text-mango-300" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{t("widget.title")}</p>
                <p className="truncate text-xs text-forest-100/85">{t("widget.subtitle")}</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label={t("widget.close")} className="rounded-lg p-1.5 hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
              {!messages.length && (
                <div className="py-4 text-center">
                  <p className="text-sm font-medium text-forest-900">{t("widget.subtitle")}</p>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {ideas.map((i) => (
                      <button key={i} onClick={() => send(i)} className="rounded-full bg-forest-50 px-3 py-1.5 text-xs text-forest-700 hover:bg-forest-100">
                        {i}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((m, i) => <ChatMessage key={i} msg={m} />)}
              {thinking && (
                <div className="flex items-center gap-2 text-sm text-muted" role="status">
                  <span className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-forest-500" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </span>
                  {t("widget.thinking")}
                </div>
              )}
              <div ref={end} />
            </div>

            {!loading && !canChat && (
              <div className="border-t border-line px-4 py-3 text-center">
                <Link href="/login?next=/assistant" className="btn-primary w-full justify-center" onClick={() => setOpen(false)}>
                  {t("widget.signin")}
                </Link>
              </div>
            )}

            <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex gap-2 border-t border-line p-3">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={600}
                placeholder={t("widget.placeholder")}
                aria-label={t("widget.placeholder")}
                className="field"
              />
              <button className="btn-primary shrink-0" disabled={thinking || !text.trim()} aria-label={t("widget.send")}>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
