"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const pillars = [
  {
    n: "01",
    title: "Systematic strategy",
    body: "Intraday and swing strategies engineered for alpha generation, execution efficiency, and portfolio risk control.",
  },
  {
    n: "02",
    title: "AI-driven research",
    body: "Factor models, price-action analytics, and alternative data — packaged into actionable insights for traders.",
  },
  {
    n: "03",
    title: "Production infrastructure",
    body: "Backtesting frameworks, automated trading workflows, and analytics systems built to scale with live capital.",
  },
];

export default function About() {
  return (
    <Section id="about">
      <SectionHeader
        eyebrow="About"
        title="Quantitative researcher building at the intersection of capital, code, and conviction."
        description="I operate across three surfaces — running systematic strategies as principal, building AI-native research products, and shipping the tooling that connects them."
      />

      {/* Asymmetric 12-col bento: long narrative left, hairline-list right */}
      <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-7 space-y-5 text-white/70 leading-relaxed text-[15.5px] max-w-[60ch]"
        >
          <p>
            My work sits at the intersection of capital markets and applied AI.
            At <span className="text-white">Sharpe Holdings</span>, I run a
            systematic trading firm — designing, deploying, and managing
            algorithmic strategies across Indian equities and commodities.
          </p>
          <p>
            Parallel to that, <span className="text-white">AxelMarkets</span> is
            the AI-driven research platform I&apos;m building to compress
            equity research into decision-ready intelligence using factor
            models, price-action analytics, and alternative datasets.
          </p>
          <p>
            Underneath both: a personal commitment to drawdown control,
            execution quality, and the engineering discipline required to take
            an idea from notebook to live PnL.
          </p>
        </motion.div>

        <div className="md:col-span-5 panel p-2 md:p-3">
          <div className="hairline-y">
            {pillars.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-5 md:p-6 flex items-start gap-5"
              >
                <span className="font-mono tnum text-[11px] text-white/35 mt-1.5">
                  {p.n}
                </span>
                <div>
                  <h3 className="text-[15px] font-medium text-white">{p.title}</h3>
                  <p className="mt-1.5 text-[13.5px] text-white/55 leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
