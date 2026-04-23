import { motion } from "framer-motion";
import { LineChart, GraduationCap, ShieldCheck } from "lucide-react";
import { Section } from "./Section";

const cards = [
  {
    icon: LineChart,
    title: "What is trading?",
    body: "Trading is the act of buying and selling financial assets — stocks, currencies, crypto — to profit from price movements over time.",
  },
  {
    icon: GraduationCap,
    title: "Why it matters",
    body: "Financial literacy is a key skill. Trading platforms make markets accessible, but require practice and understanding before risking capital.",
  },
  {
    icon: ShieldCheck,
    title: "Why simulation?",
    body: "Simulators let learners experiment with strategies, track performance, and build confidence — without losing a single euro.",
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="01 · About the Project"
      title={<>Understanding the <span className="text-gradient">market</span>, safely.</>}
      description="A short introduction to what trading is and why a learning platform is essential for new investors."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
          >
            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[image:var(--gradient-cyan)] text-[color:var(--navy)]">
              <card.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[color:var(--cyan)]/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
