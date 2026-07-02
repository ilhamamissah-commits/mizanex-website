"use client";

import { motion } from "framer-motion";
import SectionShell from "./SectionShell";

const FRACTURES = [
  {
    stat: "$120B+",
    label: "lost annually",
    body: "Governments and municipalities lose billions each year to landfill overflow, uncaptured recyclables, and unenforced extended producer responsibility schemes.",
  },
  {
    stat: "~9%",
    label: "of plastic ever recycled",
    body: "The overwhelming majority of packaging waste is never recovered. Recycling systems operate as disconnected local silos with no shared data layer.",
  },
  {
    stat: "0",
    label: "unified ledger",
    body: "Corporations report ESG claims they cannot independently verify. There is no common source of truth linking a material to its origin, its handling, or its outcome.",
  },
];

export default function ProblemSection() {
  return (
    <SectionShell index={2} total={5} id="problem" eyebrow="THE GLOBAL PROBLEM">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs tracking-[0.3em] text-signal-amber"
      >
        SIGNAL: SYSTEM FAILURE
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight text-paper sm:text-5xl"
      >
        The circular economy has no operating system.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-6 max-w-2xl text-base leading-relaxed text-mist"
      >
        Packaging waste, industrial overflow, and expanding landfill capacity
        are rising faster than any single recycler, municipality, or
        compliance team can track. Carbon emissions climb while the systems
        meant to measure them stay fragmented, manual, and unverifiable.
      </motion.p>

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        {FRACTURES.map((f, i) => (
          <motion.div
            key={f.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="rounded-lg border border-rail bg-graphite/50 p-6"
          >
            <p className="font-mono text-3xl text-signal-amber tabular">{f.stat}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-mist-dim">
              {f.label}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-mist">{f.body}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-16 border-t border-rail/60 pt-8"
      >
        <p className="max-w-2xl font-display text-2xl font-medium text-paper sm:text-3xl">
          Recycling systems operate in silos. Corporations cannot verify
          their own sustainability claims.
        </p>
      </motion.div>
    </SectionShell>
  );
}
