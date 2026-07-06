declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

type BookingEventPayload = {
  bookingRef?: string;
  sevaPackageCode?: string;
  valueInr?: number;
};

/** Fires on package selection — top of the booking funnel. */
export function trackBeginBooking(payload: BookingEventPayload) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'begin_checkout', {
    items: [{ item_id: payload.sevaPackageCode }],
    value: payload.valueInr,
    currency: 'INR',
  });
  window.fbq?.('track', 'InitiateCheckout', {
    value: payload.valueInr,
    currency: 'INR',
    content_ids: [payload.sevaPackageCode],
  });
}

/** Fires once the booking record is created (before payment). */
export function trackBookingCreated(payload: BookingEventPayload) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'add_payment_info', {
    transaction_id: payload.bookingRef,
    value: payload.valueInr,
    currency: 'INR',
  });
}

/** Fires on the confirmation page once payment is verified. */
export function trackPurchase(payload: BookingEventPayload) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'purchase', {
    transaction_id: payload.bookingRef,
    value: payload.valueInr,
    currency: 'INR',
  });
  window.fbq?.('track', 'Purchase', {
    value: payload.valueInr,
    currency: 'INR',
    content_ids: [payload.sevaPackageCode],
  });
}
