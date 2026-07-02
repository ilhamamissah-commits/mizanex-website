"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const STAGES = [
  { label: "Packaging Design", detail: "Recyclability scored before a single unit ships." },
  { label: "Manufacturing", detail: "Material composition logged at the line." },
  { label: "Distribution", detail: "Chain-of-custody tracked in transit." },
  { label: "Consumer", detail: "Digital passport scanned at point of use." },
  { label: "Collection", detail: "Reverse logistics routes recovery in real time." },
  { label: "AI Sorting", detail: "Vision engine classifies material streams." },
  { label: "Recovery", detail: "Verified yield feeds the resource exchange." },
  { label: "Marketplace", detail: "Recovered material priced and traded." },
  { label: "Carbon Credits", detail: "MRV-verified offsets issued on the ledger." },
  { label: "Financial Assets", detail: "Waste closes the loop as a verified balance sheet entry." },
];

export default function FlowLoop() {
  const [active, setActive] = useState(0);
  const n = STAGES.length;

  return (
    <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_320px]">
      <div className="relative aspect-square w-full max-w-[640px] mx-auto">
        <div className="absolute inset-0 rounded-full bg-signal-green/5 blur-3xl" />
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          <circle cx="50" cy="50" r="42" fill="none" stroke="#1B232D" strokeWidth="0.5" />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="#4AF2A1"
            strokeWidth="0.5"
            strokeDasharray={`${(2 * Math.PI * 42 * (active + 1)) / n} ${2 * Math.PI * 42}`}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            className="transition-[stroke-dasharray] duration-500 ease-out"
          />
        </svg>

        {STAGES.map((s, i) => {
          const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
          const x = 50 + 42 * Math.cos(angle);
          const y = 50 + 42 * Math.sin(angle);
          const isActive = i === active;
          return (
            <button
              key={s.label}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: `${x}%`, top: `${y}%` }}
              aria-label={s.label}
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-3.5 w-3.5 bg-signal-green shadow-[0_0_14px_4px_rgba(74,242,161,0.6)]"
                    : "h-2 w-2 bg-mist-dim"
                }`}
              />
            </button>
          );
        })}

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border border-signal-green/40 bg-graphite/90 text-center">
            <span className="font-mono text-[9px] tracking-[0.25em] text-signal-green">LOOP.STAGE</span>
            <span className="font-mono text-2xl text-paper tabular">
              {String(active + 1).padStart(2, "0")}
              <span className="text-mist-dim">/{n}</span>
            </span>
          </div>
        </div>
      </div>

      <motion.div
        key={active}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="rounded-lg border border-rail bg-graphite/60 p-6"
      >
        <p className="font-mono text-xs tracking-[0.2em] text-signal-green">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
        <h4 className="mt-2 font-display text-xl font-semibold text-paper">
          {STAGES[active].label}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-mist">{STAGES[active].detail}</p>
      </motion.div>
    </div>
  );
}
