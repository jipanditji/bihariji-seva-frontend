const placeholders = [1, 2, 3, 4, 5, 6];

export default function GalleryStrip() {
  return (
    <section className="bg-sandal px-6 py-16 sm:px-10 lg:px-16">
      <h2 className="font-display text-3xl font-semibold text-peacock sm:text-4xl">From the temple</h2>
      <div className="mt-8 flex gap-4 overflow-x-auto pb-2">
        {placeholders.map((n) => (
          <div
            key={n}
            className="h-40 w-56 flex-shrink-0 rounded-xl bg-peacock/10"
            style={{
              backgroundImage: `url('/images/gallery-placeholder-${n}.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            role="img"
            aria-label={`Temple photo ${n}`}
          />
        ))}
      </div>
    </section>
  );
}
