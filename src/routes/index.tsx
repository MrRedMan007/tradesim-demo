import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Problem } from "@/components/site/Problem";
import { Solution } from "@/components/site/Solution";
import { Requirements } from "@/components/site/Requirements";
import { DashboardPreview } from "@/components/site/DashboardPreview";
import { DemoNotice } from "@/components/site/DemoNotice";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TradeSim — Trading Simulation Platform · PFE Project Demo" },
      {
        name: "description",
        content:
          "A smart web application for learning and simulating trading strategies in a safe, risk-free environment. PFE project — Chapter 1 demo.",
      },
      { property: "og:title", content: "TradeSim — Trading Simulation Platform" },
      {
        property: "og:description",
        content:
          "Learn and simulate trading strategies risk-free. PFE project demo presenting the initial concept.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Problem />
        <Solution />
        <Requirements />
        <DashboardPreview />
        <DemoNotice />
      </main>
      <Footer />
    </div>
  );
}
