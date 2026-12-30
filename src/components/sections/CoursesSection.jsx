const COURSES = [
  {
    id: 'social-media',
    num: '01',
    title: 'Social Media Growth',
    desc: 'Audience building & strategy.',
    iconBg: 'bg-sky-50 text-[#1d63dc]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7a3.27 3.27 0 0 0 0-1.39l7.05-4.11A2.99 2.99 0 1 0 14 5a3 3 0 0 0 .04.49L7 9.6a3 3 0 1 0 0 4.8l7.05 4.11c-.03.16-.05.32-.05.49a3 3 0 1 0 4-2.92Z" />
      </svg>
    ),
  },
  {
    id: 'canva-design',
    num: '02',
    title: 'Canva & AI Design',
    desc: 'Rapid visual content creation.',
    iconBg: 'bg-purple-50 text-[#7c3aed]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0 0 20c1.66 0 2.5-1.1 2.5-2.25 0-.58-.22-1.12-.58-1.53-.34-.38-.54-.88-.54-1.42 0-1.24 1.01-2.25 2.25-2.25H18c2.21 0 4-1.79 4-4 0-4.97-4.48-8.55-10-8.55Zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
      </svg>
    ),
  },
  {
    id: 'personal-branding',
    num: '03',
    title: 'Personal Branding',
    desc: 'Establish a strong identity.',
    iconBg: 'bg-amber-50 text-[#f59e0b]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2c-3.87 0-7 2.02-7 4.5V20h14v-1.5c0-2.48-3.13-4.5-7-4.5Z" />
      </svg>
    ),
  },
  {
    id: 'ai-mastery',
    num: '04',
    title: 'AI Mastery',
    desc: 'Boost productivity with tools.',
    iconBg: 'bg-sky-50 text-[#1d63dc]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M9 3h2v2h2V3h2v2h1a2 2 0 0 1 2 2v1h2v2h-2v2h2v2h-2v1a2 2 0 0 1-2 2h-1v2h-2v-2h-2v2H9v-2H8a2 2 0 0 1-2-2v-1H4v-2h2v-2H4V8h2V7a2 2 0 0 1 2-2h1V3Zm0 6v6h6V9H9Z" />
      </svg>
    ),
  },
  {
    id: 'digital-marketing',
    num: '05',
    title: 'Digital Marketing',
    desc: 'Scale & grow business metrics.',
    iconBg: 'bg-cyan-50 text-[#0284c7]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 19h16v2H4v-2Zm2-6h3v5H6v-5Zm5-4h3v9h-3V9Zm5-5h3v14h-3V4Z" />
      </svg>
    ),
  },
  {
    id: 'no-code',
    num: '06',
    title: 'No-Code Dev',
    desc: 'Build apps & sites code-free.',
    iconBg: 'bg-sky-50 text-[#1d63dc]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="8 6 2 12 8 18" />
        <polyline points="16 6 22 12 16 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    id: 'ui-ux',
    num: '07',
    title: 'UI/UX Design',
    desc: 'Design stunning products.',
    iconBg: 'bg-indigo-50 text-[#2563eb]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6l2 2v1H8v-1l2-2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v10h16V6H4Z" />
      </svg>
    ),
  },
  {
    id: 'data-analytics',
    num: '08',
    title: 'Data Analytics',
    desc: 'Analytical acumen & Power BI.',
    iconBg: 'bg-amber-50 text-[#f59e0b]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M11 2v10h10A10 10 0 0 1 11 2Zm2 0a10 10 0 0 1 10 10h-10V2Zm-2 2.05A8 8 0 1 0 19.95 13H11V4.05Z" />
      </svg>
    ),
  },
  {
    id: 'trading-skills',
    num: '09',
    title: 'Trading Skills',
    desc: 'Financial acumen & analysis.',
    iconBg: 'bg-sky-50 text-[#1d63dc]',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 17h3v4H3v-4Zm5-4h3v8H8v-8Zm5-3h3v11h-3V10Zm5-5h3v16h-3V5Z" />
      </svg>
    ),
  },
]

export default function CoursesSection() {
  return (
    <section
      id="courses"
      className="w-full border-t border-slate-200/70 bg-gradient-to-r from-[#f4f8ff] via-white to-[#eef4ff] px-4 py-12 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left 3x3 Uniform Course Grid */}
          <div className="lg:col-span-7">
            <div className="mb-2 h-[2.5px] w-10 rounded-full bg-[#eab308]" />
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[31px]">
              Our Course <span className="text-[#0e4ec7]">Ecosystem</span>
            </h2>
            <p className="mt-1 text-[14px] font-medium text-slate-600 sm:text-[15px]">
              9 Powerful Learning Categories — Skills for the Digital Future
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {COURSES.map((course) => (
                <div
                  key={course.id}
                  className="group rounded-2xl border border-slate-200/85 bg-white p-3.5 shadow-[0_6px_18px_rgba(15,35,75,0.05)] transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${course.iconBg}`}>
                      {course.icon}
                    </div>
                    <span className="text-[11px] font-bold tracking-wider text-slate-400 group-hover:text-[#0e4ec7]">
                      {course.num}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[14px] font-bold leading-snug text-[#0b1f4d]">
                    {course.title}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-slate-600">
                    {course.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Laptop & Books Visual */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-sky-200/80 bg-white shadow-[0_16px_36px_rgba(15,35,75,0.12)]">
              <img
                src="/video_icon.png"
                alt="NetGain Online Learning Ecosystem"
                className="h-[260px] w-full object-cover object-center sm:h-[320px] lg:h-[355px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
