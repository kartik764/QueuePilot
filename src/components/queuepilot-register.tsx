"use client";

import { FormEvent, useState } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  GitBranch,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import Link from "next/link";

function QueueLogo() {
  return (
    <div className="flex items-center gap-2.5" aria-label="QueuePilot home">
      <span className="relative flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_24px_var(--glow)]">
        <span className="absolute h-4 w-4 rounded-[5px] border-2 border-current" />
        <span className="absolute size-1.5 rounded-full bg-current" />
      </span>
      <span className="font-mono text-base font-semibold tracking-tight text-foreground">
        queuepilot
      </span>
    </div>
  );
}

function PasswordField({
  id,
  label,
  autoComplete,
  visible,
  onToggle,
}: {
  id: string;
  label: string;
  autoComplete: string;
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <LockKeyhole
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={label}
          required
          minLength={8}
          className="h-11 w-full rounded-lg border border-input bg-background/70 pl-10 pr-11 text-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={
            visible
              ? `Hide ${label.toLowerCase()}`
              : `Show ${label.toLowerCase()}`
          }
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
    </div>
  );
}

export default function QueuePilotRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError(" ");

    const formData = new FormData(event.currentTarget);

    const username = formData.get("username") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirm-password") as string;

    if (password !== confirmPassword) {
      setError("Password do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: username,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Registration failed");
        return;
      }

      window.location.href = "/login";
    } catch (error) {
      setError("Unable to connect to QueuePilot server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-shell relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-10 text-foreground sm:px-8">
      <div className="login-grid absolute inset-0" aria-hidden="true" />
      <div
        className="login-glow absolute left-1/2 top-1/2 size-136 -translate-x-1/2 -translate-y-1/2 rounded-full"
        aria-hidden="true"
      />

      <a
        href="#top"
        className="absolute left-5 top-6 inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground sm:left-8 sm:top-8"
      >
        <ArrowLeft className="size-3.5" /> Back to QueuePilot
      </a>

      <section
        className="relative my-8 w-full max-w-md rounded-2xl border border-border/80 bg-card/85 p-6 shadow-2xl shadow-primary/10 backdrop-blur-xl sm:p-9"
        aria-labelledby="register-title"
      >
        <div className="flex flex-col items-center text-center">
          <QueueLogo />
          <p className="section-kicker mt-8">Create your account</p>
          <h1
            id="register-title"
            className="mt-3 text-3xl font-semibold tracking-[-0.045em]"
          >
            Start building with QueuePilot
          </h1>
          <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
            Create your account and start building reliable background
            workflows.
          </p>
        </div>

        <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label htmlFor="username" className="text-sm font-medium">
              Username
            </label>
            <div className="relative">
              <UserRound
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="your-handle"
                required
                className="h-11 w-full rounded-lg border border-input bg-background/70 pl-10 pr-3 text-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
                className="h-11 w-full rounded-lg border border-input bg-background/70 pl-10 pr-3 text-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <PasswordField
            id="password"
            label="Password"
            autoComplete="new-password"
            visible={showPassword}
            onToggle={() => setShowPassword(!showPassword)}
          />
          <p className="-mt-3 text-xs text-muted-foreground">
            At least 8 characters
          </p>
          <PasswordField
            id="confirm-password"
            label="Confirm password"
            autoComplete="new-password"
            visible={showConfirmPassword}
            onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
          />

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_var(--glow)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <div className="my-7 flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground/70">
          <span className="h-px flex-1 bg-border" />
          <span>Or</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background/60 px-4 text-sm font-semibold transition hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <GitBranch className="size-4" /> Continue with GitHub
        </button>
        <p className="mt-7 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:text-primary/80"
          >
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}
