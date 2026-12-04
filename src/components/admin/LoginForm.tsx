"use client";

import Image from "next/image";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { browser } from "react-dom";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LoaderCircle, Lock } from "lucide-react";
import { getSession, login, loginErrorMessage } from "@/lib/adminAuth";

export default function LoginForm() {
  use(browser("The admin session is stored in localStorage."));
  const router = useRouter();
  const [alreadyIn] = useState(() => getSession() !== null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (alreadyIn) router.replace("/admin");
  }, [alreadyIn, router]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      await login(email, password);
      router.replace("/admin");
    } catch (err) {
      setError(loginErrorMessage(err));
      setPending(false);
    }
  }

  if (alreadyIn) return null;

  return (
    <main className="dot-bg flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <Link href="/" className="mx-auto mb-8 flex w-fit items-center gap-3">
          <Image src="/brand/iron-addicts-logo-on-light.svg" alt="Iron Addicts" width={633} height={290} priority className="h-16 w-auto" />
        </Link>

        <form
          onSubmit={onSubmit}
          className="rounded-[28px] border border-line bg-card p-6 shadow-[0_30px_60px_-30px_rgba(17,17,17,0.25)] sm:p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white">
              <Lock className="h-4 w-4" />
            </span>
            <div>
              <h1 className="font-display text-lg font-semibold leading-tight">Admin login</h1>
              <p className="text-sm text-muted">Manage the gym&apos;s gallery</p>
            </div>
          </div>

          <label className="mb-4 block">
            <span className="mb-1.5 block text-sm font-medium">Email</span>
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition focus:border-ink focus:ring-2 focus:ring-ink/10"
            />
          </label>

          <label className="mb-2 block">
            <span className="mb-1.5 block text-sm font-medium">Password</span>
            <span className="relative block">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                maxLength={72}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-line bg-white py-3 pl-4 pr-12 text-[15px] outline-none transition focus:border-ink focus:ring-2 focus:ring-ink/10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-1 flex w-10 items-center justify-center text-muted hover:text-ink"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </span>
          </label>

          <p role="alert" aria-live="polite" className="min-h-6 py-1 text-sm text-red">
            {error}
          </p>

          <button
            type="submit"
            disabled={pending}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-[15px] font-medium text-white transition active:scale-[0.98] disabled:opacity-60"
          >
            {pending && <LoaderCircle className="h-4 w-4 animate-spin" />}
            {pending ? "Logging in…" : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          <Link href="/" className="underline-offset-4 hover:text-ink hover:underline">
            ← Back to website
          </Link>
        </p>
      </div>
    </main>
  );
}
