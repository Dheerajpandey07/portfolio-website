"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "./section-wrapper";

export function About() {
  return (
    <SectionWrapper
      id="about"
      eyebrow="About"
      title="Java-first engineer with a problem-solving mindset."
      subtitle="I love translating complex problems into clean Java code, scalable architectures, and experiences that feel effortless to use."
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
        className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start"
      >
        <div className="space-y-4 text-sm md:text-[0.95rem] text-slate-300">
          <p>
            I&apos;m <span className="text-cyan-300">Dheeraj Panday</span>, a Java
            Developer focused on building reliable systems backed by strong{" "}
            <span className="text-cyan-300">OOP principles</span> and{" "}
            <span className="text-cyan-300">Data Structures & Algorithms</span>.
          </p>
          <p>
            From implementing real-world management systems to modeling complex
            problem statements, I care about writing code that{" "}
            <span className="text-cyan-300">scales, reads well, and stands up in
            production</span>.
          </p>
          <p>
            Beyond backend logic, I enjoy crafting{" "}
            <span className="text-cyan-300">modern web interfaces</span> that feel
            fast, polished, and future-ready using React, Next.js, and Three.js for
            subtle 3D experiences.
          </p>
        </div>

        <div className="grid gap-3 text-xs md:text-[0.8rem] text-slate-300">
          <div className="glass-panel rounded-2xl px-4 py-3 border border-cyan-500/40">
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-cyan-300 mb-1">
              Strengths
            </p>
            <ul className="space-y-1 list-disc list-inside text-slate-200">
              <li>Java & OOP fundamentals</li>
              <li>Data Structures, Algorithms & complexity thinking</li>
              <li>Clean, testable, modular code</li>
            </ul>
          </div>
          <div className="glass-panel rounded-2xl px-4 py-3">
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-cyan-300 mb-1">
              What I enjoy building
            </p>
            <p className="text-slate-200">
              Management systems, dashboards, booking & tracking flows, and
              anything that solves measurable problems for users.
            </p>
          </div>
          <div className="glass-panel rounded-2xl px-4 py-3">
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-cyan-300 mb-1">
              Currently exploring
            </p>
            <p className="text-slate-200">
              Advanced Java ecosystems, backend patterns, and bringing subtle 3D
              into production-grade web UIs.
            </p>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

