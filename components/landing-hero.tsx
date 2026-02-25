"use client";

import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

import { Button } from "@/components/ui/button";

export function LandingHero() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="w-full max-w-2xl rounded-xl border bg-card p-8 shadow-sm"
      >
        <div className="mb-4 flex items-center gap-3">
          <Rocket className="h-5 w-5 text-primary" />
          <p className="text-sm text-muted-foreground">Ekosistem je spreman</p>
        </div>
        <h1 className="mb-4 text-5xl leading-none tracking-wide [font-family:var(--font-bebas-neue)]">
          Next.js UI Foundation
        </h1>
        <p className="mb-8 text-base text-muted-foreground">
          Next.js + Tailwind + shadcn/ui + Framer Motion + Lucide + MCP serveri
          su uspešno podešeni.
        </p>
        <Button>Pokreni razvoj</Button>
      </motion.section>
    </main>
  );
}
