"use client";

import { motion } from "framer-motion";
import LedgerCore from "./LedgerCore";

const READOUTS = [
  { label: "MATERIAL STREAMS TRACKED", value: "1.2M", unit: "tons/yr" },
  { label: "VERIFIED CARBON RECORDS", value: "48K", unit: "MRV entries" },
  { label: "NETWORK NODES ONLINE", value: "312", unit: "facilities" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-void pt-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay bg-grid opacity-[0.4] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />

      <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:px-16">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center gap-2 font-mono text-xs tracking-[0.3em] text-signal-blue"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-signal-green animate-pulse-glow" />
            NURIZAN FLAGSHIP INFRASTRUCTURE
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-paper sm:text-6xl lg:text-7xl"
          >
            MIZANEX
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-xl font-display text-xl font-medium text-mist sm:text-2xl"
          >
            The Intelligence Layer Powering the Circular Economy
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-mist-dim sm:text-base"
          >
            An AI-powered circular packaging and resource intelligence
            platform for governments, FMCGs, and recovery networks.
          </motion.p>

          <motion.blockquote
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 border-l-2 border-signal-green pl-4 font-display text-lg italic text-paper sm:text-xl"
          >
            &ldquo;We transform waste into verified financial assets.&rdquo;
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#solution"
              className="rounded-md bg-signal-blue px-6 py-3 font-mono text-xs font-medium tracking-[0.15em] text-void transition-transform hover:scale-[1.02]"
            >
              ENTER THE SYSTEM
            </a>
            <a
              href="#architecture"
              className="rounded-md border border-rail px-6 py-3 font-mono text-xs tracking-[0.15em] text-mist transition-colors hover:border-signal-blue/50 hover:text-paper"
            >
              VIEW ARCHITECTURE
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-rail/60 pt-6"
          >
            {READOUTS.map((r) => (
              <div key={r.label}>
                <dt className="font-mono text-[9px] uppercase tracking-[0.15em] text-mist-dim">
                  {r.label}
                </dt>
                <dd className="mt-1 font-mono text-2xl text-signal-green tabular">
                  {r.value}
                  <span className="ml-1 text-xs text-mist-dim">{r.unit}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <LedgerCore />
        </motion.div>
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between border-t border-rail/60 pt-4 font-mono text-[10px] tracking-[0.2em] text-mist-dim">
          <span>SYS.STATUS — OPERATIONAL</span>
          <span className="hidden sm:inline">SCROLL TO EXPLORE THE INFRASTRUCTURE</span>
        </div>
      </div>
    </section>
  );
}
