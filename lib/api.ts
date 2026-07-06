const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export type CreateBookingPayload = {
  customer: { name: string; phone: string; email?: string };
  sevaPackageCode: string;
  sankalp: { devoteeName: string; gotra?: string; wish?: string };
  delivery?: { name?: string; address?: string; city?: string; state?: string; pincode?: string; phone?: string };
  notes?: string;
};

export type CreateBookingResponse = {
  bookingId: string;
  bookingRef: string;
  amountPaise: number;
  sevaPackage: { name: string; code: string };
};

export function createBooking(payload: CreateBookingPayload) {
  return request<CreateBookingResponse>('/api/bookings', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getBookingByRef(bookingRef: string) {
  return request(`/api/bookings/${bookingRef}`);
}

export type CreateOrderResponse = {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  bookingRef: string;
};

export function createPaymentOrder(bookingId: string) {
  return request<CreateOrderResponse>('/api/payments/create-order', {
    method: 'POST',
    body: JSON.stringify({ bookingId }),
  });
}

export function sendClientCallback(payload: { orderId: string; paymentId: string; signature: string }) {
  return request('/api/payments/client-callback', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
