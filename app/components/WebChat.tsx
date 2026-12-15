"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent as sharedTrack } from "@/lib/aed/analytics-client";
import { safeHref } from "@/lib/aed/markdown";
import { LocaleLink, useLocale, useLocalizedHref } from "@/app/components/LocaleLink";
import type { Dictionary } from "@/lib/i18n/dictionaries/th";

import { LINE_OA } from "@/lib/aed/line";
const STORAGE_KEY = "jiaaed_web_chat_v1";
// Each non-Thai locale keeps its own history so a Thai greeting/transcript never shows up on /en or /zh
// (Thai key unchanged; English is jiaaed_web_chat_v1_en, Chinese jiaaed_web_chat_v1_zh).
const storageKey = (lang: string) => (lang === "th" ? STORAGE_KEY : `${STORAGE_KEY}_${lang}`);
// Broadcast when the panel opens/closes so FloatingLineButton can step aside —
// both sit in the bottom-right corner and the panel would otherwise be covered.
export const WEB_CHAT_TOGGLE_EVENT = "jiaaed:web-chat-toggle";
const SESSION_KEY = "jiaaed_web_chat_session";

type Msg = { role: "user" | "assistant"; content: string };

function loadHistory(key: string): Msg[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Msg[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-30);
  } catch {
    return [];
  }
}

// Random id the server uses to group this browser's turns into one
// conversation in aed_conversations (channel "web"). Regenerated on reset so
// "เริ่มใหม่" starts a new transcript.
function newSessionId(): string {
  const id = crypto.randomUUID();
  try {
    localStorage.setItem(SESSION_KEY, id);
  } catch {
    /* private mode — the id just won't survive a reload */
  }
  return id;
}

function loadSessionId(): string {
  try {
    const stored = localStorage.getItem(SESSION_KEY);
    if (stored) return stored;
  } catch {
    /* ignore */
  }
  return newSessionId();
}

function saveHistory(key: string, history: Msg[]) {
  try {
    localStorage.setItem(key, JSON.stringify(history.slice(-30)));
  } catch {
    /* quota / private mode — ignore */
  }
}

function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === "function") gtag("event", name, params ?? {});
  const sharedProps: Record<string, string | number | boolean | null> = {};
  for (const [k, v] of Object.entries(params ?? {})) {
    if (v === null) sharedProps[k] = null;
    else if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") sharedProps[k] = v;
  }
  void sharedTrack(name, sharedProps);
}

function renderMessage(text: string, localize: (href: string) => string): React.ReactNode {
  // Render simple markdown-style links [text](#section) → <a>; otherwise plain.
  // Replies come from the model, so only safe hrefs become links — anything
  // else (javascript:, data:, //host) is shown as its label text.
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, rawHref] = match;
    const safe = safeHref(rawHref);
    // Internal paths from the model stay inside the visitor's language.
    const href = safe && localize(safe);
    if (!href) {
      parts.push(label);
      last = match.index + match[0].length;
      continue;
    }
    const isLine = href.includes("line.me");
    parts.push(
      <a
        key={`l-${i++}`}
        href={href}
        target={/^https?:/i.test(href) ? "_blank" : undefined}
        rel={/^https?:/i.test(href) ? "noopener noreferrer" : undefined}
        data-line-cta={isLine ? "web_chat_link" : undefined}
        className="text-yellow-400 underline hover:text-yellow-300"
      >
        {label}
      </a>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length === 0 ? text : parts;
}

export function WebChat({ t }: { t: Dictionary["chat"] }) {
  const lang = useLocale();
  const localize = useLocalizedHref();
  const GREETING = t.greeting;
  const historyKey = storageKey(lang);
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const sessionIdRef = useRef<string | null>(null);

  // Hydrate from localStorage after mount
  useEffect(() => {
    const stored = loadHistory(historyKey);
    if (stored.length > 0) {
      setHistory(stored);
    } else {
      setHistory([{ role: "assistant", content: GREETING }]);
    }
  }, [historyKey, GREETING]);

  useEffect(() => {
    if (history.length > 0) saveHistory(historyKey, history);
  }, [history, historyKey]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent<boolean>(WEB_CHAT_TOGGLE_EVENT, { detail: open }));
  }, [open]);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, open, loading]);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next) {
      trackEvent("web_chat_open");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }

  async function send() {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Msg = { role: "user", content: text };
    const next = [...history, userMsg];
    setHistory(next);
    setInput("");
    setError(null);
    setLoading(true);
    // Never send the message text to analytics — visitors type names and phone
    // numbers into the chat. The transcript is stored server-side instead.
    trackEvent("web_chat_message_sent", {
      turn: next.filter((m) => m.role === "user").length,
      length: text.length,
    });

    try {
      const res = await fetch("/api/aed/web-chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: next.filter((m) => !(m.role === "assistant" && m.content === GREETING)),
          sessionId: (sessionIdRef.current ??= loadSessionId()),
          lang,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reply?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.reply) {
        setError(
          json.error === "rate_limited" || json.error === "busy" ? t.errBusy : t.errGeneric,
        );
        setLoading(false);
        return;
      }
      setHistory((prev) => [...prev, { role: "assistant", content: json.reply! }]);
    } catch {
      setError(t.errNetwork);
    } finally {
      setLoading(false);
    }
  }

  function onKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send();
    }
  }

  function reset() {
    setHistory([{ role: "assistant", content: GREETING }]);
    setError(null);
    try {
      localStorage.removeItem(historyKey);
    } catch {
      /* ignore */
    }
    sessionIdRef.current = newSessionId();
    trackEvent("web_chat_reset");
  }

  return (
    <>
      {/* Floating bubble */}
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? t.closeAria : t.openAria}
        className={`web-chat-launcher fixed bottom-20 md:bottom-5 right-5 z-50 shadow-2xl transition-all ${
          open
            ? "web-chat-launcher-open"
            : "web-chat-launcher-closed"
        }`}
      >
        {open ? (
          <span aria-hidden="true">✕</span>
        ) : (
          <>
            <span className="web-chat-pulse" aria-hidden="true" />
            <span>{t.launcher}</span>
          </>
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-36 md:bottom-20 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-md h-[70vh] max-h-[600px] rounded-2xl bg-gray-950 border border-gray-700 shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-yellow-900/40 to-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">❤️</span>
              <div>
                <div className="font-bold text-white text-sm">{t.title}</div>
                <div className="text-xs text-gray-400">{t.subtitle}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={reset}
              className="text-xs text-gray-500 hover:text-yellow-400"
              title={t.resetTitle}
            >
              {t.resetLabel}
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {history.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm whitespace-pre-wrap leading-relaxed ${
                    m.role === "user"
                      ? "bg-yellow-400 text-yellow-900"
                      : "bg-gray-800 text-gray-100 border border-gray-700"
                  }`}
                >
                  {renderMessage(m.content, localize)}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-800 border border-gray-700 rounded-2xl px-4 py-3 text-sm text-gray-500">
                  <span className="inline-block animate-pulse">{t.typing}</span>
                </div>
              </div>
            )}
            {error && (
              <div className="text-xs text-red-400 text-center py-2">{error}</div>
            )}
          </div>

          {/* Quick actions */}
          <div className="px-4 py-2 border-t border-gray-800 flex gap-2 overflow-x-auto">
            <LocaleLink
              href="/quote"
              onClick={() => {
                setOpen(false);
                trackEvent("web_chat_contact_click");
              }}
              className="text-xs bg-gray-800 hover:bg-gray-700 text-yellow-400 px-3 py-1.5 rounded-full whitespace-nowrap border border-yellow-400/30"
            >
              {t.quote}
            </LocaleLink>
            <a
              href={LINE_OA}
              target="_blank"
              rel="noopener noreferrer"
              data-line-cta="web_chat_quick"
              className="text-xs bg-[#06C755] hover:bg-[#05a847] text-white px-3 py-1.5 rounded-full whitespace-nowrap"
            >
              {t.line}
            </a>
          </div>

          {/* Input */}
          <div className="border-t border-gray-800 p-3 bg-gray-900">
            <div className="flex gap-2 items-end">
              <textarea
                ref={inputRef}
                aria-label={t.inputAria}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                placeholder={t.placeholder}
                rows={1}
                disabled={loading}
                className="flex-1 resize-none bg-gray-950 border border-gray-700 rounded-xl px-3 py-2 text-white text-sm placeholder:text-gray-600 focus:border-yellow-400 focus:outline-none max-h-32"
              />
              <button
                type="button"
                onClick={() => void send()}
                disabled={loading || !input.trim()}
                className="bg-yellow-400 text-yellow-900 font-bold rounded-xl px-4 py-2 text-sm hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t.send}
              </button>
            </div>
            <p className="text-[10px] text-gray-600 mt-1">{t.disclaimer}</p>
          </div>
        </div>
      )}
    </>
  );
}
