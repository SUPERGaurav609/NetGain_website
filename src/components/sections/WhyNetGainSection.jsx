const PILLARS = [
  {
    id: 'ecosystem',
    title: 'One Learning Ecosystem',
    desc: 'Master multiple digital and technical skills under a single, comprehensive platform.',
    icon: (
      <svg className="h-6 w-6 text-[#0e4ec7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8Z" />
      </svg>
    ),
  },
  {
    id: 'modern',
    title: 'Practical & Modern',
    desc: 'Constantly updated curriculum directly aligned with current industry standards.',
    icon: (
      <svg className="h-6 w-6 text-[#0e4ec7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6 3h12l4 6-10 12L2 9l4-6Zm1.2 2L4.9 8.5h14.2L16.8 5H7.2Z" />
      </svg>
    ),
  },
  {
    id: 'beginner',
    title: 'Beginner-Friendly',
    desc: 'Complex technical and marketing concepts broken into digestible, actionable steps.',
    icon: (
      <svg className="h-6 w-6 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Z" />
      </svg>
    ),
  },
  {
    id: 'flexible',
    title: 'Flexible Education',
    desc: 'Thoughtfully structured online learning that seamlessly fits into busy daily schedules.',
    icon: (
      <svg className="h-6 w-6 text-[#0e4ec7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 10.4 3.3 2-.8 1.3L11 13V7h2v5.4Z" />
      </svg>
    ),
  },
  {
    id: 'digital',
    title: 'Digital-First Focus',
    desc: 'Highly interactive environment entirely optimized for modern skill acquisition.',
    icon: (
      <svg className="h-6 w-6 text-[#0e4ec7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6l2 2v1H8v-1l2-2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm6 4.5v5l4.5-2.5L10 8.5Z" />
      </svg>
    ),
  },
  {
    id: 'support',
    title: 'Continuous Support',
    desc: 'An adaptive and collaborative community dedicated to your long-term career growth.',
    icon: (
      <svg className="h-6 w-6 text-[#f59e0b]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a9 9 0 0 0-9 9v5a3 3 0 0 0 3 3h2v-7H5v-1a7 7 0 0 1 14 0v1h-3v7h2a3 3 0 0 0 3-3v-5a9 9 0 0 0-9-9Z" />
      </svg>
    ),
  },
]

export default function WhyNetGainSection() {
  return (
    <section className="w-full border-t border-slate-200/70 bg-white px-4 py-12 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-14 bg-gradient-to-r from-transparent to-[#eab308] sm:w-28" />
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[31px]">
              Why <span className="text-[#0e4ec7]">NetGain</span> Affiliate?
            </h2>
            <span className="h-[1.5px] w-14 bg-gradient-to-l from-transparent to-[#eab308] sm:w-28" />
          </div>
          <p className="mt-1 text-[13.5px] font-medium text-slate-600 sm:text-[14.5px]">
            More Than Just Online Courses — Learn. Apply. Grow. Gain.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-4 rounded-2xl border border-slate-200/85 bg-gradient-to-br from-white to-[#f7faff] p-5 shadow-[0_6px_18px_rgba(15,35,75,0.05)] transition hover:-translate-y-0.5 hover:border-sky-300"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 ring-1 ring-sky-200/70">
                {item.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-[15.5px] font-extrabold text-[#0b1f4d]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-amber-300/70 bg-gradient-to-r from-amber-50 via-white to-sky-50 px-6 py-2.5 text-center text-[13.5px] font-bold text-[#0b1f4d] shadow-xs">
            <span className="text-[#d97706]">NetGain Goal:</span>
            <span>One Platform. Multiple Skills.</span>
            <span className="text-[#0e4ec7]">Endless Possibilities.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
