import { Link } from 'react-router-dom'

export default function CtaBannerSection({ onViewPackages }) {
  return (
    <section className="w-full bg-[#f6f9ff] px-4 pb-10 pt-2 sm:px-6 sm:pb-12">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-2xl border-b-2 border-[#f59e0b]/80 bg-gradient-to-r from-[#041036] via-[#0a2a7c] to-[#041036] px-6 py-7 shadow-[0_14px_34px_rgba(4,16,54,0.28)] sm:px-10 sm:py-8">
        {/* Decorative Growth Bars & Arrow on Right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 110"
          className="pointer-events-none absolute bottom-0 right-2 h-24 w-48 opacity-85 sm:right-6 sm:h-28 sm:w-56"
        >
          <defs>
            <linearGradient id="ctaBarGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="ctaArrowGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fde047" />
            </linearGradient>
          </defs>
          <rect x="75" y="72" width="16" height="38" rx="2" fill="url(#ctaBarGrad)" />
          <rect x="98" y="60" width="16" height="50" rx="2" fill="url(#ctaBarGrad)" />
          <rect x="121" y="48" width="16" height="62" rx="2" fill="url(#ctaBarGrad)" />
          <rect x="144" y="36" width="16" height="74" rx="2" fill="url(#ctaBarGrad)" />
          <path
            d="M40 94 Q115 76 175 18"
            fill="none"
            stroke="url(#ctaArrowGrad)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <polygon points="164,15 184,12 180,32" fill="#fde047" />
        </svg>

        <div className="relative z-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-[23px] font-extrabold tracking-tight text-white sm:text-[28px]">
              Start Your Learning Journey
            </h2>
            <p className="mt-1 text-[13.5px] font-medium text-sky-100/90 sm:text-[14.5px]">
              Learn New Skills &nbsp;•&nbsp; Grow Your Network &nbsp;•&nbsp; Earn Unlimited
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 lg:pr-36">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#fcd34d] via-[#f59e0b] to-[#d97706] px-6 py-2.5 text-[14px] font-bold text-[#0a1936] shadow-[0_6px_18px_rgba(245,158,11,0.4)] transition hover:brightness-105"
            >
              <span>Join Now</span>
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              to="/courses"
              onClick={() => onViewPackages?.()}
              className="inline-flex items-center gap-2 rounded-full border border-sky-300/45 bg-[#061848]/75 px-6 py-2.5 text-[14px] font-semibold text-white backdrop-blur-sm transition hover:border-amber-300/80 hover:bg-[#0b276e]"
            >
              <span>View Courses</span>
              <span className="text-[#fbbf24]" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
