"use client";

import { motion } from "framer-motion";
import SectionShell from "./SectionShell";
import FlowLoop from "./FlowLoop";

const SYSTEMS = [
  "Packaging Intelligence Platform",
  "Resource Intelligence Exchange",
  "Carbon Intelligence System",
  "AI Vision Engine",
  "Digital Product Passports",
  "ESG Verification System",
  "MRV — Measurement, Reporting, Verification",
  "Digital Twins of Materials",
  "Real-Time Pricing Engine",
  "Axiom Ledger — Traceability Layer",
  "Carbon Credits Infrastructure",
  "Compliance Automation System",
];

export default function SolutionSection() {
  return (
    <SectionShell index={3} total={5} id="solution" eyebrow="THE SOLUTION">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs tracking-[0.3em] text-signal-green"
      >
        SIGNAL: UNIFIED INFRASTRUCTURE
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight text-paper sm:text-5xl"
      >
        Mizanex is the operating system the circular economy is missing.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-6 max-w-2xl text-base leading-relaxed text-mist"
      >
        Twelve systems, one ledger. Mizanex unifies packaging intelligence,
        carbon markets, and ESG verification into a single infrastructure
        layer that follows a material from design to financial asset.
      </motion.p>

      <div className="mt-12 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {SYSTEMS.map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
            className="flex items-center gap-3 rounded-md border border-rail/70 bg-graphite/40 px-4 py-3"
          >
            <span className="h-1 w-1 shrink-0 rounded-full bg-signal-green" />
            <span className="text-sm text-paper/90">{s}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-20">
        <p className="mb-2 font-mono text-xs tracking-[0.3em] text-signal-blue">
          THE LIVING LOOP
        </p>
        <h3 className="mb-10 font-display text-2xl font-semibold text-paper">
          One material, one continuous flow — hover a node to trace it.
        </h3>
        <FlowLoop />
      </div>
    </SectionShell>
  );
}
