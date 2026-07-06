const steps = [
  { path: '/booking/package', label: 'Seva' },
  { path: '/booking/sankalp', label: 'Sankalp' },
  { path: '/booking/prasad', label: 'Prasad' },
  { path: '/booking/review', label: 'Review' },
  { path: '/booking/payment', label: 'Payment' },
];

export default function BookingStepper({ currentPath }: { currentPath: string }) {
  const currentIndex = steps.findIndex((s) => s.path === currentPath);

  return (
    <ol className="flex w-full items-center justify-between px-6 py-5 sm:px-10 lg:px-16" aria-label="Booking progress">
      {steps.map((step, i) => {
        const state = i < currentIndex ? 'done' : i === currentIndex ? 'current' : 'upcoming';
        return (
          <li key={step.path} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                  state === 'current'
                    ? 'bg-gold text-peacock'
                    : state === 'done'
                      ? 'bg-tulsi text-sandal'
                      : 'bg-peacock/10 text-peacock/50'
                }`}
                aria-current={state === 'current' ? 'step' : undefined}
              >
                {i + 1}
              </span>
              <span
                className={`mt-1 text-[11px] font-body ${
                  state === 'current' ? 'font-semibold text-peacock' : 'text-peacock/50'
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`mx-2 h-px flex-1 ${state === 'done' ? 'bg-tulsi' : 'bg-peacock/15'}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}
