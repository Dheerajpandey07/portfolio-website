"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "./ui/card";
import { SectionWrapper } from "./section-wrapper";

const skills = [
  {
    label: "Java",
    emoji: "☕",
    description: "Core Java, collections, streams & robust backend logic."
  },
  {
    label: "Data Structures",
    emoji: "🧠",
    description: "Arrays, trees, graphs, heaps & real-world applications."
  },
  {
    label: "OOP",
    emoji: "📦",
    description: "Clean abstractions, SOLID principles & reusable design."
  },
  {
    label: "Problem Solving",
    emoji: "🧩",
    description: "Competitive mindset with a focus on clarity & efficiency."
  },
  {
    label: "HTML & CSS",
    emoji: "🎨",
    description: "Pixel-perfect layouts with modern, responsive design."
  },
  {
    label: "JavaScript",
    emoji: "⚡",
    description: "Interactive UIs & modern frontend tooling."
  },
  {
    label: "Git & GitHub",
    emoji: "🔗",
    description: "Clean commits, branching & collaboration workflows."
  },
  {
    label: "Three.js",
    emoji: "🧊",
    description: "Lightweight 3D experiences powered by React Three Fiber."
  }
];

export function Skills() {
  return (
    <SectionWrapper
      id="skills"
      eyebrow="Skills"
      title="The stack I use to ship reliable, modern experiences."
      subtitle="A blend of strong Java fundamentals, problem-solving, and modern web technologies."
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
      >
        {skills.map((skill, index) => (
          <motion.div
            key={skill.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              delay: index * 0.05,
              duration: 0.4,
              ease: [0.25, 0.8, 0.25, 1]
            }}
          >
            <Card className="relative group overflow-hidden hover:shadow-neon-cyan hover:-translate-y-1 transition-all duration-300">
              <div className="pointer-events-none absolute -top-16 right-0 h-24 w-24 rounded-full bg-cyan-500/20 blur-3xl group-hover:bg-cyan-400/30" />
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900/80 border border-cyan-500/40 text-lg">
                  {skill.emoji}
                </div>
                <div>
                  <CardTitle className="text-[0.92rem]">{skill.label}</CardTitle>
                  <CardDescription className="text-[0.7rem] tracking-[0.16em] uppercase text-cyan-300/80">
                    Core Skill
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pt-1 pb-4">
                <p className="text-xs text-slate-300">{skill.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

