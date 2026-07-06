const testimonials = [
  {
    name: 'Rekha S., Lucknow',
    quote:
      'I could not travel this year, but my sankalp was still offered and the prasad reached my mother within a week.',
  },
  {
    name: 'Amit V., Pune',
    quote: 'Booking took two minutes and I got updates on WhatsApp the whole way through.',
  },
  {
    name: 'Sunita K., Delhi',
    quote: 'The gotra and wish were read out exactly as I had written them. Felt personal, not automated.',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-peacock px-6 py-16 sm:px-10 lg:px-16">
      <h2 className="font-display text-3xl font-semibold text-sandal sm:text-4xl">What devotees say</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="rounded-2xl bg-sandal/5 p-6">
            <blockquote className="text-sandal/90">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 font-mono text-xs uppercase tracking-wide text-gold">{t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
