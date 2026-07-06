'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import BookingStepper from '../../../components/BookingStepper';
import { useBooking } from '../../../lib/bookingStore';

export default function SankalpStep() {
  const router = useRouter();
  const { draft, update } = useBooking();
  const [error, setError] = useState('');

  useEffect(() => {
    if (!draft.sevaPackageCode) router.replace('/booking/package');
  }, [draft.sevaPackageCode, router]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft.customerName || !draft.customerPhone || !draft.devoteeName) {
      setError('Please fill in your name, mobile number, and the devotee name for sankalp.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(draft.customerPhone)) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError('');
    router.push('/booking/prasad');
  }

  return (
    <div>
      <BookingStepper currentPath="/booking/sankalp" />
      <div className="mx-auto max-w-2xl px-6 pb-16 sm:px-10">
        <h1 className="font-display text-3xl font-semibold text-peacock">Your Sankalp</h1>
        <p className="mt-2 text-peacock/70">
          This is read out during the seva — write the name and wish exactly as you&apos;d like it offered.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <fieldset className="space-y-4 rounded-xl border border-peacock/10 bg-white/50 p-5">
            <legend className="mb-1 font-mono text-xs uppercase tracking-wide text-peacock/60">Your contact details</legend>
            <label className="block text-sm text-peacock/80">
              Your name
              <input
                required
                type="text"
                value={draft.customerName || ''}
                onChange={(e) => update({ customerName: e.target.value })}
                className="mt-1 w-full rounded-lg border border-peacock/20 px-4 py-3 focus:border-gold focus:outline-none"
              />
            </label>
            <label className="block text-sm text-peacock/80">
              Mobile number
              <input
                required
                type="tel"
                value={draft.customerPhone || ''}
                onChange={(e) => update({ customerPhone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                className="mt-1 w-full rounded-lg border border-peacock/20 px-4 py-3 focus:border-gold focus:outline-none"
              />
            </label>
            <label className="block text-sm text-peacock/80">
              Email (optional)
              <input
                type="email"
                value={draft.customerEmail || ''}
                onChange={(e) => update({ customerEmail: e.target.value })}
                className="mt-1 w-full rounded-lg border border-peacock/20 px-4 py-3 focus:border-gold focus:outline-none"
              />
            </label>
          </fieldset>

          <fieldset className="space-y-4 rounded-xl border border-maroon/20 bg-maroon/5 p-5">
            <legend className="mb-1 font-mono text-xs uppercase tracking-wide text-maroon">Sankalp details</legend>
            <label className="block text-sm text-peacock/80">
              Devotee name (for whom the seva is offered)
              <input
                required
                type="text"
                value={draft.devoteeName || ''}
                onChange={(e) => update({ devoteeName: e.target.value })}
                className="mt-1 w-full rounded-lg border border-peacock/20 px-4 py-3 focus:border-gold focus:outline-none"
              />
            </label>
            <label className="block text-sm text-peacock/80">
              Gotra (optional)
              <input
                type="text"
                value={draft.gotra || ''}
                onChange={(e) => update({ gotra: e.target.value })}
                className="mt-1 w-full rounded-lg border border-peacock/20 px-4 py-3 focus:border-gold focus:outline-none"
              />
            </label>
            <label className="block text-sm text-peacock/80">
              Your wish (Manokamna)
              <textarea
                rows={3}
                maxLength={1000}
                value={draft.wish || ''}
                onChange={(e) => update({ wish: e.target.value })}
                className="mt-1 w-full rounded-lg border border-peacock/20 px-4 py-3 focus:border-gold focus:outline-none"
              />
            </label>
          </fieldset>

          {error && <p className="text-sm text-maroon">{error}</p>}

          <button type="submit" className="w-full rounded-full bg-gold px-7 py-3 font-semibold text-peacock transition hover:brightness-110">
            Continue to Prasad delivery
          </button>
        </form>
      </div>
    </div>
  );
}
