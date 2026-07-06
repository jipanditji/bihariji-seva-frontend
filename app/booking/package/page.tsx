'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';
import BookingStepper from '../../../components/BookingStepper';
import { useBooking } from '../../../lib/bookingStore';
import { trackBeginBooking } from '../../../lib/analytics';

const packages = [
  { code: 'SEVA-BASIC', name: 'Basic Seva', priceInr: 501, description: 'Sankalp puja with prasad by post.' },
  {
    code: 'SEVA-VISHESH',
    name: 'Vishesh Seva',
    priceInr: 1501,
    description: 'Extended puja with Bihariji vastra and prasad.',
  },
  {
    code: 'SEVA-MAHA',
    name: 'Maha Seva',
    priceInr: 5001,
    description: 'Full-day seva with a personalised sankalp reading.',
  },
];

export default function PackageStep() {
  return (
    <Suspense fallback={null}>
      <PackageStepInner />
    </Suspense>
  );
}

function PackageStepInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { draft, update } = useBooking();

  const preselected = searchParams.get('seva');

  useEffect(() => {
    if (preselected && !draft.sevaPackageCode) {
      const pkg = packages.find((p) => p.code === preselected);
      if (pkg) update({ sevaPackageCode: pkg.code, sevaPackageName: pkg.name, priceInr: pkg.priceInr });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselected]);

  function selectPackage(pkg: (typeof packages)[number]) {
    update({ sevaPackageCode: pkg.code, sevaPackageName: pkg.name, priceInr: pkg.priceInr });
    trackBeginBooking({ sevaPackageCode: pkg.code, valueInr: pkg.priceInr });
  }

  function handleContinue() {
    if (!draft.sevaPackageCode) return;
    router.push('/booking/sankalp');
  }

  return (
    <div>
      <BookingStepper currentPath="/booking/package" />
      <div className="mx-auto max-w-2xl px-6 pb-16 sm:px-10">
        <h1 className="font-display text-3xl font-semibold text-peacock">Choose your seva</h1>
        <p className="mt-2 text-peacock/70">Select the seva you&apos;d like offered on your behalf.</p>

        <div className="mt-8 space-y-4">
          {packages.map((pkg) => {
            const selected = draft.sevaPackageCode === pkg.code;
            return (
              <button
                key={pkg.code}
                type="button"
                onClick={() => selectPackage(pkg)}
                className={`block w-full rounded-xl border p-5 text-left transition ${
                  selected ? 'border-gold bg-gold/10' : 'border-peacock/15 bg-white/60 hover:border-gold/50'
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-xl font-semibold text-peacock">{pkg.name}</span>
                  <span className="font-mono text-maroon">₹{pkg.priceInr.toLocaleString('en-IN')}</span>
                </div>
                <p className="mt-1 text-sm text-peacock/70">{pkg.description}</p>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleContinue}
          disabled={!draft.sevaPackageCode}
          className="mt-10 w-full rounded-full bg-gold px-7 py-3 font-semibold text-peacock transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue to Sankalp
        </button>
      </div>
    </div>
  );
}
