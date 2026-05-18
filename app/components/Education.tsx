"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const education = [
  {
    school: "Masters' Union",
    degree: "PGP in Capital Markets & Trading",
    period: "Aug 2025 — Sep 2026",
    accent: "from-violet-400 to-fuchsia-300",
  },
  {
    school: "WorldQuant University",
    degree: "MSc Financial Engineering",
    period: "Expected Dec 2025",
    accent: "from-cyan-300 to-sky-400",
  },
  {
    school: "Delhi University — Sri Guru Tegh Bahadur Khalsa College",
    degree: "BA in Economics & Mathematics",
    period: "Nov 2021 — Nov 2024",
    accent: "from-pink-400 to-rose-300",
  },
];

const certs = [
  "Fundamental Analysis",
  "Angel Investing & Venture Capital",
  "Facebook & Instagram Ads",
  "Certification in Ethereum",
  "Introduction to Programming Using Python",
];

export default function Education() {
  return (
    <Section id="education">
      <SectionHeader
        eyebrow="Education & Certs"
        title="Trained in the math, models, and markets."
      />

      <div className="grid md:grid-cols-3 gap-5">
        {education.map((e, i) => (
          <motion.div
            key={e.school}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="glass glow-border rounded-2xl p-6 hover:translate-y-[-3px] transition group"
          >
            <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${e.accent} mb-5 group-hover:w-20 transition-all`} />
            <div className="text-xs font-mono tracking-widest text-white/50">{e.period}</div>
            <h3 className="mt-2 text-lg font-semibold text-white">{e.school}</h3>
            <p className="mt-1 text-sm text-white/65">{e.degree}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-14">
        <div className="font-mono text-xs tracking-widest text-white/50 uppercase mb-4">
          Certifications
        </div>
        <div className="flex flex-wrap gap-2">
          {certs.map((c, i) => (
            <motion.span
              key={c}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass rounded-full px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/[0.06] transition"
            >
              {c}
            </motion.span>
          ))}
        </div>
      </div>
    </Section>
  );
}
