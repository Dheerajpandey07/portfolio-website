"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Button } from "./ui/button";

const SceneCanvas = dynamic(
  () => import("./three/SceneCanvas").then((m) => m.SceneCanvas),
  { ssr: false }
);

export function Hero() {
  return (
    <section className="relative pt-12 md:pt-16 pb-16 md:pb-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-hero-radial opacity-80" />

      <div className="container relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-slate-950/60 px-3 py-1 text-[0.7rem] text-slate-300 shadow-inner-glow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
            </span>
            <span className="uppercase tracking-[0.18em]">Open for SDE Roles</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl md:text-5xl lg:text-[3.25rem] font-semibold tracking-tight text-slate-50">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                Dheeraj Panday
              </span>
            </h1>
            <p className="text-sm md:text-base text-slate-300/90 max-w-xl leading-relaxed">
              Java Developer, DSA Specialist & Modern Web Engineer crafting reliable
              backends and immersive web experiences. I blend{" "}
              <span className="text-cyan-300">strong fundamentals</span> in{" "}
              <span className="text-cyan-300">OOP, Data Structures & Algorithms</span>{" "}
              with clean, scalable engineering.
            </p>
            <p className="text-xs md:text-[0.82rem] text-slate-500 max-w-md">
              From robust Java systems to interactive, 3D-enhanced web frontends, I
              love solving real-world problems with elegant code and thoughtful
              architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <a href="#projects">View Projects</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-slate-700/80 bg-slate-950/40 backdrop-blur-xl"
            >
              <a href="/Dheeraj_Panday_Resume.pdf" target="_blank" rel="noreferrer">
                Download Resume
              </a>
            </Button>
            <span className="text-[0.76rem] text-slate-400">
              Java • Spring-ready fundamentals • DSA • 3D web
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-md text-[0.72rem]">
            <div className="glass-panel rounded-2xl px-3 py-3 border-cyan-500/30">
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-cyan-300 mb-1">
                Core Focus
              </p>
              <p className="text-slate-100">Java, OOP & System Design mindset</p>
            </div>
            <div className="glass-panel rounded-2xl px-3 py-3">
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-cyan-300 mb-1">
                Problem Solving
              </p>
              <p className="text-slate-100">Data Structures & Algorithms</p>
            </div>
            <div className="glass-panel rounded-2xl px-3 py-3">
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-cyan-300 mb-1">
                Web Stack
              </p>
              <p className="text-slate-100">Modern React, Three.js & tooling</p>
            </div>
          </div>
        </motion.div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute -top-6 -right-4 h-28 w-28 rounded-full bg-cyan-500/30 blur-3xl" />
          <div className="absolute bottom-0 -left-12 h-32 w-32 rounded-full bg-blue-500/30 blur-3xl" />

          <div className="relative flex flex-col items-center gap-6">
            {/* Profile Photo with Neon Glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
              className="relative"
            >
              {/* Outer Glow Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 opacity-60 blur-xl animate-pulse" />
              
              {/* Middle Glow Ring */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-500/50 via-sky-500/50 to-blue-500/50 blur-md" />
              
              {/* Photo Container */}
              <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden border-4 border-cyan-400/60 shadow-neon-cyan bg-slate-900/80 backdrop-blur-sm">
                <img
                  src="/dheeraj-profile.png"
                  alt="Dheeraj Panday - Java Developer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback if image not found
                    e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Crect fill='%231e293b' width='256' height='256'/%3E%3Ctext x='50%25' y='50%25' font-size='48' fill='%2322d3ee' text-anchor='middle' dominant-baseline='middle' font-family='system-ui'%3EDP%3C/text%3E%3C/svg%3E";
                  }}
                />
              </div>
              
              {/* Floating Particles Effect */}
              <div className="absolute -top-2 -right-2 w-3 h-3 rounded-full bg-cyan-400 animate-ping opacity-75" />
              <div className="absolute -bottom-2 -left-2 w-2 h-2 rounded-full bg-blue-400 animate-ping opacity-75 [animation-delay:0.5s]" />
            </motion.div>

            {/* 3D Orb (Smaller, as accent) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="w-32 h-32 md:w-40 md:h-40"
            >
              <SceneCanvas />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="glass-panel mt-1 flex items-center gap-3 rounded-2xl px-4 py-3 border-slate-700/70 backdrop-blur-2xl text-[0.72rem]"
            >
              <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900 border border-cyan-500/40 flex items-center justify-center">
                <span className="text-lg">☕</span>
              </div>
              <div>
                <p className="text-[0.7rem] uppercase tracking-[0.18em] text-slate-400">
                  Java First
                </p>
                <p className="text-slate-100">
                  Building reliable systems with a strong Java + DSA foundation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

