import { motion } from "framer-motion";
import { ShieldCheck, MousePointer2, BookOpen, Zap } from "lucide-react";
import { Section } from "./Section";

const benefits = [
  { icon: ShieldCheck, title: "No Risk", body: "Trade with virtual capital. Zero financial exposure." },
  { icon: MousePointer2, title: "Easy to Use", body: "Clean, intuitive interface designed for beginners." },
  { icon: BookOpen, title: "Educational", body: "Learn by doing — tutorials, hints, and feedback loops." },
  { icon: Zap, title: "Instant Feedback", body: "See the impact of every trade in real time." },
];

export function Solution() {
  return (
    <Section
      id="solution"
      eyebrow="03 · Proposed Solution"
      title={<>A safe place to <span className="text-gradient">practice trading</span>.</>}
      description="A web-based platform that simulates real trading conditions in a fully risk-free environment."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-[color:var(--cyan)]/50"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[color:var(--cyan)]/15 text-[color:var(--navy)]">
              <b.icon className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-foreground">{b.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{b.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
