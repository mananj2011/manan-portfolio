"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";

export default function Contact() {
  return (
    <Section id="contact">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-12 gap-10 md:gap-16 items-start"
      >
        <div className="md:col-span-7">
          <div className="eyebrow mb-4">Let&apos;s build</div>
          <h2 className="text-[36px] md:text-[56px] font-semibold tracking-[-0.025em] leading-[1.02] text-white">
            Open to quant trading,
            <br />
            systematic investing &amp; <span className="accent-text">research roles</span>.
          </h2>
          <p className="mt-5 max-w-xl text-white/60 leading-relaxed">
            Hiring, partnering, or just want to talk markets and models — drop a note.
            I usually reply within a day.
          </p>
        </div>

        <div className="md:col-span-5 md:pl-4 w-full">
          <div className="panel hairline-y">
            <a
              href="mailto:mananj.2011@gmail.com"
              className="group flex items-center justify-between p-5 md:p-6 hover:bg-white/[0.025] transition"
            >
              <div>
                <div className="eyebrow mb-1">Email</div>
                <div className="text-white text-[15px]">mananj.2011@gmail.com</div>
              </div>
              <span className="text-white/40 group-hover:text-accent transition" aria-hidden>↗</span>
            </a>
            <a
              href="https://linkedin.com/in/mananjainx"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between p-5 md:p-6 hover:bg-white/[0.025] transition"
            >
              <div>
                <div className="eyebrow mb-1">LinkedIn</div>
                <div className="text-white text-[15px]">linkedin.com/in/mananjainx</div>
              </div>
              <span className="text-white/40 group-hover:text-accent transition" aria-hidden>↗</span>
            </a>
            <a
              href="tel:+919971933333"
              className="group flex items-center justify-between p-5 md:p-6 hover:bg-white/[0.025] transition"
            >
              <div>
                <div className="eyebrow mb-1">Phone</div>
                <div className="text-white text-[15px] tnum">+91 99719 33333</div>
              </div>
              <span className="text-white/40 group-hover:text-accent transition" aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </motion.div>

      <div className="mt-24 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-white/40 font-mono tracking-[0.18em] uppercase">
        <span>New Delhi · India</span>
        <span>© {new Date().getFullYear()} Manan Jain</span>
      </div>
    </Section>
  );
}
