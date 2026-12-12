'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, MapPin, RefreshCw, Trash2 } from 'lucide-react';

interface LocationCheckIn {
  id: string;
  latitude: number;
  longitude: number;
  ipAddress: string;
  createdAt: string;
}

export function LocationTestPanel() {
  const [checkIns, setCheckIns] = useState<LocationCheckIn[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function loadCheckIns() {
    try {
      const response = await fetch('/api/location-checkins', { cache: 'no-store' });
      const data = (await response.json()) as LocationCheckIn[] | { error?: string };
      if (!response.ok || !Array.isArray(data)) {
        throw new Error('Could not load saved check-ins. Check DATABASE_URL and MongoDB availability.');
      }
      setCheckIns(data);
      setSelectedId((current) => (data.some((checkIn) => checkIn.id === current) ? current : data[0]?.id ?? null));
      setMessage(data.length === 0 ? 'No test check-ins saved yet.' : 'Saved check-ins loaded.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not load saved check-ins.');
    }
  }

  useEffect(() => {
    void loadCheckIns();
  }, []);

  async function clearCheckIns() {
    if (!window.confirm('Delete all saved location test records?')) return;

    setBusy(true);
    try {
      const response = await fetch('/api/location-checkins', { method: 'DELETE' });
      if (!response.ok) throw new Error('Could not clear saved check-ins.');
      setCheckIns([]);
      setSelectedId(null);
      setMessage('All test check-ins were deleted.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not clear saved check-ins.');
    } finally {
      setBusy(false);
    }
  }

  const selected = checkIns.find((checkIn) => checkIn.id === selectedId);
  const mapUrl = selected
    ? `https://www.google.com/maps?q=${selected.latitude},${selected.longitude}&z=17&output=embed`
    : null;

  return (
    <section aria-labelledby="location-test-title" className="px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="location-test-title" className="font-display-bn text-xl font-bold text-ink-primary">
              Location check-ins
            </h2>
            <p className="mt-1 text-sm text-ink-muted">{checkIns.length} saved records</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void loadCheckIns()}
              disabled={busy}
              aria-label="Refresh saved check-ins"
              title="Refresh saved check-ins"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-rose-200 bg-white px-3 text-ink-primary hover:bg-rose-50 disabled:opacity-50"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => void clearCheckIns()}
              disabled={busy || checkIns.length === 0}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-rose-200 bg-white px-3 text-sm text-ink-primary hover:bg-rose-50 disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Clear records
            </button>
          </div>
        </div>

        <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-ink-muted">
          {message}
        </p>

        {selected && mapUrl ? (
          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(16rem,1fr)]">
            <iframe
              title={`Google Map for check-in at ${selected.latitude.toFixed(5)}, ${selected.longitude.toFixed(5)}`}
              src={mapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0 bg-rose-50"
            />
            <ol className="max-h-72 space-y-2 overflow-y-auto" aria-label="Saved location check-ins">
              {checkIns.map((checkIn) => {
                const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${checkIn.latitude},${checkIn.longitude}`)}`;
                return (
                  <li key={checkIn.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(checkIn.id)}
                      className={`w-full rounded-md border px-3 py-2 text-left text-sm ${selectedId === checkIn.id ? 'border-rose-brand bg-rose-50' : 'border-rose-100 bg-white'}`}
                    >
                      <span className="block font-semibold text-ink-primary">
                        {checkIn.latitude.toFixed(5)}, {checkIn.longitude.toFixed(5)}
                      </span>
                      <span className="mt-1 block text-ink-muted">IP: {checkIn.ipAddress}</span>
                      <span className="mt-1 block text-xs text-ink-muted">{checkIn.createdAt.slice(0, 16).replace('T', ' ')}</span>
                    </button>
                    <a
                      href={mapsLink}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 px-3 text-xs font-medium text-crimson-deep underline"
                    >
                      Open in Google Maps <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        ) : (
          <p className="mt-5 border border-rose-100 bg-white px-4 py-6 text-sm text-ink-muted">
            {checkIns.length === 0 ? 'No location check-ins have been shared.' : 'Select a check-in to view it on the map.'}
          </p>
        )}
      </div>
    </section>
  );
}