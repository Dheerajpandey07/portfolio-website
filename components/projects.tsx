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

const projects = [
  {
    title: "Student Management System",
    description:
      "End-to-end student record management with CRUD operations, validation, and search over large datasets.",
    tech: ["Java", "OOP", "Collections", "File Handling / DB-ready"]
  },
  {
    title: "Restaurant Management App",
    description:
      "Order, table, and inventory management with clean separation of concerns and real-world flows.",
    tech: ["Java", "OOP", "Data Structures", "CLI / UI-ready"]
  },
  {
    title: "Cab Booking System",
    description:
      "Booking engine modeling drivers, riders, trips, and pricing logic with extensible architecture.",
    tech: ["Java", "Graphs & DSA", "Modular Design", "Scalable APIs-ready"]
  }
];

export function Projects() {
  return (
    <SectionWrapper
      id="projects"
      eyebrow="Projects"
      title="Real-world Java & web projects that reflect how I think about systems."
      subtitle="Each project focuses on structure, clarity, and practical problem-solving, not just completing an assignment."
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
        className="grid gap-6 md:grid-cols-3"
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              delay: index * 0.08,
              duration: 0.45,
              ease: [0.25, 0.8, 0.25, 1]
            }}
          >
            <Card className="group h-full overflow-hidden hover:-translate-y-1 hover:shadow-neon-cyan transition-all duration-300">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-cyan-400/20 via-sky-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription className="text-[0.8rem]">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 pb-4">
                <p className="text-[0.72rem] uppercase tracking-[0.16em] text-slate-400 mb-2">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-500/30 bg-slate-950/60 px-2.5 py-1 text-[0.7rem] text-cyan-100/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

