"use client";

import { motion } from "framer-motion";

const LAT_RINGS = [0.98, 0.82, 0.55, 0.2];
const NODES = [
  { angle: 12, label: "COLLECTION.NODE-04" },
  { angle: 96, label: "MANUFACTURING.NODE-11" },
  { angle: 168, label: "LOGISTICS.NODE-02" },
  { angle: 241, label: "RECOVERY.NODE-19" },
  { angle: 312, label: "MARKET.NODE-07" },
];

export default function LedgerCore() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      {/* ambient glow */}
      <div className="absolute inset-0 rounded-full bg-signal-blue/10 blur-3xl" />

      {/* outer telemetry ring */}
      <motion.div
        className="absolute inset-0 rounded-full border border-rail"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
          <circle
            cx="50"
            cy="50"
            r="49"
            fill="none"
            stroke="#1B232D"
            strokeWidth="0.3"
            strokeDasharray="0.6 3"
          />
        </svg>
      </motion.div>

      {/* orbiting node ring */}
      <div className="absolute inset-[6%] animate-spin-slower">
        {NODES.map((n) => {
          const rad = (n.angle * Math.PI) / 180;
          const x = 50 + 47 * Math.cos(rad);
          const y = 50 + 47 * Math.sin(rad);
          return (
            <div
              key={n.label}
              className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal-green shadow-[0_0_8px_2px_rgba(74,242,161,0.7)]"
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          );
        })}
      </div>

      {/* wireframe sphere: latitude ellipses + longitude arcs */}
      <div className="absolute inset-[12%] rounded-full">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <radialGradient id="sphereFade" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#2FD1FF" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#2FD1FF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="48" fill="url(#sphereFade)" />
          <circle cx="50" cy="50" r="48" fill="none" stroke="#2FD1FF" strokeOpacity="0.35" strokeWidth="0.4" />
          {/* longitude arcs (rotate as a group) */}
          <g className="origin-center animate-spin-slow" stroke="#2FD1FF" strokeOpacity="0.22" strokeWidth="0.35" fill="none">
            <ellipse cx="50" cy="50" rx="14" ry="48" />
            <ellipse cx="50" cy="50" rx="30" ry="48" />
            <ellipse cx="50" cy="50" rx="48" ry="48" />
          </g>
          {/* latitude rings */}
          {LAT_RINGS.map((r) => (
            <ellipse
              key={r}
              cx="50"
              cy="50"
              rx="48"
              ry={48 * r * 0.42}
              fill="none"
              stroke="#4AF2A1"
              strokeOpacity="0.28"
              strokeWidth="0.35"
              transform={`translate(0 ${50 - 48 * r * 0.42}) scale(1)`}
              style={{ transformOrigin: "50px 50px" }}
            />
          ))}
        </svg>
      </div>

      {/* core node */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="flex h-24 w-24 flex-col items-center justify-center rounded-full border border-signal-blue/50 bg-graphite/80 backdrop-blur-sm"
          animate={{ boxShadow: ["0 0 20px 0px rgba(47,209,255,0.15)", "0 0 34px 4px rgba(47,209,255,0.35)", "0 0 20px 0px rgba(47,209,255,0.15)"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-mono text-[9px] tracking-[0.3em] text-signal-blue">CORE</span>
          <span className="font-display text-sm font-semibold text-paper">MZX</span>
        </motion.div>
      </div>

      {/* scan line */}
      <div className="pointer-events-none absolute inset-[12%] overflow-hidden rounded-full">
        <div className="absolute left-0 right-0 h-px bg-signal-blue/60 animate-scan-y" />
      </div>
    </div>
  );
}
