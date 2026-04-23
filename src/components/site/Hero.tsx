import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />

      <div className="container relative mx-auto max-w-6xl px-4 pt-24 pb-32 sm:pt-32 sm:pb-40">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-medium text-foreground backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-[color:var(--cyan)]" />
            <span className="font-mono uppercase tracking-widest">PFE Project · 2025</span>
          </div>

          <h1 className="text-balance font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            <span className="text-gradient">Trading Simulation</span>
            <br />
            <span className="text-foreground">Platform</span>
          </h1>

          <p className="mt-6 max-w-xl text-balance text-lg text-muted-foreground sm:text-xl">
            A smart web application for learning and simulating trading strategies — risk-free.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="group h-12 rounded-full px-7 text-base">
              <a href="#about">
                Explore Project
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-border bg-card/60 px-7 text-base backdrop-blur"
            >
              <a href="#preview">View Demo Preview</a>
            </Button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 grid w-full max-w-2xl grid-cols-3 gap-4 text-left"
          >
            {[
              { label: "Risk-Free", value: "100%" },
              { label: "Real Data", value: "Live" },
              { label: "For Learners", value: "All levels" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-card/70 p-4 backdrop-blur"
              >
                <div className="font-display text-2xl font-bold text-gradient">{stat.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
