'use client';

import React, { createContext, useContext, useMemo, useState } from 'react';

export type BookingDraft = {
  sevaPackageCode?: string;
  sevaPackageName?: string;
  priceInr?: number;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  devoteeName?: string;
  gotra?: string;
  wish?: string;
  deliveryAddress?: string;
  deliveryCity?: string;
  deliveryState?: string;
  deliveryPincode?: string;
  bookingId?: string;
  bookingRef?: string;
};

type BookingContextValue = {
  draft: BookingDraft;
  update: (patch: Partial<BookingDraft>) => void;
  reset: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>({});

  const value = useMemo(
    () => ({
      draft,
      update: (patch: Partial<BookingDraft>) => setDraft((prev) => ({ ...prev, ...patch })),
      reset: () => setDraft({}),
    }),
    [draft],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
