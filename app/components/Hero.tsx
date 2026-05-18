"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const stats = [
  { label: "Ventures founded", value: "3" },
  { label: "Strategies deployed", value: "10+" },
  { label: "Markets covered", value: "Eq • Comm" },
];

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-60 pointer-events-none" />

      <div className="absolute inset-0 -z-0">
        <Scene />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-36 md:pt-44 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 mb-7"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono tracking-wide text-white/75">
            AVAILABLE FOR QUANT & RESEARCH COLLABORATIONS
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95]"
        >
          <span className="gradient-text">Engineering alpha</span>
          <br />
          <span className="text-white/95">with systematic intent.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-white/65"
        >
          I&apos;m <span className="text-white">Manan Jain</span> — algorithmic trader,
          quantitative researcher, and founder. I build systematic strategies,
          AI-driven equity research platforms, and the analytics infrastructure
          that ships them to production.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <a
            href="#experience"
            className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black font-medium hover:bg-white/90 transition"
          >
            View experience
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href="https://linkedin.com/in/mananjainx"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass glow-border text-white/85 hover:text-white transition"
          >
            LinkedIn
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-16 grid grid-cols-3 gap-3 md:gap-5 max-w-2xl"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass rounded-2xl px-4 py-5"
            >
              <div className="text-2xl md:text-3xl font-semibold text-white">{s.value}</div>
              <div className="mt-1 text-[11px] md:text-xs uppercase tracking-widest text-white/55">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* fade out to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#050509] pointer-events-none" />
    </section>
  );
}
