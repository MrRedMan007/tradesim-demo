import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { Section } from "./Section";

export function Problem() {
  return (
    <Section
      id="problem"
      eyebrow="02 · Problem Statement"
      title={<>The cost of learning is <span className="text-gradient">too high</span>.</>}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-border bg-[image:var(--gradient-navy)] p-10 text-primary-foreground sm:p-14"
      >
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[color:var(--cyan)]/30 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[color:var(--cyan)]/20 blur-3xl" />

        <div className="relative">
          <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--cyan)]/20 text-[color:var(--cyan)] ring-1 ring-[color:var(--cyan)]/30">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <p className="text-balance font-display text-2xl font-medium leading-snug sm:text-3xl">
            “Many beginners struggle to understand trading without risking real money — and most
            existing platforms throw them straight into live markets, where mistakes are expensive.”
          </p>
          <div className="mt-8 flex items-center gap-3 text-sm text-primary-foreground/70">
            <span className="h-px flex-1 bg-primary-foreground/20" />
            <span className="font-mono uppercase tracking-widest">The gap we address</span>
            <span className="h-px flex-1 bg-primary-foreground/20" />
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
