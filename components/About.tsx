export default function About() {
  return (
    <section className="bg-sandal px-6 py-16 sm:px-10 lg:px-16">
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold text-peacock sm:text-4xl">About this seva</h2>
          <p className="mt-4 text-peacock/80">
            Bihariji Peraashrit connects devotees who cannot travel to the temple with the sevas performed there
            each day. Every booking is offered by the temple&apos;s own pandit, with your name, gotra, and
            sankalp read aloud during the ritual.
          </p>
          <p className="mt-4 text-peacock/80">
            Prasad from the seva is packed and dispatched to your address, with tracking shared over WhatsApp.
          </p>
        </div>
        <div
          className="min-h-[220px] rounded-2xl bg-peacock/10"
          style={{
            backgroundImage: "url('/images/about-placeholder.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          role="img"
          aria-label="Temple courtyard"
        />
      </div>
    </section>
  );
}
