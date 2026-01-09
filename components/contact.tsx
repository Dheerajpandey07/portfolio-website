"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "./section-wrapper";
import { Button } from "./ui/button";

export function Contact() {
  return (
    <SectionWrapper
      id="contact"
      eyebrow="Contact"
      title="Let’s build something that actually matters."
      subtitle="If you’re hiring for Java / backend / full-stack roles, I’d love to connect."
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
        className="glass-panel rounded-3xl border border-slate-700/70 px-6 py-7 md:px-10 md:py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <p className="text-[0.8rem] uppercase tracking-[0.22em] text-cyan-300/80">
            Reach out
          </p>
          <p className="text-base md:text-lg text-slate-100 max-w-xl">
            I&apos;m open to{" "}
            <span className="text-cyan-300">
              SDE / Java Developer / Backend / Full-stack
            </span>{" "}
            opportunities, internships, and interesting side projects.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 text-sm">
          <div className="space-y-2 text-slate-300">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 text-xs w-16">Email</span>
              <a
                href="mailto:pandaydheeraj415@gmail.com"
                className="text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                pandaydheeraj415@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-400 text-xs w-16">GitHub</span>
              <a
                href="https://github.com/Dheerajpandey07"
                target="_blank"
                rel="noreferrer"
                className="text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                github.com/Dheerajpandey07
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-400 text-xs w-16">LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/dheeraj-panday-9bb289316"
                target="_blank"
                rel="noreferrer"
                className="text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                linkedin.com/in/dheeraj-panday-9bb289316
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button size="sm" asChild>
              <a href="mailto:pandaydheeraj415@gmail.com">Email Me</a>
            </Button>
            <Button size="sm" variant="outline" asChild>
              <a
                href="https://www.linkedin.com/in/dheeraj-panday-9bb289316"
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </motion.div>

      <footer className="mt-10 md:mt-12 border-t border-slate-800/70 pt-6 text-[0.78rem] flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-slate-500">
        <p>
          © {new Date().getFullYear()} <span className="text-slate-200">Dheeraj
          Panday</span>. All rights reserved.
        </p>
        <p className="text-slate-400">
          Built with{" "}
          <span className="text-cyan-300">Next.js, Three.js &amp; Framer Motion</span>
          .
        </p>
      </footer>
    </SectionWrapper>
  );
}

