import Link from 'next/link';

const sevas = [
  {
    code: 'SEVA-BASIC',
    name: 'Basic Seva',
    price: '₹501',
    description: 'Sankalp puja performed in your name, with prasad sent by post.',
  },
  {
    code: 'SEVA-VISHESH',
    name: 'Vishesh Seva',
    price: '₹1,501',
    description: 'Extended puja with vastra offered to Bihariji, plus prasad.',
  },
  {
    code: 'SEVA-MAHA',
    name: 'Maha Seva',
    price: '₹5,001',
    description: 'Full-day seva with a personalised reading of your sankalp.',
  },
];

export default function SevaHighlights() {
  return (
    <section id="seva-highlights" className="bg-sandal px-6 py-16 sm:px-10 lg:px-16">
      <h2 className="font-display text-3xl font-semibold text-peacock sm:text-4xl">Choose a seva</h2>
      <p className="mt-2 max-w-lg text-peacock/70">
        Each seva is a complete offering on its own — pick what fits your sankalp.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {sevas.map((seva) => (
          <div
            key={seva.code}
            className="flex flex-col rounded-2xl border border-peacock/10 bg-white/60 p-6 shadow-sm transition hover:shadow-md"
          >
            <h3 className="font-display text-xl font-semibold text-peacock">{seva.name}</h3>
            <p className="mt-1 font-mono text-lg text-maroon">{seva.price}</p>
            <p className="mt-3 flex-1 text-sm text-peacock/75">{seva.description}</p>
            <Link
              href={`/booking/package?seva=${seva.code}`}
              className="mt-5 inline-block rounded-full bg-peacock px-5 py-2 text-center text-sm font-semibold text-sandal transition hover:brightness-110"
            >
              Book this seva
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
