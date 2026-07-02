"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SectionShell from "./SectionShell";

const LAYERS = [
  {
    name: "Ecosystem Layer",
    color: "text-signal-amber",
    border: "border-signal-amber/40",
    items: ["Marketplace", "Government APIs", "Enterprise APIs"],
  },
  {
    name: "Trust Layer",
    color: "text-signal-blue",
    border: "border-signal-blue/40",
    items: ["MRV System", "Zero-Knowledge Proof Ledger"],
  },
  {
    name: "Core Systems",
    color: "text-signal-green",
    border: "border-signal-green/40",
    items: ["Mizanex Index™", "LIDE™", "AshCycle™", "Carbon Intelligence Engine"],
  },
  {
    name: "Intelligence Layer",
    color: "text-signal-blue",
    border: "border-signal-blue/40",
    items: [
      "AI Vision",
      "Packaging Intelligence Platform",
      "Digital Product Passport System",
      "Mizanex AI Engine",
    ],
  },
  {
    name: "Data Layer",
    color: "text-mist",
    border: "border-rail",
    items: ["Data Ingestion", "IoT Devices", "Sensors"],
  },
];

export default function ArchitectureSection() {
  const [open, setOpen] = useState(0);

  return (
    <SectionShell index={4} total={5} id="architecture" eyebrow="TECHNOLOGY ARCHITECTURE">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs tracking-[0.3em] text-signal-blue"
      >
        SIGNAL: SYSTEM STACK
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight text-paper sm:text-5xl"
      >
        Mizanex is infrastructure, not software.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-6 max-w-2xl text-base leading-relaxed text-mist"
      >
        Five layers, stacked from raw sensor data to government and
        enterprise integration. Every material event moves upward through
        the stack, gaining verification as it goes.
      </motion.p>

      <div className="mt-14 space-y-3">
        {LAYERS.map((layer, i) => {
          const isOpen = open === i;
          return (
            <motion.button
              key={layer.name}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`w-full rounded-lg border ${layer.border} bg-graphite/40 px-6 py-5 text-left transition-colors hover:bg-graphite/70`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-mist-dim tabular">
                    L{LAYERS.length - i}
                  </span>
                  <span className={`font-display text-lg font-semibold ${layer.color}`}>
                    {layer.name}
                  </span>
                </div>
                <span className="font-mono text-xs text-mist-dim">
                  {isOpen ? "−" : "+"}
                </span>
              </div>

              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 flex flex-wrap gap-2 overflow-hidden"
                >
                  {layer.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-full border border-rail bg-void/60 px-3 py-1 font-mono text-[11px] text-paper/80"
                    >
                      {it}
                    </span>
                  ))}
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </SectionShell>
  );
}
