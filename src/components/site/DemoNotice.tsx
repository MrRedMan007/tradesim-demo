import { motion } from "framer-motion";
import { Info } from "lucide-react";

export function DemoNotice() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto max-w-4xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border-2 border-dashed border-[color:var(--cyan)]/50 bg-[color:var(--cyan)]/5 p-8 sm:p-12"
        >
          <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[color:var(--cyan)]/20 blur-3xl" />

          <div className="relative flex flex-col items-start gap-6 sm:flex-row">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[image:var(--gradient-cyan)] text-[color:var(--navy)]">
              <Info className="h-6 w-6" />
            </div>
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[color:var(--navy)] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-primary-foreground">
                Important · Demo Notice
              </div>
              <p className="text-balance text-lg font-medium leading-relaxed text-foreground sm:text-xl">
                This is a <span className="text-gradient font-bold">demo version</span> of the
                project created to present the initial concept and design.
              </p>
              <p className="mt-3 text-base text-muted-foreground">
                The full application with advanced features will be developed after validation
                and approval.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
