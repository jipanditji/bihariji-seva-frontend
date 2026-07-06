'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { getBookingByRef } from '../../../../lib/api';
import { trackPurchase } from '../../../../lib/analytics';

type BookingStatus = 'pending_payment' | 'confirmed' | 'failed' | 'cancelled' | 'refunded';

type BookingFull = {
  status: BookingStatus;
  booking_ref: string;
  amount_paise: number;
  seva_package?: { name: string };
};

const POLL_INTERVAL_MS = 3000;
const MAX_POLL_ATTEMPTS = 20; // ~1 minute of polling before we ask the person to wait longer

export default function ConfirmationPage() {
  const params = useParams<{ bookingRef: string }>();
  const [booking, setBooking] = useState<BookingFull | null>(null);
  const [attempts, setAttempts] = useState(0);
  const trackedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function poll() {
      try {
        const result = (await getBookingByRef(params.bookingRef)) as BookingFull;
        if (cancelled) return;
        setBooking(result);
        if (result.status === 'confirmed' && !trackedRef.current) {
          trackedRef.current = true;
          trackPurchase({ bookingRef: result.booking_ref, valueInr: result.amount_paise / 100 });
        }
      } catch {
        // transient — the polling loop below will retry
      }
    }

    poll();
    const interval = setInterval(() => {
      setAttempts((a) => a + 1);
      poll();
    }, POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [params.bookingRef]);

  const status = booking?.status;
  const view: 'confirmed' | 'failed' | 'waiting' | 'stuck' =
    status === 'confirmed'
      ? 'confirmed'
      : status === 'failed'
        ? 'failed'
        : attempts < MAX_POLL_ATTEMPTS
          ? 'waiting'
          : 'stuck';

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center">
      {view === 'confirmed' && (
        <>
          <h1 className="font-display text-3xl font-semibold text-tulsi">Your seva is confirmed 🙏</h1>
          <p className="mt-3 text-peacock/75">
            Booking ref <span className="font-mono text-maroon">{booking?.booking_ref}</span>. Your Sankalp
            will be offered, and prasad will be dispatched to your address shortly.
          </p>
          <p className="mt-2 text-sm text-peacock/60">
            A receipt has been generated — we&apos;ll share it on WhatsApp along with delivery updates.
          </p>
        </>
      )}

      {view === 'waiting' && (
        <>
          <h1 className="font-display text-2xl font-semibold text-peacock">Verifying your payment…</h1>
          <p className="mt-3 text-peacock/70">This usually takes a few seconds. Please don&apos;t close this page.</p>
        </>
      )}

      {view === 'failed' && (
        <>
          <h1 className="font-display text-2xl font-semibold text-maroon">Payment did not go through</h1>
          <p className="mt-3 text-peacock/70">
            No amount was confirmed as received for this booking. You can retry payment, or reach us on
            WhatsApp with booking ref <span className="font-mono">{booking?.booking_ref}</span> if you
            believe this is a mistake.
          </p>
        </>
      )}

      {view === 'stuck' && (
        <>
          <h1 className="font-display text-2xl font-semibold text-peacock">Still confirming…</h1>
          <p className="mt-3 text-peacock/70">
            This is taking longer than usual. Message us on WhatsApp with booking ref{' '}
            <span className="font-mono">{params.bookingRef}</span> and we&apos;ll confirm manually.
          </p>
        </>
      )}
    </div>
  );
}
