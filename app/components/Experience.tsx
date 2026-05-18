"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const experiences = [
  {
    company: "Sharpe Holdings Pvt Ltd",
    role: "Director",
    location: "New Delhi",
    period: "Apr 2026 — Present",
    tag: "Quant Trading",
    points: [
      "Built and managed a systematic trading firm focused on algorithmic strategies across equities and commodities.",
      "Designed and deployed quantitative strategies spanning intraday and swing horizons.",
      "Developed research and backtesting frameworks evaluating alpha generation, execution efficiency, and portfolio risk.",
      "Managed proprietary capital with strong emphasis on drawdown control, consistency, and scalability.",
      "Automated trading workflows and integrated analytics systems to improve decision-making and execution.",
    ],
  },
  {
    company: "AxelMarkets",
    role: "Founder",
    location: "New Delhi",
    period: "May 2026 — Present",
    tag: "AI Research Platform",
    points: [
      "Building an AI-driven research platform for Indian equity markets using quantitative models and automation.",
      "Developing stock analysis engines leveraging factor models, price-action analytics, and alternative datasets.",
      "Applying AI/ML to generate actionable market insights, signals, and research narratives.",
      "Designing tools that simplify complex market data into decision-ready intelligence.",
      "Implementing backtesting infrastructure to validate strategies across varying market conditions.",
    ],
  },
  {
    company: "goecho.io",
    role: "Founder",
    location: "New Delhi",
    period: "Apr 2026 — Present",
    tag: "Product",
    points: [
      "Building technology-driven products and digital solutions with a focus on automation and scalable systems.",
      "Leading product strategy, operations, and business development initiatives.",
    ],
  },
  {
    company: "The Placement Cell, SGTB Khalsa College",
    role: "Executive Member",
    location: "Delhi",
    period: "Jan 2022 — Jul 2022",
    tag: "Campus",
    points: [
      "Coordinated student engagement and placement initiatives.",
      "Assisted in outreach and relationship management with recruiters and partner organizations.",
    ],
  },
  {
    company: "Xartup",
    role: "Fellow",
    location: "Remote",
    period: "Aug 2021 — Oct 2021",
    tag: "Fellowship",
    points: [
      "Participated in startup-focused learning initiatives centered on entrepreneurship and venture building.",
    ],
  },
  {
    company: "Harvard Project for Asian and International Relations",
    role: "Delegate",
    location: "Remote",
    period: "Aug 2021",
    tag: "HPAIR",
    points: [
      "Represented academic and leadership interests in international policy and business discussions.",
    ],
  },
];

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="Selected work"
        title="From research desk to production capital."
        description="A timeline of operating roles spanning systematic trading, AI research platforms, and venture building."
      />

      <ol className="panel hairline-y">
        {experiences.map((e, i) => (
          <motion.li
            key={e.company}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.25) }}
            className="grid md:grid-cols-12 gap-5 md:gap-10 px-6 md:px-10 py-8 md:py-10 hover:bg-white/[0.015] transition"
          >
            {/* meta */}
            <div className="md:col-span-3 flex flex-col gap-1.5">
              <span className="tnum text-[12px] font-mono text-white/45 tracking-wide">
                {e.period}
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-white/35">
                {e.location}
              </span>
              <span className="mt-3 inline-flex w-fit text-[10.5px] font-mono uppercase tracking-[0.18em] text-accent border border-white/10 px-2 py-1 rounded-full">
                {e.tag}
              </span>
            </div>

            {/* content */}
            <div className="md:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-[20px] md:text-[22px] font-medium text-white tracking-tight">
                  {e.company}
                </h3>
                <span className="text-[13px] text-white/55">{e.role}</span>
              </div>
              <ul className="mt-4 space-y-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[14.5px] text-white/65 leading-relaxed">
                    <span className="mt-2 h-px w-3 bg-white/25 flex-shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
