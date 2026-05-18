"use client";

import { motion } from "framer-motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Work" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 110, damping: 20 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,920px)]"
    >
      <div className="glass rounded-full px-5 py-2 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="dot" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-white/85 group-hover:text-white">
            MANAN&nbsp;JAIN
          </span>
        </a>
        <div className="hidden md:flex items-center">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 text-[13px] text-white/60 hover:text-white rounded-full transition"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="mailto:mananj.2011@gmail.com"
          className="text-[13px] font-medium px-3.5 py-1.5 rounded-full bg-white text-zinc-900 hover:bg-white/90 transition active:translate-y-[1px]"
        >
          Get in touch
        </a>
      </div>
    </motion.nav>
  );
}
