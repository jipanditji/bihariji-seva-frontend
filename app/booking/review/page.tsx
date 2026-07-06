'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import BookingStepper from '../../../components/BookingStepper';
import { useBooking } from '../../../lib/bookingStore';
import { createBooking } from '../../../lib/api';
import { trackBookingCreated } from '../../../lib/analytics';

export default function ReviewStep() {
  const router = useRouter();
  const { draft, update } = useBooking();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!draft.deliveryAddress) router.replace('/booking/prasad');
  }, [draft.deliveryAddress, router]);

  async function handleConfirm() {
    setSubmitting(true);
    setError('');
    try {
      const res = await createBooking({
        customer: { name: draft.customerName!, phone: draft.customerPhone!, email: draft.customerEmail },
        sevaPackageCode: draft.sevaPackageCode!,
        sankalp: { devoteeName: draft.devoteeName!, gotra: draft.gotra, wish: draft.wish },
        delivery: {
          address: draft.deliveryAddress,
          city: draft.deliveryCity,
          state: draft.deliveryState,
          pincode: draft.deliveryPincode,
          phone: draft.customerPhone,
        },
      });
      update({ bookingId: res.bookingId, bookingRef: res.bookingRef });
      trackBookingCreated({ bookingRef: res.bookingRef, valueInr: draft.priceInr });
      router.push('/booking/payment');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const row = (label: string, value?: string) => (
    <div className="flex justify-between border-b border-peacock/10 py-2 text-sm">
      <span className="text-peacock/60">{label}</span>
      <span className="text-right font-medium text-peacock">{value || '—'}</span>
    </div>
  );

  return (
    <div>
      <BookingStepper currentPath="/booking/review" />
      <div className="mx-auto max-w-2xl px-6 pb-16 sm:px-10">
        <h1 className="font-display text-3xl font-semibold text-peacock">Review your booking</h1>
        <p className="mt-2 text-peacock/70">Check everything below before proceeding to payment.</p>

        <div className="mt-8 rounded-xl border border-peacock/10 bg-white/60 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wide text-peacock/50">Seva</h2>
          {row('Package', draft.sevaPackageName)}
          {row('Amount', draft.priceInr ? `₹${draft.priceInr.toLocaleString('en-IN')}` : undefined)}

          <h2 className="mt-5 font-mono text-xs uppercase tracking-wide text-peacock/50">Sankalp</h2>
          {row('Devotee name', draft.devoteeName)}
          {row('Gotra', draft.gotra)}
          {row('Wish', draft.wish)}

          <h2 className="mt-5 font-mono text-xs uppercase tracking-wide text-peacock/50">Contact</h2>
          {row('Name', draft.customerName)}
          {row('Mobile', draft.customerPhone)}
          {row('Email', draft.customerEmail)}

          <h2 className="mt-5 font-mono text-xs uppercase tracking-wide text-peacock/50">Prasad delivery</h2>
          {row('Address', draft.deliveryAddress)}
          {row('City / State', `${draft.deliveryCity || ''}${draft.deliveryState ? ', ' + draft.deliveryState : ''}`)}
          {row('PIN code', draft.deliveryPincode)}
        </div>

        {error && <p className="mt-4 text-sm text-maroon">{error}</p>}

        <button
          type="button"
          onClick={handleConfirm}
          disabled={submitting}
          className="mt-8 w-full rounded-full bg-gold px-7 py-3 font-semibold text-peacock transition disabled:opacity-50"
        >
          {submitting ? 'Confirming booking…' : 'Confirm & proceed to payment'}
        </button>
      </div>
    </div>
  );
}
