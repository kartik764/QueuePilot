"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  Clock3,
  Code2,
  Cog,
  FileText,
  GitBranch,
  LayoutDashboard,
  ListTodo,
  Menu,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Server,
  Settings,
  ShieldCheck,
  Timer,
  UserRound,
  Users,
  X,
  XCircle,
  Zap,
} from "lucide-react";

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Queues", icon: ListTodo },
  { label: "Jobs", icon: Code2 },
  { label: "Workers", icon: Server },
  { label: "Failed Jobs", icon: AlertTriangle },
  { label: "Activity", icon: Activity },
];

const jobs = [
  ["send-invoice", "Succeeded", "1", "12ms", "2 min ago"],
  ["sync-customer", "Processing", "1", "8ms", "4 min ago"],
  ["generate-report", "Succeeded", "2", "42ms", "8 min ago"],
  ["notify-slack", "Succeeded", "1", "6ms", "11 min ago"],
  ["cleanup-session", "Failed", "3", "31ms", "14 min ago"],
];

const queues = [
  ["API Jobs", "Healthy", "1,024 / min", "92%"],
  ["Email Jobs", "Healthy", "312 / min", "67%"],
  ["Report Generation", "Healthy", "84 / min", "44%"],
  ["Webhook Delivery", "Degraded", "18 / min", "28%"],
];

function QueueLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="relative flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_22px_var(--glow)]">
        <span className="absolute h-3.5 w-3.5 rounded-sm border-2 border-current" />
        <span className="absolute size-1.5 rounded-full bg-current" />
      </span>
      <span className="font-mono text-sm font-semibold tracking-tight">
        queuepilot
      </span>
    </div>
  );
}

function Status({ value }: { value: string }) {
  const good = value === "Succeeded" || value === "Healthy";
  const bad = value === "Failed";
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${good ? "text-emerald-400" : bad ? "text-red-400" : "text-amber-300"}`}
    >
      <span
        className={`size-1.5 rounded-full ${good ? "bg-emerald-400" : bad ? "bg-red-400" : "bg-amber-300"}`}
      />
      {value}
    </span>
  );
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-border bg-card px-4 py-5 transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="flex items-center justify-between px-2">
        <QueueLogo />
        <button
          onClick={onClose}
          className="rounded-md p-1 text-muted-foreground hover:text-foreground lg:hidden"
          aria-label="Close navigation"
        >
          <X className="size-4" />
        </button>
      </div>
      <div className="mt-10 flex flex-col gap-1">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${index === 0 ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
            >
              <Icon className="size-4" />
              {item.label}
              {item.label === "Failed Jobs" && (
                <span className="ml-auto rounded-md bg-destructive/15 px-1.5 py-0.5 font-mono text-[10px] text-red-300">
                  17
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-auto flex flex-col gap-4">
        <div className="rounded-lg border border-border bg-background/50 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Workspace
            </span>
            <ChevronDown className="size-3 text-muted-foreground" />
          </div>
          <p className="mt-2 truncate text-sm font-medium">acme-production</p>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">
            us-east-1 · Pro plan
          </p>
        </div>
        <div className="flex items-center gap-3 border-t border-border pt-4">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary/20 text-xs font-semibold text-primary">
            MK
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">Maya Kim</p>
            <p className="truncate font-mono text-[10px] text-muted-foreground">
              maya@acme.dev
            </p>
          </div>
          <Settings className="size-4 text-muted-foreground" />
        </div>
      </div>
    </aside>
  );
}

export default function QueuePilotDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [apiKeyLoading, setApiKeyLoading] = useState(false);

  async function generateApiKey() {
    try {
      setApiKeyLoading(true);

      const token = sessionStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/keys", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: "My Development Key",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error(data.message);
        return;
      }

      setApiKey(data.apiKey);
    } catch (error) {
      console.error("API key generation failed:", error);
    } finally {
      setApiKeyLoading(false);
    }
  }

  return (
    <div className="dashboard-shell min-h-screen bg-background text-foreground lg:flex">
      {sidebarOpen && (
        <button
          className="fixed inset-0 z-20 bg-background/70 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation overlay"
        />
      )}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b border-border px-5 sm:px-8">
          <button
            className="rounded-md p-2 text-muted-foreground hover:text-foreground lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="size-5" />
          </button>
          <div className="hidden items-center gap-2 font-mono text-xs text-muted-foreground lg:flex">
            <span>acme-production</span>
            <span>/</span>
            <span className="text-foreground">overview</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="hidden items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs text-muted-foreground hover:text-foreground sm:flex">
              <Search className="size-3.5" />
              Search{" "}
              <kbd className="rounded border border-border px-1.5 font-mono text-[10px]">
                ⌘K
              </kbd>
            </button>
            <button
              className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Notifications"
            >
              <Bell className="size-4" />
            </button>
            <span className="flex size-8 items-center justify-center rounded-full bg-primary/20 text-xs font-semibold text-primary lg:hidden">
              MK
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-360 px-5 py-8 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                All systems operational
              </div>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Good morning, Maya
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Here&apos;s what&apos;s happening across your background jobs.
              </p>
            </div>

            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_20px_var(--glow)] hover:brightness-110">
              <Plus className="size-4" />
              Enqueue job
            </button>

            <div className="mt-4 rounded-xl border border-border bg-card p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">API Key</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Generate a key to connect your application to QueuePilot
                  </p>
                </div>

                <button
                  onClick={generateApiKey}
                  disabled={apiKeyLoading}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
                >
                  {apiKeyLoading ? "Generating..." : "Generate Key"}
                </button>
              </div>

              {apiKey && (
                <div className="mt-4 rounded-lg border border-border bg-background p-3">
                  <p className="mb-2 text-xs text-muted-foreground">
                    Your API key
                  </p>

                  <code className="break-all font-mono text-xs text-primary">
                    {apiKey}
                  </code>
                </div>
              )}
            </div>
          </div>
          <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Queued", "1,284", "+12.4%", "ListTodo", "text-primary"],
              ["Processing", "24", "-3.1%", "Play", "text-cyan-300"],
              [
                "Succeeded",
                "98.7%",
                "+0.8%",
                "CheckCircle2",
                "text-emerald-400",
              ],
              ["Failed", "17", "-18.2%", "XCircle", "text-red-400"],
            ].map(([label, value, trend, icon, color]) => {
              const I = { ListTodo, Play, CheckCircle2, XCircle }[
                icon as "ListTodo"
              ];
              return (
                <div
                  key={label}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {label}
                    </span>
                    <I className={`size-4 ${color}`} />
                  </div>
                  <div className="mt-5 flex items-end justify-between">
                    <span className="font-mono text-3xl font-medium tracking-tight">
                      {value}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${label === "Failed" ? "text-emerald-400" : "text-muted-foreground"}`}
                    >
                      {trend}
                    </span>
                  </div>
                </div>
              );
            })}
          </section>
          <div className="mt-6 grid gap-6 xl:grid-cols-[1.55fr_1fr]">
            <section className="flex min-h-0 min-w-0 flex-col rounded-xl border border-border bg-card xl:max-h-107.5">
              <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-4">
                <div>
                  <h2 className="font-semibold">Recent jobs</h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Latest activity across all queues
                  </p>
                </div>
                <button className="text-xs font-medium text-primary hover:text-primary/80">
                  View all
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto overflow-x-auto scrollbar-thin">
                <table className="w-full min-w-155 text-left text-sm">
                  <thead className="sticky top-0 z-10 border-b border-border bg-card text-[10px] uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-5 py-3 font-medium">Job</th>
                      <th className="px-3 py-3 font-medium">Status</th>
                      <th className="px-3 py-3 font-medium">Attempts</th>
                      <th className="px-3 py-3 font-medium">Duration</th>
                      <th className="px-5 py-3 font-medium">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map(([job, status, attempts, duration, created]) => (
                      <tr
                        key={job}
                        className="border-b border-border/70 last:border-0 hover:bg-muted/40"
                      >
                        <td className="px-5 py-4 font-mono text-xs text-foreground">
                          {job}
                        </td>
                        <td className="px-3 py-4">
                          <Status value={status} />
                        </td>
                        <td className="px-3 py-4 font-mono text-xs text-muted-foreground">
                          {attempts}
                        </td>
                        <td className="px-3 py-4 font-mono text-xs text-muted-foreground">
                          {duration}
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-muted-foreground">
                          {created}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section className="flex min-h-0 flex-col rounded-xl border border-border bg-card xl:max-h-107.5">
              <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-4">
                <div>
                  <h2 className="font-semibold">Queue health</h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Processing performance
                  </p>
                </div>
                <BarChart3 className="size-4 text-muted-foreground" />
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
                <div className="flex flex-col gap-5 p-5">
                  {queues.map(([name, status, rate, progress]) => (
                    <div key={name}>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{name}</span>
                        <Status value={status} />
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full ${status === "Degraded" ? "bg-amber-300" : "bg-primary"}`}
                            style={{ width: progress }}
                          />
                        </div>
                        <span className="w-20 text-right font-mono text-[10px] text-muted-foreground">
                          {rate}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <section className="flex min-h-0 flex-col rounded-xl border border-border bg-card lg:max-h-82.5">
              <div className="shrink-0 border-b border-border px-5 py-4">
                <h2 className="font-semibold">Recent activity</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Events from your workspace
                </p>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
                <div className="flex flex-col gap-5 p-5">
                  {[
                    [
                      "Job completed",
                      "send-invoice completed successfully",
                      "2 min ago",
                      "Check",
                    ],
                    [
                      "Retry scheduled",
                      "webhook-delivery retrying in 30 seconds",
                      "6 min ago",
                      "Timer",
                    ],
                    [
                      "Worker connected",
                      "worker-03 connected",
                      "12 min ago",
                      "Server",
                    ],
                  ].map(([title, detail, time, icon]) => {
                    const I = { Check, Timer, Server }[icon as "Check"];
                    return (
                      <div key={title} className="flex gap-3">
                        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-primary">
                          <I className="size-3.5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-medium">{title}</p>
                            <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                              {time}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-xs text-muted-foreground">
                            {detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
            <section className="relative overflow-hidden rounded-xl border border-primary/20 bg-primary/5 p-6">
              <div className="absolute -right-10 -top-10 size-40 rounded-full bg-primary/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                  <ShieldCheck className="size-3.5" />
                  Reliability report
                </div>
                <h2 className="mt-5 max-w-sm text-2xl font-semibold tracking-tight">
                  Your workflows are running smoothly.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                  QueuePilot automatically retries transient failures and keeps
                  every job observable from enqueue to completion.
                </p>
                <div className="mt-6 flex items-center gap-6">
                  <div>
                    <p className="font-mono text-2xl text-foreground">99.98%</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      30-day uptime
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl text-foreground">42ms</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      p95 latency
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
