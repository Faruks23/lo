'use client';

import { useState, type FormEvent } from 'react';
import { LockKeyhole } from 'lucide-react';

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage('');

    try {
      const response = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Sign-in failed.');
      window.location.reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Sign-in failed.');
      setPending(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-blush-50 px-4 py-10">
      <section className="w-full max-w-sm border border-rose-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-2 text-crimson-deep">
          <LockKeyhole className="h-5 w-5" aria-hidden="true" />
          <p className="text-sm font-semibold uppercase">Admin sign-in</p>
        </div>
        <h1 className="mt-3 font-display-bn text-2xl font-bold text-ink-primary">Private dashboard</h1>

        {!configured ? (
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Admin sign-in is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET in the project-root .env.local.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-ink-primary">
              Email
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-md border border-rose-200 px-3 outline-none focus:border-rose-brand focus:ring-2 focus:ring-rose-200"
              />
            </label>
            <label className="block text-sm font-medium text-ink-primary">
              Password
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-md border border-rose-200 px-3 outline-none focus:border-rose-brand focus:ring-2 focus:ring-rose-200"
              />
            </label>
            <button
              type="submit"
              disabled={pending}
              className="min-h-11 w-full rounded-md bg-rose-brand px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-deep disabled:opacity-60"
            >
              {pending ? 'Signing in...' : 'Sign in'}
            </button>
            <p role="status" aria-live="polite" className="min-h-5 text-sm text-crimson-deep">
              {message}
            </p>
          </form>
        )}
      </section>
    </main>
  );
}