import { Link, useLocation } from 'react-router-dom'

const POLICY_TABS = [
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Refund Policy', to: '/refund-policy' },
]

/**
 * Shared layout for dedicated legal and policy pages (Terms, Privacy, Refund Policy).
 */
export default function PolicyPageLayout({ badge, title, subtitle, lastUpdated, sections, note }) {
  const { pathname } = useLocation()

  return (
    <div className="bg-[#f8faff]">
      {/* Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#020c2c]">
        <img
          src="/about_banner.png"
          alt=""
          aria-hidden="true"
          className="h-[220px] w-full object-cover object-center opacity-50 sm:h-[260px]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#020c2c]/95 via-[#061c54]/80 to-[#020c2c]/90"
        />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-[#fbbf24]">
              <span>{badge}</span>
              <span>•</span>
              <span>Updated {lastUpdated}</span>
            </div>
            <h1 className="mt-3 text-[28px] font-extrabold tracking-tight text-white sm:text-[38px]">
              {title}
            </h1>
            <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-sky-100/85 sm:text-[15px]">
              {subtitle}
            </p>
            <div className="mt-4 flex items-center gap-2 text-[12.5px] text-sky-200/80">
              <Link to="/" className="transition hover:text-[#fbbf24]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#fbbf24]">{title}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Navigation Tabs & Content */}
      <section className="mx-auto max-w-[1140px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
          <div className="flex flex-wrap gap-2">
            {POLICY_TABS.map((tab) => {
              const active = pathname === tab.to
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`rounded-xl px-4 py-2 text-[13px] font-semibold transition ${
                    active
                      ? 'bg-[#0e4ec7] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-[#0e4ec7]'
                  }`}
                >
                  {tab.label}
                </Link>
              )
            })}
          </div>
          <Link
            to="/contact"
            className="rounded-xl border border-amber-400/50 bg-amber-50 px-4 py-2 text-[12.5px] font-semibold text-amber-800 transition hover:bg-amber-100"
          >
            Need Help? Contact Support →
          </Link>
        </div>

        <div className="space-y-5">
          {sections.map((section, idx) => (
            <article
              key={section.heading}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:border-sky-300/70 sm:p-7"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0e4ec7] to-[#082b7a] text-[13px] font-bold text-white shadow-xs">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[17px] font-bold text-[#0b1f4d] sm:text-[18.5px]">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="mt-2.5 text-[13.5px] leading-relaxed text-slate-600 sm:text-[14px]"
                    >
                      {para}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-3 space-y-2 text-[13.5px] text-slate-600 sm:text-[14px]">
                      {section.bullets.map((item, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f59e0b]" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {note && (
          <div className="mt-8 rounded-2xl border border-[#0e4ec7]/25 bg-gradient-to-r from-[#061848] to-[#0b2a74] p-6 text-white shadow-md">
            <p className="text-[14px] font-bold text-[#fbbf24]">Compliance &amp; Support Notice</p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-sky-100/90">{note}</p>
          </div>
        )}
      </section>
    </div>
  )
}
