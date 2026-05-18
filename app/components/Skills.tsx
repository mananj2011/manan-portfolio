"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const skillGroups = [
  {
    title: "Trading & Markets",
    accent: "from-violet-400 to-fuchsia-300",
    items: [
      "Algorithmic Trading",
      "Derivatives Trading",
      "Capital Markets",
      "Technical Analysis",
      "Systematic Investing",
    ],
  },
  {
    title: "Quant & Research",
    accent: "from-cyan-300 to-sky-400",
    items: [
      "Quantitative Research",
      "Financial Modeling",
      "Financial Analysis",
      "Backtesting Frameworks",
      "Risk Management",
    ],
  },
  {
    title: "Engineering & AI",
    accent: "from-pink-400 to-rose-300",
    items: [
      "Python",
      "AI/ML for Finance",
      "Data Analysis",
      "Automation",
      "Venture Building",
    ],
  },
];

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Skills"
        title="A stack tuned for systematic edge."
        description="Tools and disciplines I use to turn raw market data into deployable strategies."
      />

      <div className="grid md:grid-cols-3 gap-5">
        {skillGroups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="glass glow-border rounded-2xl p-6"
          >
            <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${g.accent} mb-5`} />
            <h3 className="text-lg font-semibold text-white">{g.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="flex items-center gap-2.5 text-sm text-white/75"
                >
                  <span className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${g.accent}`} />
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
