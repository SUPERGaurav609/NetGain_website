import { Link } from 'react-router-dom'
import CtaBannerSection from '../components/sections/CtaBannerSection'

const VISION_PILLARS = [
  {
    num: '01',
    title: 'Accessible Learning',
    desc: 'Ensuring platforms and courses are easy to navigate and master.',
  },
  {
    num: '02',
    title: 'Digital Empowerment',
    desc: 'Confidence to take control of careers and businesses.',
  },
  {
    num: '03',
    title: 'Future Skills',
    desc: 'Focusing on technologies and strategies that define the next decade.',
  },
  {
    num: '04',
    title: 'Continuous Growth',
    desc: 'A community where learning never stops and potential is expanded.',
  },
]

const JOURNEY_STEPS = [
  {
    id: 'learn',
    num: '1',
    title: 'LEARN',
    desc: 'Learners acquire relevant knowledge through comprehensive, easy-to-digest course materials that break down complex digital concepts.',
    icon: (
      <svg className="h-8 w-8 text-[#fbbf24]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 5.5C9.6 4 6.5 3.6 3.5 4.3A1 1 0 0 0 2.7 5.3v13a1 1 0 0 0 1.2.97c2.7-.6 5.5-.2 7.6 1.13V5.5Zm1 14.9c2.1-1.33 4.9-1.73 7.6-1.13a1 1 0 0 0 1.2-.97v-13a1 1 0 0 0-.8-.98C18 3.6 14.9 4 12.5 5.5v14.9Z" />
      </svg>
    ),
  },
  {
    id: 'apply',
    num: '2',
    title: 'APPLY',
    desc: 'We believe knowledge is only power when used, so learners practice through hands-on activities and real-world projects.',
    icon: (
      <svg className="h-8 w-8 text-[#fbbf24]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Zm6 2.5v5l4.5-2.5L10 7.5ZM2 18h20v1.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 19.5V18Z" />
      </svg>
    ),
  },
  {
    id: 'grow',
    num: '3',
    title: 'GROW',
    desc: 'By consistently applying these skills, learners build immense confidence and expand their professional capabilities.',
    icon: (
      <svg className="h-8 w-8 text-[#fbbf24]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 19h16v2H4v-2Zm2-5h3v4H6v-4Zm4.5-3h3v7h-3v-7ZM15 7h3v11h-3V7ZM5.7 10.7 11 5.4l2.5 2.5 4.8-4.8L20 4.8V2h-2.8l1.1 1.1-4.8 4.8-2.5-2.5-6 6 .7.3Z" />
      </svg>
    ),
  },
  {
    id: 'gain',
    num: '4',
    title: 'GAIN',
    desc: 'With new skills and confidence, learners are equipped to explore new career possibilities, freelance opportunities, or entrepreneurial ventures.',
    icon: (
      <svg className="h-8 w-8 text-[#fbbf24]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2Z" />
      </svg>
    ),
  },
]

const AUDIENCE_CARDS = [
  {
    id: 'students',
    title: 'Students',
    desc: 'Utilize our platform to build practical, in-demand skills alongside traditional academic education, gaining a competitive edge upon graduation.',
    accent: 'border-t-[#0e4ec7]',
    iconBg: 'bg-sky-50 text-[#0e4ec7]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-6.82 8.95V16c0 2.21 3.05 4 6.82 4s6.82-1.79 6.82-4v-4.05L12 15.65l-6.82-3.7Z" />
      </svg>
    ),
  },
  {
    id: 'professionals',
    title: 'Working Professionals',
    desc: 'Upgrade your skill sets, enhance workplace productivity, and ensure long-term career readiness in an evolving job market.',
    accent: 'border-t-[#f59e0b]',
    iconBg: 'bg-amber-50 text-[#d97706]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M10 4h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2Zm0 4h4V6h-4v2Z" />
      </svg>
    ),
  },
  {
    id: 'homemakers',
    title: 'Homemakers',
    desc: 'Learn flexible digital skills from the comfort of home, opening doors to remote work and independent income opportunities.',
    accent: 'border-t-[#0e4ec7]',
    iconBg: 'bg-sky-50 text-[#0e4ec7]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3Z" />
      </svg>
    ),
  },
  {
    id: 'entrepreneurs',
    title: 'Entrepreneurs',
    desc: 'Develop crucial digital marketing and personal branding skills necessary to grow and scale a modern business.',
    accent: 'border-t-[#f59e0b]',
    iconBg: 'bg-amber-50 text-[#d97706]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 19h16v2H4v-2Zm2-5h3v4H6v-4Zm4.5-3h3v7h-3v-7ZM15 7h3v11h-3V7Z" />
      </svg>
    ),
  },
  {
    id: 'creators',
    title: 'Creators & Freelancers',
    desc: 'Significantly improve design, content creation, and personal branding capabilities to attract better clients globally.',
    accent: 'border-t-[#0e4ec7]',
    iconBg: 'bg-sky-50 text-[#0e4ec7]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 14h20v2H2v-2Z" />
      </svg>
    ),
  },
  {
    id: 'explorers',
    title: 'Career Explorers',
    desc: 'Learn entirely new digital skills to confidently pivot and explore new professional directions.',
    accent: 'border-t-[#f59e0b]',
    iconBg: 'bg-amber-50 text-[#d97706]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm3.9 6.1-2.1 5.3-5.3 2.1 2.1-5.3 5.3-2.1Z" />
      </svg>
    ),
  },
]

const WHY_NETGAIN = [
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
        <path d="M12 12a3.5 3.5 0 1 0-3.5-3.5A3.5 3.5 0 0 0 12 12Zm-6.5 1a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 5.5 13Zm13 0a2.5 2.5 0 1 0-2.5-2.5 2.5 2.5 0 0 0 2.5 2.5ZM12 13.5c-2.67 0-5.5 1.34-5.5 3.5v1.5h11V17c0-2.16-2.83-3.5-5.5-3.5Z" />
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

const CORE_VALUES = [
  {
    title: 'LEARN',
    desc: 'We believe that continuous learning creates endless possibilities.',
  },
  {
    title: 'SIMPLIFY',
    desc: 'We strive to make complex digital concepts easier to understand for everyone.',
  },
  {
    title: 'PRACTICE',
    desc: 'We know that knowledge only becomes truly valuable when it is applied.',
  },
  {
    title: 'GROW',
    desc: 'We actively encourage continuous personal and professional development in our community.',
  },
  {
    title: 'EMPOWER',
    desc: 'Our ultimate goal is to help learners become more confident, capable, and independent.',
  },
  {
    title: 'INTEGRITY',
    desc: 'We are committed to communicating our education and business opportunities transparently and honestly.',
  },
]

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* 1. About Banner */}
      <section className="relative w-full overflow-hidden bg-[#020c2c]">
        <img
          src="/about_banner.png"
          alt="NetGain Affiliate Campus"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020b28]/95 via-[#03123d]/75 to-transparent lg:via-[#03123d]/45"
        />

        <div className="relative z-10 mx-auto flex min-h-[340px] max-w-[1320px] items-center px-4 py-12 sm:min-h-[380px] sm:px-6 lg:min-h-[410px]">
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
              <span className="font-semibold text-white">About Us</span>
            </nav>

            <h1 className="mt-4 text-[32px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-[42px] lg:text-[48px]">
              Education That
              <br />
              Moves You <span className="text-[#fbbf24]">Forward</span>
            </h1>

            <div className="my-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#fde047] to-[#d97706]" />

            <p className="max-w-[460px] text-[14.5px] leading-relaxed text-slate-200/95 sm:text-[16px]">
              A modern online education and skill-development platform designed to make future-ready skills accessible for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* 2. About NetGain Affiliate Section (PDF Page 2) */}
      <section className="w-full bg-gradient-to-r from-[#f8fbff] via-white to-[#f1f6ff] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="mb-2.5 h-[2.5px] w-10 rounded-full bg-[#eab308]" />
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[32px]">
              About <span className="text-[#0e4ec7]">NetGain</span> Affiliate
            </h2>
            <p className="mt-3.5 text-[14.5px] leading-relaxed text-slate-700 sm:text-[15px]">
              NetGain Affiliate is a modern online education and skill-development
              platform designed to make future-ready skills accessible to
              everyone. We believe that the digital economy offers unprecedented
              opportunities, and our platform removes barriers by offering
              practical digital and professional learning tailored for
              today&apos;s dynamic environment.
            </p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-700 sm:text-[15px]">
              We focus on modern, industry-relevant skills that employers and
              businesses actively seek. Our beginner-friendly online education
              ensures you can start learning regardless of prior experience.
            </p>

            <div className="mt-6">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#fcd34d] via-[#f59e0b] to-[#d97706] px-6 py-2.5 text-[14px] font-bold text-[#0a1936] shadow-[0_4px_14px_rgba(245,158,11,0.35)] transition hover:brightness-105"
              >
                <span>Explore Courses</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-amber-400/50 bg-white shadow-[0_14px_34px_rgba(15,35,75,0.12)]">
              <img
                src="/video_icon.png"
                alt="Learn Grow Achieve with NetGain Affiliate"
                className="h-[260px] w-full object-cover object-center sm:h-[310px] lg:h-[330px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Mission & Our Vision + 4 Vision Pillars (PDF Pages 3 & 4) */}
      <section className="w-full border-t border-slate-200/70 bg-white px-4 py-12 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-[1260px] space-y-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Our Mission */}
            <div className="flex items-start gap-5 rounded-2xl border border-slate-200/85 bg-gradient-to-br from-white via-[#f9fbff] to-[#f2f6ff] p-6 shadow-[0_8px_24px_rgba(15,35,75,0.06)] transition hover:border-sky-300">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1c62e8] via-[#0d3ca3] to-[#061c54] text-[#fbbf24] shadow-[0_8px_18px_rgba(13,60,163,0.3)] ring-2 ring-sky-200/70">
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                  <path d="m16.5 7.5 4-4" />
                  <path d="M18 3h3v3" />
                </svg>
              </div>
              <div className="min-w-0">
                <h3 className="text-[19px] font-extrabold text-[#0b1f4d]">
                  Our Mission
                </h3>
                <p className="mt-0.5 text-[14px] font-bold text-[#0e4ec7]">
                  Make Skills Accessible. Make Learning Practical.
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                  To provide simple, practical, and relevant online education that
                  helps learners understand modern technologies and apply them in
                  real-world situations, bridging theoretical knowledge and
                  practical execution.
                </p>
              </div>
            </div>

            {/* Our Vision */}
            <div className="flex items-start gap-5 rounded-2xl border border-slate-200/85 bg-gradient-to-br from-white via-[#f9fbff] to-[#f2f6ff] p-6 shadow-[0_8px_24px_rgba(15,35,75,0.06)] transition hover:border-sky-300">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1c62e8] via-[#0d3ca3] to-[#061c54] text-[#fbbf24] shadow-[0_8px_18px_rgba(13,60,163,0.3)] ring-2 ring-sky-200/70">
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                </svg>
              </div>
              <div className="min-w-0">
                <h3 className="text-[19px] font-extrabold text-[#0b1f4d]">
                  Our Vision
                </h3>
                <p className="mt-0.5 text-[14px] font-bold text-[#0e4ec7]">
                  &ldquo;Building a More Skilled Digital Generation&rdquo;
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                  To become a trusted destination for practical digital education
                  and skill development, helping people become future-ready with
                  the tools of Marketing, Design, Analytics, Technology, and AI.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Vision Pillars (PDF Page 3) */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {VISION_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-2xl border border-slate-200/80 bg-[#f8fbff] p-4 transition hover:border-sky-300"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-b from-[#1e64e8] to-[#0a3699] text-[11px] font-bold text-white">
                    {pillar.num}
                  </span>
                  <h4 className="text-[14.5px] font-bold text-[#0b1f4d]">
                    {pillar.title}
                  </h4>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-slate-600">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Learning Journey (PDF Page 4) */}
      <section className="w-full bg-white px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="mx-auto max-w-[1260px] rounded-3xl bg-gradient-to-r from-[#041036] via-[#092775] to-[#041036] px-6 py-9 text-white shadow-[0_16px_38px_rgba(4,16,54,0.28)] sm:px-10 sm:py-11">
          <div className="flex items-center justify-center gap-4 text-center">
            <span className="h-[1.5px] w-12 bg-gradient-to-r from-transparent to-[#fbbf24] sm:w-28" />
            <h2 className="text-[22px] font-extrabold tracking-tight text-[#fde047] sm:text-[28px]">
              Our Learning Journey
            </h2>
            <span className="h-[1.5px] w-12 bg-gradient-to-l from-transparent to-[#fbbf24] sm:w-28" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-2">
            {JOURNEY_STEPS.map((step, index) => (
              <div key={step.id} className="contents lg:flex lg:flex-1 lg:items-start lg:justify-center lg:gap-2">
                <div className="flex flex-1 flex-col items-center text-center">
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-sky-300/60 bg-gradient-to-b from-[#0e3aa3] to-[#041442] shadow-[0_0_24px_rgba(56,189,248,0.35)]">
                    {step.icon}
                    <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#fbbf24] text-[11px] font-extrabold text-[#061233]">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[16px] font-extrabold tracking-wider text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[240px] text-[12.5px] leading-relaxed text-sky-100/85">
                    {step.desc}
                  </p>
                </div>

                {index < JOURNEY_STEPS.length - 1 && (
                  <div className="hidden pt-7 text-[#fbbf24] lg:block" aria-hidden="true">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 6 15 12 9 18" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Who Can Learn With NetGain? (PDF Page 5) */}
      <section className="w-full border-t border-slate-200/70 bg-gradient-to-b from-[#f4f8ff] via-white to-[#f6f9ff] px-4 py-12 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-[1260px]">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-[1.5px] w-12 bg-gradient-to-r from-transparent to-[#eab308] sm:w-24" />
              <h2 className="text-[24px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[30px]">
                Who Can Learn With NetGain?
              </h2>
              <span className="h-[1.5px] w-12 bg-gradient-to-l from-transparent to-[#eab308] sm:w-24" />
            </div>
            <p className="mt-1 text-[13.5px] font-medium text-slate-600 sm:text-[14.5px]">
              Learning Has No Single Starting Point
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCE_CARDS.map((card) => (
              <div
                key={card.id}
                className={`rounded-2xl border border-slate-200/90 border-t-4 ${card.accent} bg-white p-5 shadow-[0_8px_22px_rgba(15,35,75,0.05)] transition hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.iconBg}`}>
                    {card.icon}
                  </div>
                  <h3 className="text-[16px] font-extrabold text-[#0b1f4d]">
                    {card.title}
                  </h3>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-slate-600">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why NetGain Affiliate? (PDF Page 29) */}
      <section className="w-full border-t border-slate-200/70 bg-white px-4 py-12 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-[1260px]">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-[1.5px] w-14 bg-gradient-to-r from-transparent to-[#eab308] sm:w-28" />
              <h2 className="text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[31px]">
                Why NetGain Affiliate?
              </h2>
              <span className="h-[1.5px] w-14 bg-gradient-to-l from-transparent to-[#eab308] sm:w-28" />
            </div>
            <p className="mt-1 text-[13.5px] font-medium text-slate-600 sm:text-[14.5px]">
              More Than Just Online Courses
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_NETGAIN.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/85 bg-gradient-to-br from-white to-[#f8fbff] p-5 shadow-[0_8px_22px_rgba(15,35,75,0.05)] transition hover:-translate-y-0.5 hover:border-sky-300"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 ring-1 ring-sky-200/70">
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

      {/* 7. Core Values (PDF Page 28) */}
      <section className="border-t border-slate-200/70 bg-gradient-to-b from-[#f4f8ff] to-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1260px]">
          <div className="text-center">
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[32px]">
              Our Core Values
            </h2>
            <p className="mt-1.5 text-[14.5px] text-slate-600">
              What we believe in at NetGain Affiliate
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_20px_rgba(15,35,75,0.05)] transition hover:-translate-y-0.5 hover:border-sky-300"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-[#1e64e8] to-[#0a3699] text-[13px] font-bold text-white">
                    {idx + 1}
                  </span>
                  <h3 className="text-[16px] font-extrabold tracking-wide text-[#0b1f4d]">
                    {val.title}
                  </h3>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBannerSection />
    </div>
  )
}
