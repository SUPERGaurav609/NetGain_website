import { Link } from 'react-router-dom'

export default function HeroSection({ onHowItWorks }) {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#020c2c]"
    >
      {/* Background Banner Image */}
      <img
        src="/hero_banner.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none"
      />

      {/* Readability Gradient Overlay (stronger on left/mobile, clear on right for globe & books) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020b28]/95 via-[#03123d]/75 to-[#03123d]/15 lg:via-[#03123d]/45 lg:to-transparent"
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[420px] max-w-[1320px] items-center px-4 py-12 sm:min-h-[470px] sm:px-6 sm:py-16 lg:min-h-[500px] lg:py-20">
        <div className="max-w-[560px]">
          <h1 className="text-[32px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-[44px] lg:text-[52px]">
            Empowering{' '}
            <span className="bg-gradient-to-b from-[#fde047] via-[#fbbf24] to-[#f59e0b] bg-clip-text italic text-transparent">
              Minds.
            </span>
            <br />
            Enriching{' '}
            <span className="bg-gradient-to-b from-[#fde047] via-[#fbbf24] to-[#f59e0b] bg-clip-text italic text-transparent">
              Futures.
            </span>
          </h1>

          <p className="mt-3 text-[19px] font-bold tracking-tight text-white sm:text-[24px] lg:text-[26px]">
            Learn. Apply. Grow. Gain.
          </p>

          <p className="mt-2.5 max-w-[440px] text-[14px] leading-relaxed font-normal text-slate-200/90 sm:text-[15.5px]">
            A Skill-Based Online Learning Platform &amp; Affiliate Community to Grow Together.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#fcd34d] via-[#f59e0b] to-[#d97706] px-6 py-3 text-[14px] font-bold whitespace-nowrap text-[#0a1936] shadow-[0_6px_22px_rgba(245,158,11,0.42)] transition hover:brightness-105"
            >
              <span>Explore Learning Courses</span>
              <span aria-hidden="true">→</span>
            </Link>

            <a
              href="#how-it-works"
              onClick={() => onHowItWorks?.()}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-[#061848]/60 px-5 py-3 text-[14px] font-semibold whitespace-nowrap text-white backdrop-blur-sm transition hover:border-white/80 hover:bg-[#0b276e]/75"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#061848]">
                <svg
                  className="ml-0.5 h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span>How It Works</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
