"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const stats: { value: string; label: string }[] = [
  { value: "03", label: "Ventures founded" },
  { value: "10+", label: "Strategies deployed" },
  { value: "EQ / COMM", label: "Markets covered" },
];

const marqueeTokens = [
  "Algorithmic Trading",
  "Quantitative Research",
  "Derivatives",
  "Backtesting",
  "AI / ML for Finance",
  "Systematic Investing",
  "Risk Management",
  "Python",
  "Financial Engineering",
  "Capital Markets",
];

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100dvh] w-full overflow-hidden">
      <div className="absolute inset-0 grid-overlay pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pt-32 md:pt-40 pb-24">
        <div className="grid md:grid-cols-12 gap-10 items-start">
          {/* LEFT: content */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 mb-7"
            >
              <span className="dot" />
              <span className="eyebrow">
                Available — Quant &amp; Research Collaborations
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 20, delay: 0.05 }}
              className="text-[44px] sm:text-[58px] md:text-[68px] lg:text-[80px] font-semibold tracking-[-0.03em] leading-[0.95] text-white"
            >
              Systematic
              <br />
              alpha, shipped
              <br />
              <span className="accent-text">to production.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-7 max-w-xl text-base md:text-[17px] leading-relaxed text-white/65"
            >
              I&apos;m <span className="text-white">Manan Jain</span> — algorithmic
              trader, quantitative researcher, and founder. I build systematic
              strategies, AI-driven equity research, and the analytics
              infrastructure that ships them to live capital.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-zinc-900 font-medium hover:bg-white/90 transition active:translate-y-[1px]"
              >
                View work
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">↗</span>
              </a>
              <a
                href="https://linkedin.com/in/mananjainx"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full panel text-white/85 hover:text-white hover:bg-white/[0.04] transition"
              >
                LinkedIn
              </a>
            </motion.div>

            {/* Stats — hairline divider, tabular nums, no boxes */}
            <motion.dl
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-14 grid grid-cols-3 max-w-lg border-t border-white/10 pt-6"
            >
              {stats.map((s) => (
                <div key={s.label} className="border-l first:border-l-0 border-white/10 pl-4 first:pl-0">
                  <dt className="text-[10px] tracking-[0.18em] text-white/45 uppercase">
                    {s.label}
                  </dt>
                  <dd className="mt-2 tnum text-2xl md:text-[28px] font-medium text-white">
                    {s.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* RIGHT: 3D scene */}
          <div className="md:col-span-5 relative h-[420px] md:h-[560px] -mt-6 md:mt-0">
            <div className="absolute inset-0">
              <Scene />
            </div>
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-[#08090c] via-transparent to-transparent opacity-60" />
          </div>
        </div>
      </div>

      {/* Kinetic marquee — anti-slop ticker */}
      <div className="relative z-10 border-y border-white/10 overflow-hidden bg-[#08090c]/60 backdrop-blur-sm">
        <div className="py-5 overflow-hidden whitespace-nowrap">
          <div className="marquee-track">
            {[...marqueeTokens, ...marqueeTokens].map((t, i) => (
              <span
                key={i}
                className="font-mono text-[12px] tracking-[0.22em] uppercase text-white/45 flex items-center gap-3"
              >
                <span className="h-px w-6 bg-white/20" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
