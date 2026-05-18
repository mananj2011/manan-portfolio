"use client";

import { motion } from "framer-motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,920px)]"
    >
      <div className="glass glow-border rounded-full px-5 py-2.5 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-violet-400 to-cyan-300 shadow-[0_0_12px_rgba(124,92,255,0.8)]" />
          <span className="font-mono text-sm tracking-widest text-white/90 group-hover:text-white">
            MANAN.JAIN
          </span>
        </a>
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 text-sm text-white/65 hover:text-white rounded-full hover:bg-white/5 transition"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="mailto:mananj.2011@gmail.com"
          className="text-sm font-medium px-3.5 py-1.5 rounded-full bg-white text-black hover:bg-white/90 transition"
        >
          Get in touch
        </a>
      </div>
    </motion.nav>
  );
}
