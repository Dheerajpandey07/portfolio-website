"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" }
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
      className="sticky top-0 z-30 backdrop-blur-xl border-b border-slate-800/70 bg-slate-950/60"
    >
      <nav className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-2">
          <div className="relative h-8 w-8 rounded-2xl bg-slate-900 border border-cyan-500/50 shadow-neon-cyan flex items-center justify-center">
            <span className="text-xs font-semibold text-cyan-300 tracking-[0.14em]">
              DP
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
              Java Developer
            </span>
            <span className="text-sm font-medium text-slate-100">
              Dheeraj Panday
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-7 text-[0.8rem] tracking-wide">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-300 hover:text-cyan-300 transition-colors relative group"
            >
              <span>{link.label}</span>
              <span className="pointer-events-none absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-block text-xs text-slate-300 hover:text-cyan-300 transition-colors"
          >
            Open to opportunities
          </a>
          <Button
            size="sm"
            variant="outline"
            className="rounded-full px-4 text-[0.78rem]"
            asChild
          >
            <a href="#projects">View Projects</a>
          </Button>
        </div>
      </nav>
    </motion.header>
  );
}

