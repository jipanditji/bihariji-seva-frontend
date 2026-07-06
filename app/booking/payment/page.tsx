'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Script from 'next/script';
import BookingStepper from '../../../components/BookingStepper';
import { useBooking } from '../../../lib/bookingStore';
import { createPaymentOrder, sendClientCallback } from '../../../lib/api';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export default function PaymentStep() {
  const router = useRouter();
  const { draft } = useBooking();
  const [status, setStatus] = useState<'idle' | 'starting' | 'awaiting_bank' | 'verifying' | 'error'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!draft.bookingId) router.replace('/booking/review');
  }, [draft.bookingId, router]);

  async function startPayment() {
    setStatus('starting');
    setError('');
    try {
      const order = await createPaymentOrder(draft.bookingId!);

      if (!window.Razorpay) {
        throw new Error('Payment gateway did not load. Check your connection and try again.');
      }

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: 'Bihariji Peraashrit',
        description: `Seva booking ${order.bookingRef}`,
        prefill: {
          name: draft.customerName,
          contact: draft.customerPhone,
          email: draft.customerEmail,
        },
        theme: { color: '#C79A3D' },
        handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          setStatus('verifying');
          try {
            await sendClientCallback({
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
            });
            // Final confirmation comes from the server-side webhook; the confirmation
            // page polls the booking status rather than trusting this callback alone.
            router.push(`/booking/confirmation/${order.bookingRef}`);
          } catch (err) {
            setStatus('error');
            setError('We could not verify your payment automatically. If money was deducted, contact us on WhatsApp with your booking ref.');
          }
        },
        modal: {
          ondismiss: () => setStatus('idle'),
        },
      });

      setStatus('awaiting_bank');
      rzp.open();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Could not start payment. Please try again.');
    }
  }

  return (
    <div>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <BookingStepper currentPath="/booking/payment" />
      <div className="mx-auto max-w-md px-6 pb-16 text-center sm:px-10">
        <h1 className="font-display text-3xl font-semibold text-peacock">Payment</h1>
        <p className="mt-2 text-peacock/70">
          Booking ref <span className="font-mono text-maroon">{draft.bookingRef}</span> — pay securely to
          confirm your seva.
        </p>

        <div className="mt-8 rounded-xl border border-peacock/10 bg-white/60 p-6">
          <p className="font-mono text-2xl text-peacock">₹{draft.priceInr?.toLocaleString('en-IN')}</p>
          <p className="mt-1 text-sm text-peacock/60">{draft.sevaPackageName}</p>
        </div>

        {error && <p className="mt-4 text-sm text-maroon">{error}</p>}

        <button
          type="button"
          onClick={startPayment}
          disabled={status === 'starting' || status === 'verifying'}
          className="mt-8 w-full rounded-full bg-gold px-7 py-3 font-semibold text-peacock transition disabled:opacity-50"
        >
          {status === 'verifying' ? 'Verifying payment…' : status === 'starting' ? 'Opening secure checkout…' : 'Pay now'}
        </button>

        <p className="mt-4 text-xs text-peacock/50">Payments are processed by Razorpay. We never see your card or bank details.</p>
      </div>
    </div>
  );
}
