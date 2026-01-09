import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
}

export function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn("py-16 md:py-24", className)}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
          className="mb-10 md:mb-14 max-w-2xl"
        >
          {eyebrow && (
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-cyan-300/80 mb-2">
              {eyebrow}
            </p>
          )}
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-50">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-sm md:text-base text-slate-400">{subtitle}</p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

