'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';

interface LocationShareFormProps {
  onContinue: () => void;
}

export function LocationShareForm({ onContinue }: LocationShareFormProps) {
  const [consented, setConsented] = useState(true);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');

  function shareLocation() {
    if (!consented) return;
    if (!navigator.geolocation) {
      setMessage('Location permission is not available in this browser.');
      return;
    }

    setPending(true);
    setMessage('Waiting for Surprise...');
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const response = await fetch('/api/location-checkins', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ consent: true, latitude: coords.latitude, longitude: coords.longitude }),
          });
          const result = (await response.json()) as { error?: string };
          if (!response.ok) throw new Error(result.error ?? 'Could not save this check-in.');
          onContinue();
        } catch (error) {
          setMessage(error instanceof Error ? error.message : 'Could not save this check-in.');
        } finally {
          setPending(false);
        }
      },
      (error) => {
        setMessage(error.message || 'Location permission was not granted.');
        setPending(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  }

  return (
    <main aria-labelledby="location-share-title" className="flex min-h-dvh items-center justify-center bg-blush-50 px-4 py-10">
      <section className="w-full max-w-xl border border-rose-200 bg-white p-6 shadow-sm sm:p-9">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-rose-brand" aria-hidden="true" />
          <h2 id="location-share-title" className="font-display-bn text-xl font-bold text-ink-primary">
            Md Faruk & Sefa
          </h2>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
          I love you Sefa , <br />
          I love you Sefa , <br />
          I love you Sefa , <br />
          I love you Sefa , <br />
          I love you Sefa , <br />
          I love you Sefa , <br />
          I love you Sefa , <br />
          
          
        </p>
        <label className="mt-4 flex max-w-3xl items-start gap-3 text-sm text-ink-primary">
          <input
            type="checkbox"
            checked={consented}
            onChange={(event) => setConsented(event.target.checked)}
            className="mt-1 h-4 w-4 accent-rose-600"
          />
          <span>He Love</span>
        </label>
        <button
          type="button"
          onClick={shareLocation}
          disabled={!consented || pending}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-rose-brand px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-deep disabled:cursor-not-allowed disabled:opacity-50"
        >
          <MapPin className="h-4 w-4" aria-hidden="true" />
          {pending ? 'Thanks...' : 'Take Love'}
        </button>
       
        <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-ink-muted">{message}</p>
      </section>
    </main>
  );
}