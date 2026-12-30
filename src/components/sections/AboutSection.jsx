import { Link } from 'react-router-dom'

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-white px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-[1260px] overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-r from-[#f8fbff] via-white to-[#f1f6ff] shadow-[0_12px_36px_rgba(15,35,75,0.06)]">
        <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:gap-8 lg:p-6">
          {/* Left Text Content */}
          <div className="lg:col-span-5 lg:pl-4">
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[31px]">
              About <span className="text-[#0e4ec7]">NetGain</span> Affiliate
            </h2>

            <p className="mt-3.5 text-[14.5px] leading-relaxed text-slate-700 sm:text-[15px]">
              NetGain Affiliate is a next-generation platform that combines
              skill-based online learning with a powerful affiliate business
              model. Our mission is to empower individuals with knowledge, create
              opportunities for financial growth, and build a community of
              learners and earners.
            </p>

            <div className="mt-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#fcd34d] via-[#f59e0b] to-[#d97706] px-6 py-2.5 text-[14px] font-bold text-[#0a1936] shadow-[0_4px_14px_rgba(245,158,11,0.35)] transition hover:brightness-105"
              >
                <span>Know More</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Right Building Image */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border-2 border-[#eab308]/80 bg-[#071c4d] shadow-[0_12px_28px_rgba(15,35,75,0.14)]">
              <img
                src="/about.png"
                alt="NetGain Affiliate Headquarters"
                className="h-[240px] w-full object-cover sm:h-[290px] lg:h-[310px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
