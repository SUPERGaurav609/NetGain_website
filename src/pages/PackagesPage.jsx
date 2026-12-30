import { useState } from 'react'
import { Link } from 'react-router-dom'
import CtaBannerSection from '../components/sections/CtaBannerSection'
import PackagesSection from '../components/sections/PackagesSection'

const CURRICULUM_COURSES = [
  {
    id: 'social-media',
    num: '01',
    tier: 'Basic',
    tierBadge: 'Basic & Above',
    title: 'Social Media Growth',
    tagline: 'Build Your Digital Presence',
    desc: 'Learn how to strategically use social media platforms to create, manage, and rapidly grow an engaged online presence.',
    topics: ['Instagram Growth & Reels', 'Sustainable Content Strategy', 'Hashtag Science & Audience Building'],
  },
  {
    id: 'canva-design',
    num: '02',
    tier: 'Basic',
    tierBadge: 'Basic & Above',
    title: 'Canva & AI Design',
    tagline: 'Turn Ideas Into Visuals',
    desc: 'Create stunning professional-grade digital content using Canva alongside cutting-edge AI-assisted design workflows.',
    topics: ['Social Posts, Reels & Thumbnails', 'Poster Design & Canva Tools', 'Idea → Design → Publish Pipeline'],
  },
  {
    id: 'personal-branding',
    num: '03',
    tier: 'Basic',
    tierBadge: 'Basic & Above',
    title: 'Personal Branding',
    tagline: 'Build Your Digital Identity',
    desc: 'A strategic blueprint to communicate your unique expertise, personality, and value proposition to a global audience.',
    topics: ['Personal Brand Strategy', 'Portfolio & Authority Building', 'Strategic Personal Positioning'],
  },
  {
    id: 'ai-mastery',
    num: '04',
    tier: 'Standard',
    tierBadge: 'Standard & Premium',
    title: 'AI Mastery',
    tagline: 'Learn to Work Smarter With AI',
    desc: 'Hands-on experience with ChatGPT, Gemini, and Claude to support research, boost productivity, and automate workflows.',
    topics: ['Advanced Prompting Techniques', 'AI Research & Content Creation', 'AI-Assisted Daily Workflows'],
  },
  {
    id: 'digital-marketing',
    num: '05',
    tier: 'Standard',
    tierBadge: 'Standard & Premium',
    title: 'Digital Marketing Mastery',
    tagline: 'Understand the Digital Growth Engine',
    desc: 'Master the strategies that fuel digital growth, organic visibility, paid customer acquisition, and maximum ROI.',
    topics: ['SEO Mastery & Content Marketing', 'Meta Ads, Google Ads & YouTube', 'Deep Analytics & Digital Strategy'],
  },
  {
    id: 'no-code',
    num: '06',
    tier: 'Premium',
    tierBadge: 'Premium Exclusive',
    title: 'No-Code Website & App Building',
    tagline: 'Think It. Build It. Launch It.',
    desc: 'Create professional websites, high-converting landing pages, and functional applications without writing traditional code.',
    topics: ['Rapid Website & Landing Pages', 'No-Code Apps & Digital Products', 'Automation & Product Workflows'],
  },
  {
    id: 'ui-ux',
    num: '07',
    tier: 'Premium',
    tierBadge: 'Premium Exclusive',
    title: 'UI/UX Design Mastery',
    tagline: 'Design Better Digital Experiences',
    desc: 'Deep dive into designing intuitive, beautiful, and highly functional digital interfaces with industry-standard tools.',
    topics: ['UI Aesthetics & UX Fundamentals', 'User Research, Wireframing & Figma', 'Design Systems & Portfolio Projects'],
  },
  {
    id: 'data-analytics',
    num: '08',
    tier: 'Premium',
    tierBadge: 'Premium Exclusive',
    title: 'Data Analytics & Power BI',
    tagline: 'Turn Data Into Insights',
    desc: 'Transform raw data into actionable strategic insights that drive intelligent business decisions.',
    topics: ['Advanced Excel Fundamentals', 'Power BI & Data Visualization', 'Dashboard Creation & BI Reporting'],
  },
  {
    id: 'trading-skills',
    num: '09',
    tier: 'Premium',
    tierBadge: 'Premium Exclusive',
    title: 'Trading Skills',
    tagline: 'Understand the Fundamentals of Trading',
    desc: 'Thoroughly understand market mechanics, chart reading, and disciplined risk management. (Educational only; not financial advice.)',
    topics: ['Trading Fundamentals & Market Basics', 'Chart Reading & Technical Analysis', 'Risk Management & Trading Psychology'],
  },
]

const COMPARISON_ROWS = [
  { label: 'Social Media Growth', basic: true, standard: true, premium: true },
  { label: 'Canva & AI Design', basic: true, standard: true, premium: true },
  { label: 'Personal Branding', basic: true, standard: true, premium: true },
  { label: 'AI Mastery', basic: false, standard: true, premium: true },
  { label: 'Digital Marketing Mastery', basic: false, standard: true, premium: true },
  { label: 'No-Code Website & App Building', basic: false, standard: false, premium: true },
  { label: 'UI/UX Design Mastery', basic: false, standard: false, premium: true },
  { label: 'Data Analytics & Power BI', basic: false, standard: false, premium: true },
  { label: 'Trading Skills', basic: false, standard: false, premium: true },
]

const PLAN_BENEFITS = [
  { label: 'Point Value (PV)', basic: '1 PV', standard: '2 PV', premium: '4 PV' },
  { label: 'Level Income Eligibility', basic: '7 Levels', standard: '10 Levels', premium: '15 Levels' },
  { label: 'Direct Referral Bonus', basic: '20%', standard: '20%', premium: '20%' },
  { label: 'Matching Income', basic: '10%', standard: '10%', premium: '10%' },
  { label: 'Daily Capping', basic: '₹2,499 / Day', standard: '₹4,999 / Day', premium: '₹9,999 / Day' },
  {
    label: 'Ideal For',
    basic: 'Students, Beginners, Homemakers',
    standard: 'Professionals, Creators, Marketers',
    premium: 'Advanced Learners, Entrepreneurs',
  },
]

export default function PackagesPage() {
  const [tierFilter, setTierFilter] = useState('All')

  const visibleCourses = CURRICULUM_COURSES.filter((c) => {
    if (tierFilter === 'All') return true
    if (tierFilter === 'Basic') return c.tier === 'Basic'
    if (tierFilter === 'Standard') return c.tier === 'Basic' || c.tier === 'Standard'
    return true
  })

  return (
    <div className="bg-white">
      {/* 1. Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#020c2c]">
        <img
          src="/about_banner.png"
          alt="NetGain Affiliate Courses"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020b28]/95 via-[#03123d]/75 to-transparent lg:via-[#03123d]/45"
        />

        <div className="relative z-10 mx-auto flex min-h-[320px] max-w-[1320px] items-center px-4 py-12 sm:min-h-[360px] sm:px-6 lg:min-h-[390px]">
          <div className="max-w-[540px]">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#061848]/75 px-3.5 py-1 text-[12.5px] text-slate-200 backdrop-blur-sm"
            >
              <Link to="/" className="inline-flex items-center gap-1.5 hover:text-[#fbbf24]">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3Z" />
                </svg>
                <span>Home</span>
              </Link>
              <span className="text-slate-400">/</span>
              <span className="font-semibold text-white">Courses</span>
            </nav>

            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-[44px] lg:text-[50px]">
              Learning <span className="text-[#fbbf24]">Courses</span>
            </h1>

            <div className="my-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#fde047] to-[#d97706]" />

            <p className="max-w-[460px] text-[14.5px] leading-relaxed text-slate-200/95 sm:text-[16px]">
              Choose the right course plan and affiliate earning tier to start your growth journey with NetGain Affiliate.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Course Plans (Basic, Standard, Premium) */}
      <PackagesSection />

      {/* 3. Detailed 9-Course Curriculum Breakdown (PDF Pages 6-15) */}
      <section className="w-full border-t border-slate-200/70 bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1260px]">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <div>
              <div className="mx-auto mb-2 h-[2.5px] w-10 rounded-full bg-[#eab308] md:mx-0" />
              <h2 className="text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[31px]">
                Complete <span className="text-[#0e4ec7]">Course</span> Curriculum
              </h2>
              <p className="mt-1 text-[14px] text-slate-600">
                Explore all 9 practical skill categories included across Basic, Standard, and Premium plans
              </p>
            </div>

            {/* Tier Filter Tabs */}
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-[#f4f8ff] p-1.5">
              {[
                { id: 'All', label: 'All 9 Courses' },
                { id: 'Basic', label: 'Basic (3)' },
                { id: 'Standard', label: 'Standard (5)' },
                { id: 'Premium', label: 'Premium (9)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTierFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-bold transition ${
                    tierFilter === tab.id
                      ? 'bg-gradient-to-r from-[#0e44b5] to-[#08308a] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0b1f4d]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course) => {
              const badgeStyle =
                course.tier === 'Basic'
                  ? 'bg-sky-100 text-[#0e4ec7]'
                  : course.tier === 'Standard'
                    ? 'bg-amber-100 text-[#b45309]'
                    : 'bg-[#061848] text-[#fde047]'

              return (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-[#f8fbff] p-6 shadow-[0_8px_24px_rgba(15,35,75,0.05)] transition hover:-translate-y-0.5 hover:border-sky-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-extrabold tracking-wider text-slate-400">
                        COURSE {course.num}
                      </span>
                      <span className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${badgeStyle}`}>
                        {course.tierBadge}
                      </span>
                    </div>

                    <h3 className="mt-3 text-[18px] font-extrabold text-[#0b1f4d]">
                      {course.title}
                    </h3>
                    <p className="text-[12.5px] font-semibold text-[#0e4ec7]">
                      {course.tagline}
                    </p>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600">
                      {course.desc}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3.5 text-[12.5px] text-slate-700">
                    {course.topics.map((topic) => (
                      <li key={topic} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#eab308]" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Course Comparison Table */}
      <section className="w-full border-t border-slate-200/70 bg-[#f6f9ff] px-4 py-12 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-[1220px]">
          <div className="text-center">
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[31px]">
              Compare <span className="text-[#0e4ec7]">Course</span> Inclusions
            </h2>
            <p className="mt-1.5 text-[14px] text-slate-600">
              Review course access and earning eligibility across all three tiers
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_30px_rgba(15,35,75,0.06)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[660px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-gradient-to-r from-[#061848] via-[#0a2b7c] to-[#061848] text-white">
                    <th className="px-5 py-4 font-bold">Course / Plan Feature</th>
                    <th className="px-5 py-4 text-center font-bold">Basic (₹2,499)</th>
                    <th className="px-5 py-4 text-center font-bold text-[#fde047]">
                      Standard (₹4,999)
                    </th>
                    <th className="px-5 py-4 text-center font-bold">Premium (₹9,999)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} className="hover:bg-[#f8fbff]">
                      <td className="px-5 py-3 font-semibold text-[#0b1f4d]">
                        {row.label}
                      </td>
                      {[row.basic, row.standard, row.premium].map((included, idx) => (
                        <td key={idx} className="px-5 py-3 text-center">
                          {included ? (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-[13px] font-bold text-emerald-700">
                              ✓
                            </span>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                  {PLAN_BENEFITS.map((row) => (
                    <tr key={row.label} className="bg-[#f4f8ff]/65">
                      <td className="px-5 py-3 font-bold text-[#0e4ec7]">
                        {row.label}
                      </td>
                      <td className="px-5 py-3 text-center text-[13px] font-semibold text-[#0b1f4d]">
                        {row.basic}
                      </td>
                      <td className="px-5 py-3 text-center text-[13px] font-bold text-[#0e4ec7]">
                        {row.standard}
                      </td>
                      <td className="px-5 py-3 text-center text-[13px] font-semibold text-[#0b1f4d]">
                        {row.premium}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <CtaBannerSection />
    </div>
  )
}
