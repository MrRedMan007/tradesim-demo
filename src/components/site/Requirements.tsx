import { motion } from "framer-motion";
import {
  UserPlus,
  LayoutDashboard,
  Repeat,
  Briefcase,
  Gauge,
  Lock,
  Smile,
  Activity,
} from "lucide-react";
import { Section } from "./Section";

const functional = [
  { icon: UserPlus, title: "Registration & Login", desc: "Secure account creation with profile management." },
  { icon: LayoutDashboard, title: "Trading Dashboard", desc: "Real-time market data, charts, and watchlists." },
  { icon: Repeat, title: "Buy / Sell Simulation", desc: "Place orders with virtual funds and instant execution." },
  { icon: Briefcase, title: "Portfolio Tracking", desc: "Monitor positions, P&L, and historical performance." },
];

const nonFunctional = [
  { icon: Gauge, title: "Performance", desc: "Fast loading and smooth interactions, even on slow networks." },
  { icon: Lock, title: "Security", desc: "Encrypted data, secure auth, and protected user information." },
  { icon: Smile, title: "Usability", desc: "Accessible interface designed for all levels of experience." },
  { icon: Activity, title: "Reliability", desc: "Stable uptime and consistent simulation behavior." },
];

export function Requirements() {
  return (
    <>
      <Section
        id="functional"
        eyebrow="04 · Functional Requirements"
        title={<>What the platform <span className="text-gradient">does</span>.</>}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {functional.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex gap-5 rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-[var(--shadow-card)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[image:var(--gradient-navy)] text-primary-foreground">
                <r.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{r.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
              </div>
              <div className="ml-auto self-start font-mono text-xs text-muted-foreground">
                F.0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        id="non-functional"
        eyebrow="05 · Non-Functional Requirements"
        title={<>How the platform <span className="text-gradient">behaves</span>.</>}
        className="pt-0"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nonFunctional.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-6 text-center"
            >
              <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--cyan)]/15 text-[color:var(--navy)]">
                <r.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground">{r.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
}
