import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Dheeraj Panday | Java Developer Portfolio",
  description:
    "Ultra-modern 3D portfolio of Java Developer, DSA Specialist & Modern Web Engineer – Dheeraj Panday."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="relative bg-background text-foreground scrollbar-thin">
        <div className="noise-overlay" />
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.14),transparent_60%),radial-gradient(circle_at_bottom,_rgba(15,23,42,1),#020617_60%)]" />
        {children}
      </body>
    </html>
  );
}

