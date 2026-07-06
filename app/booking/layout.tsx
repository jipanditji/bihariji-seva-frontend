import { BookingProvider } from '../../lib/bookingStore';

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-sandal">{children}</div>
    </BookingProvider>
  );
}
