"use client";

import { motion } from "framer-motion";
import SectionShell from "./SectionShell";

const CAPABILITIES = [
  { label: "AI Packaging Analysis", detail: "Vision models score material and structure at submission." },
  { label: "Packaging Digital Passport", detail: "Every unit carries a verifiable lifecycle record." },
  { label: "QR & NFC Serialization", detail: "Physical packaging linked to its digital twin at scan." },
  { label: "EPR Compliance Automation", detail: "Extended producer responsibility filings generated automatically." },
  { label: "Full Lifecycle Tracking", detail: "Design to disposal, tracked in one continuous record." },
  { label: "Carbon Footprint per Package", detail: "Emissions calculated at the SKU level, not the fleet level." },
  { label: "Recyclability Scoring Engine", detail: "A single verifiable score, standardized across markets." },
  { label: "Material Composition Intelligence", detail: "Layered materials decomposed into recoverable streams." },
  { label: "Reverse Logistics Optimization", detail: "Collection routes generated from real recovery data." },
  { label: "Packaging Analytics Dashboard", detail: "Portfolio-wide visibility for sustainability and finance teams." },
  { label: "AI Redesign Recommendations", detail: "The system proposes lower-impact packaging before production." },
];

export default function PackagingSection() {
  return (
    <SectionShell index={5} total={5} id="packaging" eyebrow="PACKAGING INTELLIGENCE">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs tracking-[0.3em] text-signal-amber"
      >
        SIGNAL: KEY INNOVATION
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight text-paper sm:text-5xl"
      >
        Mizanex doesn&rsquo;t start at waste. It starts at design.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-6 max-w-2xl text-base leading-relaxed text-mist"
      >
        The Packaging Intelligence Platform is Mizanex&rsquo;s strongest
        competitive advantage: an AI layer that scores, tags, and tracks
        packaging before it ever becomes waste.
      </motion.p>

      <div className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-2">
        {CAPABILITIES.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
            className="group rounded-lg border border-rail bg-graphite/40 p-5 transition-colors hover:border-signal-amber/40"
          >
            <p className="font-display text-base font-semibold text-paper">
              {c.label}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-mist">{c.detail}</p>
          </motion.div>
        ))}
      </div>

      <motion.blockquote
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-16 border-l-2 border-signal-amber pl-6 font-display text-2xl font-medium text-paper sm:text-3xl"
      >
        &ldquo;We help companies redesign packaging before it becomes
        waste.&rdquo;
      </motion.blockquote>
    </SectionShell>
  );
}
