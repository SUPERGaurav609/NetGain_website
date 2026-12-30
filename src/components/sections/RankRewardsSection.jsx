const RANKS = [
  {
    id: 'silver',
    name: 'Silver',
    reward: '₹2,500',
    pv: '(10 : 10)',
    badgeBg: 'from-slate-200 via-slate-300 to-slate-400 text-slate-800 ring-slate-200',
    icon: (
      <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Zm0 4.5 1.4 2.84 3.13.45-2.26 2.2.53 3.12L12 13.64l-2.8 1.47.53-3.12-2.26-2.2 3.13-.45L12 6.5Z" />
      </svg>
    ),
  },
  {
    id: 'gold',
    name: 'Gold',
    reward: '₹7,500',
    pv: '(30 : 30)',
    badgeBg: 'from-[#fde047] via-[#f59e0b] to-[#d97706] text-[#0a1936] ring-amber-200',
    icon: (
      <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2 15.09 8.26 22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2Z" />
      </svg>
    ),
  },
  {
    id: 'platinum',
    name: 'Platinum',
    reward: '₹25,000',
    pv: '(100 : 100)',
    badgeBg: 'from-sky-100 via-sky-300 to-blue-500 text-[#061848] ring-sky-200',
    icon: (
      <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2 4 6v6c0 5.25 3.4 10.15 8 11.35 4.6-1.2 8-6.1 8-11.35V6l-8-4Z" />
      </svg>
    ),
  },
  {
    id: 'diamond',
    name: 'Diamond',
    reward: '₹50,000',
    pv: '(200 : 200)',
    badgeBg: 'from-cyan-300 via-sky-500 to-blue-700 text-white ring-cyan-200',
    icon: (
      <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6 3h12l4 6-10 12L2 9l4-6Zm1.2 2L4.9 8.5h14.2L16.8 5H7.2Z" />
      </svg>
    ),
  },
  {
    id: 'crown',
    name: 'Crown',
    reward: '₹1.5 Lakh',
    pv: '(600 : 600)',
    badgeBg: 'from-[#fde047] via-[#f59e0b] to-[#b45309] text-[#0a1936] ring-amber-200',
    icon: (
      <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="m2 6 5 4 5-6 5 6 5-4-2 12H4L2 6Z" />
      </svg>
    ),
  },
  {
    id: 'ambassador',
    name: 'Ambassador',
    reward: '₹5 Lakh',
    pv: '(2,000 : 2,000)',
    badgeBg: 'from-[#fcd34d] via-[#eab308] to-[#b45309] text-[#0a1936] ring-amber-200',
    icon: (
      <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V22l-4-2-4 2v-7.26A7 7 0 0 1 5 9a7 7 0 0 1 7-7Z" />
      </svg>
    ),
  },
  {
    id: 'director',
    name: 'Director',
    reward: '₹10 Lakh',
    pv: '(4,000 : 4,000)',
    badgeBg: 'from-[#fde047] via-[#f59e0b] to-[#d97706] text-[#061848] ring-amber-200',
    icon: (
      <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2Z" />
      </svg>
    ),
  },
]

export default function RankRewardsSection() {
  return (
    <section className="w-full border-t border-slate-200/70 bg-gradient-to-b from-[#f4f8ff] via-white to-[#f6f9ff] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-[1280px]">
        {/* Section Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-14 bg-gradient-to-r from-transparent to-slate-300 sm:w-32" />
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[31px]">
              Rank &amp; Rewards
            </h2>
            <span className="h-[1.5px] w-14 bg-gradient-to-l from-transparent to-slate-300 sm:w-32" />
          </div>
          <p className="mt-1 text-[13.5px] font-medium text-slate-600 sm:text-[14.5px]">
            Achieve Higher Rank and Earn Bigger Rewards
          </p>
        </div>

        {/* 7 Rank Cards */}
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 lg:flex lg:items-center lg:justify-between lg:gap-1.5">
          {RANKS.map((rank, index) => (
            <div key={rank.id} className="contents lg:flex lg:flex-1 lg:items-center lg:gap-1.5">
              <div className="relative flex-1 rounded-xl border border-slate-200/90 bg-white px-3 pb-4 pt-6 text-center shadow-[0_6px_18px_rgba(15,35,75,0.05)] transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md">
                <div
                  className={`mx-auto -mt-10 mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b shadow-md ring-2 ${rank.badgeBg}`}
                >
                  {rank.icon}
                </div>
                <h3 className="text-[14.5px] font-bold text-[#0b1f4d]">
                  {rank.name}
                </h3>
                <p className="mt-0.5 text-[15px] font-extrabold tabular-nums text-[#0b1f4d]">
                  {rank.reward}
                </p>
                <p className="mt-0.5 text-[12px] font-medium tabular-nums text-slate-600">
                  {rank.pv}
                </p>
              </div>

              {index < RANKS.length - 1 && (
                <span className="hidden shrink-0 text-[16px] font-bold text-[#1d63dc] lg:block" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Eligibility Note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-center text-[12px] text-slate-600 sm:text-[12.5px]">
          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1d63dc] text-[10px] font-bold text-white">
            i
          </span>
          <p>
            10 Direct Sales are required for eligibility to rank-associated income. No guarantee.
          </p>
        </div>
      </div>
    </section>
  )
}
