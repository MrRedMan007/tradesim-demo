import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";
import { Section } from "./Section";

const series = [
  20, 28, 24, 36, 30, 42, 38, 50, 46, 58, 54, 66, 60, 72, 68, 80, 76, 90, 84, 96,
];

function buildPath(values: number[], w: number, h: number) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const step = w / (values.length - 1);
  const norm = (v: number) => h - ((v - min) / (max - min)) * (h - 10) - 5;
  let d = `M 0 ${norm(values[0])}`;
  values.forEach((v, i) => {
    if (i === 0) return;
    const x = i * step;
    const px = (i - 1) * step;
    const cx = (px + x) / 2;
    d += ` Q ${cx} ${norm(values[i - 1])}, ${cx} ${(norm(values[i - 1]) + norm(v)) / 2} T ${x} ${norm(v)}`;
  });
  return d;
}

const tickers = [
  { sym: "AAPL", price: "189.42", chg: "+1.24%", up: true },
  { sym: "TSLA", price: "242.18", chg: "-0.86%", up: false },
  { sym: "BTC", price: "68,420", chg: "+2.41%", up: true },
  { sym: "EUR/USD", price: "1.0892", chg: "+0.12%", up: true },
  { sym: "ETH", price: "3,540", chg: "-1.05%", up: false },
  { sym: "MSFT", price: "421.30", chg: "+0.78%", up: true },
];

const positions = [
  { sym: "AAPL", qty: 12, value: "2,273.04", chg: "+4.2%", up: true },
  { sym: "TSLA", qty: 5, value: "1,210.90", chg: "-1.8%", up: false },
  { sym: "BTC", qty: 0.05, value: "3,421.00", chg: "+8.1%", up: true },
];

export function DashboardPreview() {
  const w = 600;
  const h = 180;
  const path = buildPath(series, w, h);

  return (
    <Section
      id="preview"
      eyebrow="06 · Demo Preview"
      title={<>A glimpse of the <span className="text-gradient">interface</span>.</>}
      description="Mock dashboard preview — illustrating the look & feel of the future application."
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-elevated)]"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--danger)]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--cyan)]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--success)]/60" />
          </div>
          <div className="ml-3 font-mono text-xs text-muted-foreground">
            tradesim.app/dashboard
          </div>
          <div className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[color:var(--success)]/10 px-2.5 py-1 text-[10px] font-medium text-[color:var(--success)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--success)] animate-pulse-dot" />
            Live · Simulated
          </div>
        </div>

        {/* Ticker tape */}
        <div className="border-b border-border bg-background/50 py-2">
          <div className="flex w-max animate-ticker gap-8 px-4 font-mono text-xs">
            {[...tickers, ...tickers, ...tickers].map((t, i) => (
              <div key={i} className="flex items-center gap-2 whitespace-nowrap">
                <span className="font-semibold text-foreground">{t.sym}</span>
                <span className="text-muted-foreground">{t.price}</span>
                <span
                  className={
                    t.up
                      ? "text-[color:var(--success)]"
                      : "text-[color:var(--danger)]"
                  }
                >
                  {t.chg}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-3">
          {/* Balance */}
          <div className="rounded-2xl border border-border bg-background p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Portfolio Value
              </span>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-3 font-display text-3xl font-bold text-foreground">
              $24,580.<span className="text-muted-foreground">42</span>
            </div>
            <div className="mt-1 inline-flex items-center gap-1 text-sm text-[color:var(--success)]">
              <ArrowUpRight className="h-4 w-4" /> +$1,242.18 (5.32%)
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-muted/60 p-3">
                <div className="text-muted-foreground">Cash</div>
                <div className="mt-1 font-semibold text-foreground">$8,150.00</div>
              </div>
              <div className="rounded-lg bg-muted/60 p-3">
                <div className="text-muted-foreground">Invested</div>
                <div className="mt-1 font-semibold text-foreground">$16,430.42</div>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="rounded-2xl border border-border bg-background p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Performance · 30D
                </div>
                <div className="mt-1 font-display text-xl font-bold">+12.84%</div>
              </div>
              <div className="flex gap-1.5 text-xs font-mono">
                {["1D", "1W", "1M", "1Y"].map((p) => (
                  <span
                    key={p}
                    className={`rounded-md px-2 py-1 ${
                      p === "1M"
                        ? "bg-[color:var(--navy)] text-primary-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <svg
              viewBox={`0 0 ${w} ${h + 20}`}
              className="mt-4 h-40 w-full"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.78 0.14 210)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="oklch(0.78 0.14 210)" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="oklch(0.55 0.18 215)" />
                  <stop offset="100%" stopColor="oklch(0.78 0.14 210)" />
                </linearGradient>
              </defs>
              <path d={`${path} L ${w} ${h} L 0 ${h} Z`} fill="url(#area)" />
              <path
                d={path}
                fill="none"
                stroke="url(#line)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Positions */}
          <div className="rounded-2xl border border-border bg-background p-5 lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Open Positions
              </span>
              <span className="font-mono text-xs text-muted-foreground">3 active</span>
            </div>
            <div className="space-y-2">
              {positions.map((p) => (
                <div
                  key={p.sym}
                  className="grid grid-cols-4 items-center gap-3 rounded-xl border border-border/60 bg-muted/40 px-4 py-3 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[image:var(--gradient-cyan)] font-mono text-[10px] font-bold text-[color:var(--navy)]">
                      {p.sym.slice(0, 3)}
                    </div>
                    <span className="font-semibold text-foreground">{p.sym}</span>
                  </div>
                  <div className="font-mono text-muted-foreground">Qty {p.qty}</div>
                  <div className="font-mono font-medium text-foreground">${p.value}</div>
                  <div
                    className={`inline-flex items-center justify-end gap-1 font-medium ${
                      p.up ? "text-[color:var(--success)]" : "text-[color:var(--danger)]"
                    }`}
                  >
                    {p.up ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    {p.chg}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
