"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const experiences = [
  {
    company: "Sharpe Holdings Pvt Ltd",
    role: "Director",
    location: "New Delhi, India",
    period: "Apr 2026 — Present",
    accent: "from-violet-400 to-fuchsia-400",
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
    location: "New Delhi, India",
    period: "May 2026 — Present",
    accent: "from-cyan-300 to-sky-400",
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
    location: "New Delhi, India",
    period: "Apr 2026 — Present",
    accent: "from-pink-400 to-rose-400",
    points: [
      "Building technology-driven products and digital solutions with a focus on automation and scalable systems.",
      "Leading product strategy, operations, and business development initiatives.",
    ],
  },
  {
    company: "The Placement Cell, SGTB Khalsa College",
    role: "Executive Member",
    location: "Delhi, India",
    period: "Jan 2022 — Jul 2022",
    accent: "from-emerald-300 to-teal-400",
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
    accent: "from-amber-300 to-orange-400",
    points: [
      "Participated in startup-focused learning initiatives centered on entrepreneurship and venture building.",
    ],
  },
  {
    company: "Harvard Project for Asian and International Relations (HPAIR)",
    role: "Delegate",
    location: "Remote",
    period: "Aug 2021",
    accent: "from-indigo-300 to-violet-400",
    points: [
      "Represented academic and leadership interests in international policy and business discussions.",
    ],
  },
];

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="Experience"
        title="From research desk to production capital."
        description="A timeline of operating roles spanning systematic trading, AI research platforms, and venture building."
      />

      <div className="relative">
        {/* vertical line */}
        <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />

        <div className="space-y-10 md:space-y-16">
          {experiences.map((e, i) => {
            const left = i % 2 === 0;
            return (
              <motion.div
                key={e.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.05 * i }}
                className={`relative md:grid md:grid-cols-2 md:gap-12 items-start`}
              >
                {/* node */}
                <div className="absolute left-3 md:left-1/2 -translate-x-1/2 top-2 h-3 w-3 rounded-full bg-gradient-to-br from-white to-white/40 shadow-[0_0_18px_rgba(255,255,255,0.55)]" />

                <div className={`pl-10 md:pl-0 ${left ? "md:pr-10" : "md:col-start-2 md:pl-10"}`}>
                  <div className="glass glow-border rounded-2xl p-6 hover:translate-y-[-2px] transition">
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div>
                        <div className={`text-xs font-mono tracking-widest uppercase bg-gradient-to-r ${e.accent} bg-clip-text text-transparent`}>
                          {e.role}
                        </div>
                        <h3 className="mt-1 text-lg md:text-xl font-semibold text-white">
                          {e.company}
                        </h3>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-white/55">{e.period}</div>
                        <div className="text-xs text-white/40">{e.location}</div>
                      </div>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-2 text-sm text-white/70 leading-relaxed">
                          <span className="mt-2 h-1 w-1 rounded-full bg-white/40 flex-shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
