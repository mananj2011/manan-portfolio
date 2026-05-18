"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const education = [
  {
    n: "01",
    school: "Masters' Union",
    degree: "PGP in Capital Markets & Trading",
    period: "Aug 2025 — Sep 2026",
  },
  {
    n: "02",
    school: "WorldQuant University",
    degree: "MSc, Financial Engineering",
    period: "Expected Dec 2025",
  },
  {
    n: "03",
    school: "Delhi University — SGTB Khalsa College",
    degree: "BA, Economics & Mathematics",
    period: "Nov 2021 — Nov 2024",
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
        eyebrow="Education & Credentials"
        title="Trained in the math, models, and markets."
      />

      <div className="grid md:grid-cols-12 gap-10 md:gap-12 items-start">
        {/* Education list — hairline rows, asymmetric */}
        <div className="md:col-span-8">
          <div className="hairline-y border-t border-b border-white/10">
            {education.map((e, i) => (
              <motion.div
                key={e.school}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="grid grid-cols-12 gap-4 py-7 md:py-8 items-start"
              >
                <span className="col-span-2 font-mono tnum text-[12px] text-white/35 pt-1">
                  {e.n}
                </span>
                <div className="col-span-10 md:col-span-7">
                  <h3 className="text-[18px] md:text-[20px] font-medium text-white tracking-tight">
                    {e.school}
                  </h3>
                  <p className="mt-1 text-[14px] text-white/55">{e.degree}</p>
                </div>
                <span className="hidden md:block md:col-span-3 text-right tnum text-[12px] text-white/45 pt-1">
                  {e.period}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certs — vertical chip stack */}
        <div className="md:col-span-4">
          <div className="eyebrow mb-4">Certifications</div>
          <ul className="space-y-2">
            {certs.map((c, i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-center gap-3 text-[14px] text-white/75"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {c}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
