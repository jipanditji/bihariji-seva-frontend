'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import BookingStepper from '../../../components/BookingStepper';
import { useBooking } from '../../../lib/bookingStore';

export default function PrasadStep() {
  const router = useRouter();
  const { draft, update } = useBooking();
  const [error, setError] = useState('');

  useEffect(() => {
    if (!draft.devoteeName) router.replace('/booking/sankalp');
  }, [draft.devoteeName, router]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft.deliveryAddress || !draft.deliveryCity || !draft.deliveryPincode) {
      setError('Please fill in the full delivery address for your prasad.');
      return;
    }
    if (!/^\d{6}$/.test(draft.deliveryPincode)) {
      setError('Enter a valid 6-digit PIN code.');
      return;
    }
    setError('');
    router.push('/booking/review');
  }

  return (
    <div>
      <BookingStepper currentPath="/booking/prasad" />
      <div className="mx-auto max-w-2xl px-6 pb-16 sm:px-10">
        <h1 className="font-display text-3xl font-semibold text-peacock">Prasad delivery address</h1>
        <p className="mt-2 text-peacock/70">Your prasad will be packed and dispatched to this address.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block text-sm text-peacock/80">
            Address line
            <textarea
              required
              rows={2}
              value={draft.deliveryAddress || ''}
              onChange={(e) => update({ deliveryAddress: e.target.value })}
              className="mt-1 w-full rounded-lg border border-peacock/20 px-4 py-3 focus:border-gold focus:outline-none"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-peacock/80">
              City
              <input
                required
                type="text"
                value={draft.deliveryCity || ''}
                onChange={(e) => update({ deliveryCity: e.target.value })}
                className="mt-1 w-full rounded-lg border border-peacock/20 px-4 py-3 focus:border-gold focus:outline-none"
              />
            </label>
            <label className="block text-sm text-peacock/80">
              State
              <input
                required
                type="text"
                value={draft.deliveryState || ''}
                onChange={(e) => update({ deliveryState: e.target.value })}
                className="mt-1 w-full rounded-lg border border-peacock/20 px-4 py-3 focus:border-gold focus:outline-none"
              />
            </label>
          </div>
          <label className="block text-sm text-peacock/80">
            PIN code
            <input
              required
              type="text"
              inputMode="numeric"
              value={draft.deliveryPincode || ''}
              onChange={(e) => update({ deliveryPincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
              className="mt-1 w-full max-w-[160px] rounded-lg border border-peacock/20 px-4 py-3 focus:border-gold focus:outline-none"
            />
          </label>

          {error && <p className="text-sm text-maroon">{error}</p>}

          <button type="submit" className="w-full rounded-full bg-gold px-7 py-3 font-semibold text-peacock transition hover:brightness-110">
            Continue to Review
          </button>
        </form>
      </div>
    </div>
  );
}
