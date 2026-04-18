"use client";

import { useEffect, useRef, useState } from "react";

type Segment =
  | { type: "cmd"; text: string }
  | { type: "info"; text: string }
  | { type: "ok"; text: string }
  | { type: "metric"; text: string }
  | { type: "blank" };

const SCRIPT: Segment[] = [
  { type: "cmd",    text: "$ agent run --model claude-opus-4 --task 'Resumir reunión'" },
  { type: "info",   text: "▸ Iniciando AgentWorkroom v2.1.0" },
  { type: "info",   text: "▸ Modelo: claude-opus-4  [local routing]" },
  { type: "info",   text: "▸ Herramientas: fs, browser, memory, calendar" },
  { type: "ok",     text: "✓ Reunión procesada — 3 decisiones, 7 tareas extraídas" },
  { type: "blank" },
  { type: "cmd",    text: "$ agent switch --model llama3.3:70b" },
  { type: "info",   text: "▸ Switching model... done in 0.3s" },
  { type: "info",   text: "▸ Contexto preservado. Sin reinicio." },
  { type: "blank" },
  { type: "cmd",    text: "$ agent status" },
  { type: "metric", text: "  Uptime:    18d 7h 23m" },
  { type: "metric", text: "  Tasks:     1,247 completadas" },
  { type: "metric", text: "  Modelos:   4 activos (claude, llama, gemma, mistral)" },
  { type: "metric", text: "  Memoria:   local-only. Cero cloud." },
];

// ms between characters when typing
const CHAR_DELAY = 28;
// ms pause after finishing a line before starting the next
const LINE_PAUSE: Record<Segment["type"], number> = {
  cmd:    320,
  info:   80,
  ok:     120,
  metric: 60,
  blank:  200,
};
// ms before looping
const LOOP_PAUSE = 3200;

function segmentColor(type: Segment["type"]) {
  switch (type) {
    case "cmd":    return "text-[#F5F5F7] font-semibold";
    case "ok":     return "text-[#00D9A3]";
    case "metric": return "text-[#FF8A3D]";
    default:       return "text-[#A1A1AA]";
  }
}

export function TerminalMock() {
  // Each entry: { seg, typed: string } — we show typed chars so far
  const [lines, setLines] = useState<{ seg: Segment; typed: string }[]>([]);
  const [cursorOn, setCursorOn] = useState(true);
  const rafRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Blink cursor independently
  useEffect(() => {
    const id = setInterval(() => setCursorOn((v) => !v), 530);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const sleep = (ms: number) =>
      new Promise<void>((res) => {
        rafRef.current = setTimeout(res, ms);
      });

    async function run() {
      while (!cancelled) {
        setLines([]);
        for (const seg of SCRIPT) {
          if (cancelled) return;

          if (seg.type === "blank") {
            setLines((prev) => [...prev, { seg, typed: "" }]);
            await sleep(LINE_PAUSE.blank);
            continue;
          }

          const full = seg.text;
          // Push an empty typed entry for this line first
          setLines((prev) => [...prev, { seg, typed: "" }]);

          // Type character by character
          for (let i = 1; i <= full.length; i++) {
            if (cancelled) return;
            await sleep(CHAR_DELAY);
            setLines((prev) => {
              const next = [...prev];
              next[next.length - 1] = { seg, typed: full.slice(0, i) };
              return next;
            });
          }

          await sleep(LINE_PAUSE[seg.type]);
        }
        await sleep(LOOP_PAUSE);
      }
    }

    run();
    return () => {
      cancelled = true;
      if (rafRef.current) clearTimeout(rafRef.current);
    };
  }, []);

  return (
    <div className="relative rounded-xl border border-[#1F1F23] bg-[#0D0D0F] overflow-hidden shadow-2xl">
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1F1F23] bg-[#111113]">
        <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
        <div className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-xs font-mono text-[#A1A1AA]">
          AgentWorkroom — zsh
        </span>
      </div>

      {/* Terminal body */}
      <div className="p-5 font-mono text-sm leading-7 min-h-[320px] md:min-h-[380px]">
        {lines.map(({ seg, typed }, i) => {
          const isLast = i === lines.length - 1;
          if (seg.type === "blank") return <div key={i}>&nbsp;</div>;

          return (
            <div key={i} className={segmentColor(seg.type)}>
              {typed}
              {/* Cursor only on the last line while it's being typed */}
              {isLast && typed.length < seg.text.length && (
                <span
                  className="inline-block w-[0.5ch] h-[1em] bg-[#00D9A3] align-text-bottom ml-px"
                  style={{ opacity: cursorOn ? 1 : 0 }}
                />
              )}
            </div>
          );
        })}

        {/* Idle cursor after script finishes */}
        {lines.length === SCRIPT.length && (
          <span
            className="inline-block w-[0.5ch] h-[1em] bg-[#00D9A3] align-text-bottom"
            style={{ opacity: cursorOn ? 1 : 0 }}
          />
        )}
      </div>
    </div>
  );
}
