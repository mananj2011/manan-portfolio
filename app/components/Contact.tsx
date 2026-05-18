"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";

export default function Contact() {
  return (
    <Section id="contact">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative glass glow-border rounded-3xl overflow-hidden p-10 md:p-16"
      >
        <div className="absolute -top-32 -right-32 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

        <div className="relative">
          <div className="font-mono text-xs tracking-widest text-white/55 uppercase">
            Let&apos;s build
          </div>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight gradient-text max-w-3xl">
            Open to quant trading, systematic investing, prop trading, fintech, and research roles.
          </h2>
          <p className="mt-4 max-w-2xl text-white/65">
            If you&apos;re hiring, partnering, or just want to talk markets and models —
            let&apos;s connect.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:mananj.2011@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black font-medium hover:bg-white/90 transition"
            >
              mananj.2011@gmail.com →
            </a>
            <a
              href="https://linkedin.com/in/mananjainx"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass glow-border text-white/85 hover:text-white transition"
            >
              LinkedIn
            </a>
            <a
              href="tel:+919971933333"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass glow-border text-white/85 hover:text-white transition"
            >
              +91 99719 33333
            </a>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/45 font-mono">
            <span>NEW DELHI, INDIA</span>
            <span>© {new Date().getFullYear()} MANAN JAIN</span>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
