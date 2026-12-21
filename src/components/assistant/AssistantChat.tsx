"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import ChatMessage, { type Msg } from "./ChatMessage";
import { api, errorMessage } from "@/lib/api";
import { useCurrentUser } from "@/hooks/useCurrentUser";

const IDEAS = [
  "I need 10 kg of good mango this month",
  "Suggest fragrant rice for a wedding",
  "How should I store lychee?",
  "What is the cheapest open batch?",
];

export default function AssistantChat() {
  const { user, role, loading } = useCurrentUser();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [thinking, setThinking] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, thinking]);

  async function send(question: string) {
    const q = question.trim();
    if (!q || thinking) return;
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

  if (loading) return <div className="card h-96 animate-pulse bg-forest-50" />;

  if (!user || role !== "user") {
    return (
      <div className="card p-8 text-center">
        <p className="text-muted">{!user ? "Log in as a buyer to chat with the assistant." : "The assistant is for buyer accounts."}</p>
        {!user && <Link href="/login?next=/assistant" className="btn-primary mt-5">Login</Link>}
      </div>
    );
  }

  return (
    <div className="card flex h-[34rem] flex-col overflow-hidden">
      <div className="flex-1 space-y-4 overflow-y-auto p-5" aria-live="polite">
        {!messages.length && (
          <div className="py-6 text-center">
            <p className="font-medium text-forest-900">Ask about any open harvest</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {IDEAS.map((i) => (
                <button key={i} onClick={() => send(i)} className="rounded-full bg-forest-50 px-4 py-2 text-sm text-forest-700 hover:bg-forest-100">{i}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => <ChatMessage key={i} msg={m} />)}
        {thinking && (
          <div className="flex items-center gap-2 text-sm text-muted" role="status">
            <span className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-forest-500" style={{ animationDelay: `${i * 0.15}s` }} />)}</span>
            The assistant is thinking
          </div>
        )}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex gap-3 border-t border-line p-4">
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={600} placeholder="Ask about mango, rice, honey..." aria-label="Your question" className="field" />
        <button className="btn-primary" disabled={thinking || !text.trim()} aria-label="Send"><Send className="h-4 w-4" /></button>
      </form>
    </div>
  );
}
