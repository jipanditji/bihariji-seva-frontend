import Link from 'next/link';

type FestivalBannerProps = {
  festivalName?: string;
  dateLabel?: string;
};

export default function FestivalBanner({
  festivalName = 'Janmashtami',
  dateLabel = 'Bookings open now',
}: FestivalBannerProps) {
  return (
    <section className="bg-kesar px-6 py-8 sm:px-10 lg:px-16">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-peacock/80">{dateLabel}</p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-peacock sm:text-3xl">
            {festivalName} seva — book your sankalp early
          </h3>
        </div>
        <Link
          href="/booking/package"
          className="whitespace-nowrap rounded-full bg-peacock px-6 py-3 text-sm font-semibold text-sandal transition hover:brightness-110"
        >
          Reserve your seva
        </Link>
      </div>
    </section>
  );
}
