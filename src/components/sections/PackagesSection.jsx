import { Link } from 'react-router-dom'

const PACKAGES = [
  {
    id: 'basic',
    name: 'Basic',
    price: '₹2,499',
    pv: '1 PV',
    levels: '7 Levels Income • Daily Cap ₹2,499',
    popular: false,
    theme: 'blue',
    features: ['Social Media Growth', 'Canva & AI Design', 'Personal Branding'],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: '₹4,999',
    pv: '2 PV',
    levels: '10 Levels Income • Daily Cap ₹4,999',
    popular: true,
    theme: 'gold',
    features: [
      'Social Media Growth',
      'Canva & AI Design',
      'Personal Branding',
      'AI Mastery',
      'Digital Marketing',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '₹9,999',
    pv: '4 PV',
    levels: '15 Levels Income • Daily Cap ₹9,999',
    popular: false,
    theme: 'blue',
    features: [
      'Social Media Growth',
      'Canva & AI Design',
      'Personal Branding',
      'AI Mastery',
      'Digital Marketing',
      'No-Code Website & App Building',
      'UI/UX Design',
      'Data Analytics & Power BI',
      'Trading Skills',
    ],
  },
]

function getDisplayFeatures(pkg) {
  const feats = pkg.features || []
  if (pkg.slug === 'premium' || pkg.name === 'Premium') {
    const advanced = feats.slice(5)
    if (advanced.length > 0) {
      return ['All Previous Courses +', ...advanced]
    }
  }
  return feats
}

export default function PackagesSection() {
  const packages = PACKAGES

  return (
    <section
      id="packages"
      className="w-full bg-gradient-to-b from-[#f4f8ff] via-white to-[#f6f9ff] px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* Section Title */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-14 bg-gradient-to-r from-transparent to-[#eab308] sm:w-28" />
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[32px]">
              Learning Courses
            </h2>
            <span className="h-[1.5px] w-14 bg-gradient-to-l from-transparent to-[#eab308] sm:w-28" />
          </div>
          <p className="mt-1.5 text-[14px] text-slate-600 sm:text-[15px]">
            Choose the course plan that fits your goals
          </p>
        </div>

        {/* 3 Course Cards */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {packages.map((pkg) => {
            const isPopular = Boolean(pkg.popular)
            const isPremium = pkg.slug === 'premium' || pkg.name === 'Premium'
            const displayFeatures = getDisplayFeatures(pkg)

            return (
              <div
                key={pkg._id || pkg.id || pkg.name}
                className={`relative flex h-full flex-col justify-between rounded-2xl p-7 transition hover:-translate-y-1 ${
                  isPopular
                    ? 'border-2 border-[#f59e0b] bg-gradient-to-b from-[#0b2f88] via-[#061e5c] to-[#031036] text-white shadow-[0_18px_42px_rgba(6,30,92,0.32)]'
                    : 'border border-slate-200/90 bg-white text-[#0b1f4d] shadow-[0_10px_30px_rgba(15,35,75,0.07)]'
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#fde047] via-[#f59e0b] to-[#d97706] px-4 py-1 text-[12px] font-bold whitespace-nowrap text-[#0a1936] shadow-md">
                    Most Popular
                  </span>
                )}

                <div>
                  {/* Icon + Name + Price + PV */}
                  <div className="flex items-center justify-center gap-4">
                    <div
                      className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-full shadow-md ${
                        isPremium
                          ? 'bg-gradient-to-b from-[#fde047] via-[#f59e0b] to-[#d97706] text-[#0a1936]'
                          : 'bg-gradient-to-b from-[#1e64e8] to-[#082c7d] text-[#fbbf24] ring-2 ring-sky-200/40'
                      }`}
                    >
                      {isPremium ? (
                        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="m2 6 5 4 5-6 5 6 5-4-2 12H4L2 6Z" />
                        </svg>
                      ) : (
                        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-7 9.18V16l7 3.82L19 16v-3.82l-7 3.82-7-3.82Z" />
                        </svg>
                      )}
                    </div>

                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <h3
                          className={`text-[19px] font-bold leading-tight ${
                            isPopular ? 'text-white' : 'text-[#0b1f4d]'
                          }`}
                        >
                          {pkg.name}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            isPopular
                              ? 'bg-sky-400/20 text-sky-200'
                              : 'bg-sky-100 text-[#0e4ec7]'
                          }`}
                        >
                          {pkg.pv}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-[30px] font-extrabold leading-tight tabular-nums ${
                          isPopular ? 'text-white' : 'text-[#0e4ec7]'
                        }`}
                      >
                        {pkg.price}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div
                    className={`my-5 h-px w-full ${
                      isPopular ? 'bg-sky-400/20' : 'bg-slate-200/80'
                    }`}
                  />

                  {/* Features List */}
                  <ul className="mx-auto max-w-[270px] space-y-2.5 text-[14px]">
                    {displayFeatures.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <svg
                          className={`h-4 w-4 shrink-0 ${
                            isPopular ? 'text-[#38bdf8]' : 'text-[#0e4ec7]'
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span className={isPopular ? 'text-slate-100' : 'text-slate-700'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Level Badge + CTA Button */}
                <div className="mt-7 space-y-3">
                  <div
                    className={`rounded-xl border px-3 py-2 text-center text-[11.5px] font-semibold ${
                      isPopular
                        ? 'border-amber-400/35 bg-amber-400/10 text-amber-200'
                        : 'border-slate-200 bg-[#f6f9ff] text-[#0b1f4d]'
                    }`}
                  >
                    {pkg.levels}
                  </div>

                  <Link
                    to={`/register?package=${encodeURIComponent(pkg.name)}`}
                    className={`flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-[14px] font-bold transition ${
                      isPopular
                        ? 'bg-gradient-to-b from-[#fcd34d] via-[#f59e0b] to-[#d97706] text-[#0a1936] shadow-[0_6px_18px_rgba(245,158,11,0.4)] hover:brightness-105'
                        : 'border border-[#2563eb]/65 bg-white text-[#0e4ec7] hover:bg-sky-50'
                    }`}
                  >
                    <span>Get Started</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
