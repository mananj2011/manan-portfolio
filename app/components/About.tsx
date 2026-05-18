"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const pillars = [
  {
    title: "Systematic strategy design",
    body: "Intraday and swing strategies engineered for alpha generation, execution efficiency, and portfolio risk control.",
  },
  {
    title: "AI-driven research",
    body: "Factor models, price-action analytics, and alternative data — packaged into actionable insights for traders and investors.",
  },
  {
    title: "Production-grade infra",
    body: "Backtesting frameworks, automated trading workflows, and analytics systems built to scale.",
  },
];

export default function About() {
  return (
    <Section id="about">
      <SectionHeader
        eyebrow="About"
        title="Quantitative researcher building at the intersection of capital, code, and conviction."
        description="I operate across three surfaces: running systematic strategies as principal, building AI-native research products, and shipping the tooling that connects them."
      />

      <div className="grid md:grid-cols-3 gap-5">
        {pillars.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="glass glow-border rounded-2xl p-6 hover:bg-white/[0.04] transition"
          >
            <div className="font-mono text-xs text-white/40 mb-3">0{i + 1}</div>
            <h3 className="text-lg font-semibold text-white">{p.title}</h3>
            <p className="mt-2 text-sm text-white/65 leading-relaxed">{p.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
