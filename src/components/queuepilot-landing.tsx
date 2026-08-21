"use client";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleCheck,
  Clock3,
  Code2,
  Copy,
  GitBranch,
  Globe2,
  Menu,
  Play,
  Radio,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

const navItems = [
  ["Product", "#product"],
  ["Solutions", "#solutions"],
  ["Developers", "#developers"],
  ["Pricing", "#pricing"],
];

const problems = [
  [
    "00:00",
    "Time spent babysitting",
    "Stop checking dashboards and nudging stuck jobs. QueuePilot keeps work moving without the operational overhead.",
    Clock3,
  ],
  [
    "24/7",
    "Reliability by default",
    "Retries, backoff, dead-letter queues, and observability come as one dependable runtime.",
    ShieldCheck,
  ],
  [
    "1 API",
    "One simple mental model",
    "Define a task, enqueue it, and let the platform handle the messy distributed-systems details.",
    Code2,
  ],
];

const features = [
  [
    "Instant retries",
    "Recover from transient failures with exponential backoff and jitter built in.",
    Zap,
  ],
  [
    "Global visibility",
    "See every run, attempt, and payload in one calm operational timeline.",
    Globe2,
  ],
  [
    "Safe by design",
    "Idempotency keys and dead-letter queues protect your systems from duplicate work.",
    ShieldCheck,
  ],
  [
    "Ship in minutes",
    "A tiny SDK and clear primitives take you from local development to production.",
    GitBranch,
  ],
];

function QueueLogo() {
  return (
    <div className="flex items-center gap-2.5" aria-label="QueuePilot home">
      <span className="relative flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_24px_var(--glow)]">
        <span className="absolute h-3.5 w-3.5 rounded-sm border-2 border-current" />
        <span className="absolute h-1.5 w-1.5 rounded-full bg-current" />
      </span>
      <span className="font-mono text-sm font-semibold tracking-tight text-foreground">
        queuepilot
      </span>
    </div>
  );
}

function Button({
  children,
  variant = "primary",
  href = "#pricing",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${variant === "primary" ? "bg-primary text-primary-foreground shadow-[0_0_24px_var(--glow)] hover:brightness-110" : "border border-border bg-card/70 text-foreground hover:border-primary/50 hover:bg-accent"}`}
    >
      {children}
    </a>
  );
}

function DashboardPreview() {
  const runs = [
    ["send-invoice", "Succeeded", "12ms"],
    ["sync-customer", "Processing", "8ms"],
    ["generate-report", "Succeeded", "42ms"],
    ["notify-slack", "Succeeded", "6ms"],
  ];
  return (
    <div className="dashboard-window overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl shadow-primary/10">
      <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-destructive" />
          <span className="size-2 rounded-full bg-accent" />
          <span className="size-2 rounded-full bg-primary" />
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">
          app.queuepilot.dev / overview
        </span>
        <div className="size-4" />
      </div>
      <div className="grid md:grid-cols-[190px_1fr]">
        <aside className="hidden border-r border-border/70 p-4 md:block">
          <div className="mb-7">
            <QueueLogo />
          </div>
          <div className="flex flex-col gap-1 text-xs text-muted-foreground">
            {["Overview", "Queues", "Workflows", "Activity"].map(
              (item, index) => (
                <div
                  key={item}
                  className={`rounded-md px-3 py-2 ${index === 0 ? "bg-primary/10 text-primary" : ""}`}
                >
                  {item}
                </div>
              ),
            )}
          </div>
          <div className="mt-20 rounded-lg border border-border/70 bg-background p-3">
            <p className="font-mono text-[10px] text-muted-foreground">
              Plan usage
            </p>
            <p className="mt-2 text-sm font-semibold text-foreground">
              42,301 / 100k
            </p>
            <div className="mt-2 h-1 rounded-full bg-muted">
              <div className="h-1 w-[42%] rounded-full bg-primary" />
            </div>
          </div>
        </aside>
        <div className="min-w-0 p-4 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Wednesday, October 16
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                Good morning, Maya
              </h3>
            </div>
            <button
              aria-label="Open account menu"
              className="rounded-md border border-border p-2 text-muted-foreground"
            >
              <span className="block size-5 rounded-full bg-accent" />
            </button>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["Queued", "1,284"],
              ["Processing", "24"],
              ["Succeeded", "98.7%"],
              ["Failed", "17"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-lg border border-border/70 bg-background p-3"
              >
                <p className="font-mono text-[10px] text-muted-foreground">
                  {label}
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground">
                  {value}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg border border-border/70 bg-background">
            <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
              <p className="text-xs font-semibold text-foreground">
                Recent runs
              </p>
              <span className="font-mono text-[10px] text-primary">
                View activity <ArrowRight className="ml-1 inline size-3" />
              </span>
            </div>
            {runs.map(([name, status, time]) => (
              <div
                key={name}
                className="flex items-center justify-between gap-3 border-b border-border/50 px-4 py-3 last:border-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`size-1.5 shrink-0 rounded-full ${status === "Processing" ? "bg-accent" : "bg-primary"}`}
                  />
                  <span className="truncate font-mono text-[11px] text-foreground">
                    {name}
                  </span>
                </div>
                <div className="flex items-center gap-4 font-mono text-[10px] text-muted-foreground">
                  <span>{status}</span>
                  <span className="hidden sm:inline">{time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function QueuePilotLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top">
            <QueueLogo />
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="/login"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Sign in
            </a>
            <Button href="/login">
              Start building <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
          <button
            className="rounded-lg border border-border p-2 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-4 border-t border-border px-5 py-5 md:hidden">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-muted-foreground"
              >
                {label}
              </a>
            ))}
            <Button href="/login">
              Start building <ArrowRight data-icon="inline-end" />
            </Button>
          </nav>
        )}
      </header>
      <section id="top" className="hero-grid relative">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pb-28 lg:pt-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
              <Sparkles className="size-3 text-primary" /> Background jobs,
              without the busywork
            </div>
            <h1 className="max-w-xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl">
              Reliable work <span className="text-primary">keeps moving.</span>
            </h1>
            <p className="mt-7 max-w-lg text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
              QueuePilot is the developer-first job orchestration platform for
              teams who want to ship async workflows without becoming
              distributed systems experts.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/login">
                Start building <ArrowRight data-icon="inline-end" />
              </Button>
              <Button variant="secondary" href="#developers">
                <Play data-icon="inline-start" /> See how it works
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-5 font-mono text-[10px] text-muted-foreground">
              <span className="flex items-center gap-2">
                <CircleCheck className="size-3 text-primary" /> No credit card
              </span>
              <span className="flex items-center gap-2">
                <CircleCheck className="size-3 text-primary" /> 10k jobs free
              </span>
            </div>
          </div>
          <DashboardPreview />
        </div>
      </section>
      <section id="solutions" className="border-y border-border/60 bg-card/25">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">The old way is expensive</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Your team should build the product, not the queue.
            </h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border/70 bg-border/70 md:grid-cols-3">
            {problems.map(([number, title, body, Icon]) => (
              <article key={title as string} className="bg-background p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-primary">
                    {number as string}
                  </span>
                  <Icon className="size-5 text-muted-foreground" />
                </div>
                <h3 className="mt-12 text-lg font-semibold">
                  {title as string}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {body as string}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="product" className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="section-kicker">One clear workflow</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              From event to done, with less to maintain.
            </h2>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              A focused set of primitives gives your team durable execution,
              visibility, and control from the first line of code.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["01", "Define", "Describe the work your app needs to do."],
              ["02", "Enqueue", "Hand it off with a single, typed call."],
              ["03", "Observe", "Know what happened, and why, instantly."],
            ].map(([num, title, body], index) => (
              <div
                key={title}
                className="relative rounded-xl border border-border bg-card p-5"
              >
                <span className="font-mono text-xs text-primary">{num}</span>
                <div className="my-8 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {index === 0 ? (
                    <Code2 />
                  ) : index === 1 ? (
                    <Radio />
                  ) : (
                    <CircleCheck />
                  )}
                </div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-border/60 bg-card/25">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">Built for the way you work</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Powerful under the hood. Calm on the surface.
            </h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(([title, body, Icon]) => (
              <article
                key={title as string}
                className="rounded-xl border border-border bg-background p-5"
              >
                <Icon className="size-5 text-primary" />
                <h3 className="mt-8 font-semibold">{title as string}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {body as string}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="developers" className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="section-kicker">The API your team will love</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              A workflow can be this small.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">
              Keep business logic in your code and let QueuePilot handle
              delivery, retries, and execution state.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <Check className="size-3 text-primary" /> TypeScript-first
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-3 text-primary" /> Built-in tracing
              </span>
            </div>
          </div>
          <div className="code-panel overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="font-mono text-[10px] text-muted-foreground">
                workflow.ts
              </span>
              <Copy className="size-3 text-muted-foreground" />
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-7 text-muted-foreground">
              <code>
                <span className="text-primary">import</span> {"{ queue }"}{" "}
                <span className="text-primary">from</span>{" "}
                <span className="text-accent">&apos;@queuepilot/sdk&apos;</span>
                {"\n\n"}
                <span className="text-primary">export const</span> sendInvoice =
                queue.task({"\n"} {"{"} name:{" "}
                <span className="text-accent">&apos;send-invoice&apos;</span>{" "}
                {"}"}
                {"\n"}){"\n\n"}
                <span className="text-primary">await</span> sendInvoice.enqueue(
                {"\n"} {"{"} invoiceId, customerId {"}"}
                {"\n"})
              </code>
            </pre>
          </div>
        </div>
      </section>
      <section id="pricing" className="cta-grid">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-primary/30 bg-primary/5 p-8 shadow-[0_0_70px_var(--glow-soft)] sm:p-12 md:flex-row md:items-center">
            <div>
              <p className="section-kicker">Ready when you are</p>
              <h2 className="mt-4 max-w-xl text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Make your next background job your easiest one.
              </h2>
            </div>
            <Button href="/login">
              Start building <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </section>
      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <QueueLogo />
          <div className="flex gap-5">
            <a href="#product" className="hover:text-foreground">
              Product
            </a>
            <a href="#developers" className="hover:text-foreground">
              Docs
            </a>
            <a href="#pricing" className="hover:text-foreground">
              Pricing
            </a>
          </div>
          <span className="font-mono">© 2026 QueuePilot</span>
        </div>
      </footer>
    </main>
  );
}

export default QueuePilotLanding;
