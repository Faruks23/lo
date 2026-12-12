'use client';

import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { LocationTestPanel } from '@/components/sections/LocationTestPanel';

export function AdminDashboard() {
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);

  async function signOut() {
    setPending(true);
    const response = await fetch('/api/admin/session', { method: 'DELETE' });
    if (response.ok) {
      window.location.assign('/admin');
    } else {
      setMessage('Could not sign out. Please try again.');
      setPending(false);
    }
  }

  return (
    <main className="min-h-dvh bg-blush-50 text-ink-primary">
      <header className="flex items-center justify-between border-b border-rose-200 bg-white px-4 py-4 sm:px-8">
        <div>
          <p className="text-xs font-semibold uppercase text-crimson-deep">Admin</p>
          <h1 className="font-display-bn text-xl font-bold">Location dashboard</h1>
        </div>
        <button
          type="button"
          onClick={signOut}
          disabled={pending}
          className="inline-flex min-h-10 items-center gap-2 rounded-md border border-rose-200 px-3 text-sm hover:bg-rose-50 disabled:opacity-60"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign out
        </button>
      </header>
      <p role="status" aria-live="polite" className="sr-only">{message}</p>
      <LocationTestPanel />
    </main>
  );
}