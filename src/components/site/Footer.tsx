export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} TradeSim — PFE Project Demo
        </p>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Chapter 1 · General Presentation
        </p>
      </div>
    </footer>
  );
}
