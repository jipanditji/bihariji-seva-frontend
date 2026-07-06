import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden bg-peacock">
      {/* Placeholder deity image — swap src for the real photograph before go-live */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: "url('/images/bihariji-placeholder.jpg')" }}
      />
      <div className="absolute inset-0 bg-peacock-gradient" />

      <div className="relative z-10 flex min-h-[88vh] flex-col justify-end px-6 pb-16 sm:px-10 sm:pb-24 lg:px-16">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-gold">Sankalp • Seva • Prasad</p>
        <h1 className="max-w-xl font-display text-4xl font-semibold leading-tight text-sandal sm:text-5xl lg:text-6xl">
          Book a seva for Bihariji, from wherever you are.
        </h1>
        <p className="mt-4 max-w-md text-base text-sandal/85 sm:text-lg">
          Your Sankalp is offered at the temple, and prasad reaches your door.
          Simple booking, secure payment, complete peace of mind.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/booking/package"
            className="rounded-full bg-gold px-7 py-3 font-body text-sm font-semibold text-peacock shadow-lg transition hover:brightness-110"
          >
            Book a Seva
          </Link>
          <a
            href="#seva-highlights"
            className="rounded-full border border-sandal/40 px-7 py-3 font-body text-sm font-semibold text-sandal transition hover:bg-sandal/10"
          >
            See seva options
          </a>
        </div>
      </div>
    </section>
  );
}
