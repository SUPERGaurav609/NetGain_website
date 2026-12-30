const PLAN_CARDS = [
  {
    id: 'direct',
    title: 'Direct Referral',
    badge: '20%',
    badgeStyle: 'bg-sky-100 text-[#0e4ec7]',
    desc: 'Immediate 20% direct referral incentive per qualifying sale.',
    iconBg: 'bg-sky-50 text-[#1d63dc]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 12a3.5 3.5 0 1 0-3.5-3.5A3.5 3.5 0 0 0 12 12Zm-6.5 1a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 5.5 13Zm13 0a2.5 2.5 0 1 0-2.5-2.5 2.5 2.5 0 0 0 2.5 2.5ZM12 13.5c-2.67 0-5.5 1.34-5.5 3.5v1.5h11V17c0-2.16-2.83-3.5-5.5-3.5Z" />
      </svg>
    ),
  },
  {
    id: 'matching',
    title: 'Matching Income',
    badge: '10%',
    badgeStyle: 'bg-sky-100 text-[#0e4ec7]',
    desc: '10% across max 3 levels. First matching 2:1, then 1:1 ratio.',
    iconBg: 'bg-sky-50 text-[#1d63dc]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 17a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h2l4-4 3 3-5 5h-4Z" />
        <path d="m7 12-4-4 3-3 5 5" />
      </svg>
    ),
  },
  {
    id: 'level',
    title: 'Level Income',
    badge: 'Up to 10%',
    badgeStyle: 'bg-amber-100 text-[#b45309]',
    desc: 'Across 15 levels (Basic: 7, Standard: 10, Premium: 15 levels).',
    iconBg: 'bg-amber-50 text-[#f59e0b]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3C7.58 3 4 4.34 4 6s3.58 3 8 3 8-1.34 8-3-3.58-3-8-3Zm0 7c-4.42 0-8-1.34-8-3v3c0 1.66 3.58 3 8 3s8-1.34 8-3V7c0 1.66-3.58 3-8 3Zm0 5c-4.42 0-8-1.34-8-3v3c0 1.66 3.58 3 8 3s8-1.34 8-3v-3c0 1.66-3.58 3-8 3Z" />
      </svg>
    ),
  },
  {
    id: 'weekly',
    title: 'Weekly Bonus',
    badge: '2% CTO',
    badgeStyle: 'bg-rose-100 text-[#be123c]',
    desc: '2% Company Total Turnover pool with 3 compulsory direct sales/week.',
    iconBg: 'bg-rose-50 text-[#e11d48]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 7h-2.18A3 3 0 0 0 12 4.35 3 3 0 0 0 6.18 7H4a2 2 0 0 0-2 2v2h9V7h2v4h9V9a2 2 0 0 0-2-2ZM3 13v7a2 2 0 0 0 2 2h6v-9H3Zm10 0v9h6a2 2 0 0 0 2-2v-7h-8Z" />
      </svg>
    ),
  },
  {
    id: 'leadership',
    title: 'Leadership Bonus',
    badge: '5% CTO',
    badgeStyle: 'bg-amber-100 text-[#b45309]',
    desc: '5% Company Turnover allocation for Rank 2 (Gold) & above.',
    iconBg: 'bg-amber-50 text-[#f59e0b]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2Z" />
      </svg>
    ),
  },
]

export default function BusinessPlanSection() {
  return (
    <section
      id="business-plan"
      className="w-full border-t border-slate-200/70 bg-gradient-to-b from-[#f6f9ff] via-white to-[#f4f8ff] px-4 py-12 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Section Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-14 bg-gradient-to-r from-transparent to-[#eab308] sm:w-32" />
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[31px]">
              Affiliate <span className="text-[#0e4ec7]">Business Plan</span>
            </h2>
            <span className="h-[1.5px] w-14 bg-gradient-to-l from-transparent to-[#eab308] sm:w-32" />
          </div>
          <p className="mt-1 text-[13.5px] font-medium text-slate-600 sm:text-[14.5px]">
            Multiple Earning Opportunities — Learn. Share. Grow Together.
          </p>
        </div>

        {/* 5 Structured Earning Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PLAN_CARDS.map((card) => (
            <div
              key={card.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_22px_rgba(15,35,75,0.05)] transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.iconBg}`}>
                    {card.icon}
                  </div>
                  <span className={`rounded-full px-3 py-1 text-[11.5px] font-extrabold ${card.badgeStyle}`}>
                    {card.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-[15.5px] font-extrabold leading-snug text-[#0b1f4d]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* PDF Level Income Breakdown & Withdrawal Rules Strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#0e4ec7] bg-white p-4.5 shadow-xs">
            <p className="text-[13.5px] font-extrabold text-[#0b1f4d]">
              Level Income Distribution (10% Total)
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600">
              L1: <strong>2%</strong> • L2–L3: <strong>1%</strong> • L4–L8: <strong>0.75%</strong> • L9–L10: <strong>0.50%</strong> • L11–L15: <strong>0.25%</strong>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#f59e0b] bg-white p-4.5 shadow-xs">
            <p className="text-[13.5px] font-extrabold text-[#0b1f4d]">
              Direct Sales Eligibility Rule
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600">
              <strong>1 Direct Sale:</strong> opens 1 level &nbsp;•&nbsp; <strong>10 Direct Sales:</strong> unlocks all level incomes &amp; ranks
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 border-l-4 border-l-[#0e4ec7] bg-white p-4.5 shadow-xs">
            <p className="text-[13.5px] font-extrabold text-[#0b1f4d]">
              Withdrawal &amp; Taxation Policy
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600">
              <strong>24×7</strong> instant request (24-hr processing) • Min <strong>₹100</strong> • <strong>2% TDS</strong> applicable
            </p>
          </div>
        </div>

        {/* Compliance Note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-center text-[12px] text-slate-600 sm:text-[12.5px]">
          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1d63dc] text-[10px] font-bold text-white">
            i
          </span>
          <p>
            Commissions and incentives are conditional, not guaranteed, and depend on qualifying sales, eligibility, company terms and applicable law.
          </p>
        </div>
      </div>
    </section>
  )
}
