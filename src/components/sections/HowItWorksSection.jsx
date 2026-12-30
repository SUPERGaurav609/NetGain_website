const STEPS = [
  {
    num: '01',
    title: 'Choose a Learning Course',
    desc: 'Select Basic (₹2,499), Standard (₹4,999), or Premium (₹9,999) based on your skill goals.',
    accent: 'border-t-[#0e4ec7]',
    iconBg: 'bg-sky-50 text-[#0e4ec7]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2Zm10 0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2ZM7.17 14.75l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 4H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25Z" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Access Learning Resources',
    desc: 'Unlock structured video lessons, practical projects, and skill-building materials.',
    accent: 'border-t-[#f59e0b]',
    iconBg: 'bg-amber-50 text-[#d97706]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Zm6 3.5v7l6-3.5-6-3.5Z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Share Your Referral Link',
    desc: 'Invite learners using your unique Referral ID (if eligible) and build your network.',
    accent: 'border-t-[#0e4ec7]',
    iconBg: 'bg-sky-50 text-[#0e4ec7]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7a3.27 3.27 0 0 0 0-1.39l7.05-4.11A2.99 2.99 0 1 0 14 5a3 3 0 0 0 .04.49L7 9.6a3 3 0 1 0 0 4.8l7.05 4.11c-.03.16-.05.32-.05.49a3 3 0 1 0 4-2.92Z" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Track Learning & Activity',
    desc: 'Monitor your course progress, PV matching, rank milestones, and withdrawals.',
    accent: 'border-t-[#f59e0b]',
    iconBg: 'bg-amber-50 text-[#d97706]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2Z" />
      </svg>
    ),
  },
]

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="w-full border-t border-slate-200/70 bg-gradient-to-b from-white to-[#f6f9ff] px-4 py-12 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-14 bg-gradient-to-r from-transparent to-[#eab308] sm:w-28" />
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[31px]">
              How It <span className="text-[#0e4ec7]">Works</span>
            </h2>
            <span className="h-[1.5px] w-14 bg-gradient-to-l from-transparent to-[#eab308] sm:w-28" />
          </div>
          <p className="mt-1 text-[13.5px] font-medium text-slate-600 sm:text-[14.5px]">
            Get Started in 4 Simple Steps
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className={`flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 border-t-4 ${step.accent} bg-white p-5 shadow-[0_8px_22px_rgba(15,35,75,0.05)] transition hover:-translate-y-0.5 hover:shadow-md`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${step.iconBg}`}>
                    {step.icon}
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#0b1f4d]">
                    STEP {step.num}
                  </span>
                </div>

                <h3 className="mt-4 text-[16px] font-extrabold text-[#0b1f4d]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
