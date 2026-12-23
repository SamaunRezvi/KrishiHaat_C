"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { api } from "@/lib/api";
import { useLang } from "@/i18n/useLang";

type Notice = { _id: string; type: string; title: string; message: string; link: string; read: boolean; createdAt: string };
type Feed = { items: Notice[]; unread: number };

const POLL_MS = 45_000;

function ago(iso: string) {
  const s = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

// The server only ever returns the logged-in account's own notices, so this list cannot show anyone else's.
export default function NotificationBell() {
  const router = useRouter();
  const { t } = useLang();
  const [feed, setFeed] = useState<Feed>({ items: [], unread: 0 });
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    try {
      setFeed(await api<Feed>("/notifications", { auth: true }));
    } catch {
      // Logged out or offline: keep the bell quiet instead of showing an error every poll.
    }
  }, []);

  useEffect(() => {
    const first = setTimeout(load, 0);
    const id = setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, POLL_MS);
    const onFocus = () => load();
    window.addEventListener("focus", onFocus);
    return () => {
      clearTimeout(first);
      clearInterval(id);
      window.removeEventListener("focus", onFocus);
    };
  }, [load]);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  async function openNotice(n: Notice) {
    setOpen(false);
    if (!n.read) {
      setFeed((f) => ({ items: f.items.map((x) => (x._id === n._id ? { ...x, read: true } : x)), unread: Math.max(0, f.unread - 1) }));
      api(`/notifications/${n._id}/read`, { method: "PATCH", auth: true }).catch(() => load());
    }
    if (n.link) router.push(n.link);
  }

  async function readAll() {
    setFeed((f) => ({ items: f.items.map((x) => ({ ...x, read: true })), unread: 0 }));
    await api("/notifications/read-all", { method: "PATCH", auth: true }).catch(() => load());
  }

  const count = feed.unread > 9 ? "9+" : String(feed.unread);

  return (
    <div className="relative" ref={box}>
      <button
        onClick={() => {
          setOpen((v) => !v);
          if (!open) load();
        }}
        className="relative grid h-10 w-10 place-items-center rounded-full text-forest-700 hover:bg-forest-500/10"
        aria-label={feed.unread ? `${t("notif.title")}, ${feed.unread} unread` : t("notif.title")}
        aria-expanded={open}
      >
        <Bell className="h-5 w-5" />
        {feed.unread > 0 && (
          <span className="absolute right-1 top-1 grid h-[1.1rem] min-w-[1.1rem] place-items-center rounded-full bg-clay-500 px-1 font-sans text-[0.65rem] font-bold leading-none text-white">
            {count}
          </span>
        )}
      </button>

      {open && (
        <div className="card fixed inset-x-3 top-16 z-50 max-h-[70vh] overflow-hidden p-0 shadow-xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-96">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="font-semibold text-forest-900">{t("notif.title")}</p>
            {feed.unread > 0 && (
              <button onClick={readAll} className="text-xs font-semibold text-forest-700 hover:underline">{t("notif.markAll")}</button>
            )}
          </div>
          {feed.items.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-muted">{t("notif.empty")}</p>
          ) : (
            <ul className="max-h-[calc(70vh-3.25rem)] divide-y divide-line overflow-y-auto">
              {feed.items.map((n) => (
                <li key={n._id}>
                  <button onClick={() => openNotice(n)} className={`flex w-full gap-3 px-4 py-3 text-left hover:bg-forest-500/10 ${n.read ? "" : "bg-mango-500/10"}`}>
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? "bg-transparent" : "bg-mango-500"}`} aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-forest-900">{n.title}</span>
                      <span className="mt-0.5 block text-sm text-muted">{n.message}</span>
                      <span className="mt-1 block text-xs text-muted">{ago(n.createdAt)}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
