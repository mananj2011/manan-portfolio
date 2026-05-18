"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

// Bento layout — asymmetric grid, not 3 equal cards
const tiles = [
  {
    span: "md:col-span-7 md:row-span-2",
    heading: "Trading & markets",
    items: [
      "Algorithmic Trading",
      "Derivatives Trading",
      "Capital Markets",
      "Technical Analysis",
      "Systematic Investing",
    ],
    note: "Building strategies across intraday and swing horizons.",
  },
  {
    span: "md:col-span-5",
    heading: "Quant & research",
    items: [
      "Quantitative Research",
      "Financial Modeling",
      "Backtesting",
      "Risk Management",
    ],
  },
  {
    span: "md:col-span-5",
    heading: "Engineering & AI",
    items: ["Python", "AI/ML for Finance", "Data Analysis", "Automation"],
  },
];

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Stack"
        title="A toolkit tuned for systematic edge."
        description="Tools and disciplines I use to turn raw market data into deployable strategies."
      />

      <div className="grid md:grid-cols-12 gap-4 md:gap-5">
        {tiles.map((t, i) => (
          <motion.div
            key={t.heading}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className={`panel spotlight p-7 md:p-8 ${t.span} flex flex-col justify-between gap-6`}
          >
            <div>
              <h3 className="text-[18px] md:text-[20px] font-medium text-white tracking-tight">
                {t.heading}
              </h3>
              {t.note && (
                <p className="mt-2 text-[13.5px] text-white/50 leading-relaxed max-w-md">
                  {t.note}
                </p>
              )}
            </div>
            <ul className="flex flex-wrap gap-2">
              {t.items.map((s) => (
                <li
                  key={s}
                  className="text-[13px] text-white/75 px-3 py-1.5 rounded-full border border-white/8 bg-white/[0.02] hover:bg-white/[0.05] transition"
                >
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
