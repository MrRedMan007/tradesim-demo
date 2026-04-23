import { Link } from "@tanstack/react-router";
import { TrendingUp } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[image:var(--gradient-navy)] text-primary-foreground">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold text-foreground">TradeSim</span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
              PFE · Demo
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--success)] animate-pulse-dot" />
          Demo · Chapter 1
        </div>
      </div>
    </header>
  );
}
