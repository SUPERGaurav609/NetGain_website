import { useState } from 'react'
import { Link } from 'react-router-dom'

const CONTACT_CARDS = [
  {
    id: 'call',
    title: 'Call Us',
    primary: '+91 91409 12345',
    secondary: 'Mon - Sat : 9 AM - 7 PM',
    href: 'tel:+919140912345',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
      </svg>
    ),
  },
  {
    id: 'email',
    title: 'Email Us',
    primary: 'support@netgainaffiliate.com',
    secondary: 'We reply within 24 hours',
    href: 'mailto:support@netgainaffiliate.com',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm8 7.5L20 6H4l8 5.5Z" />
      </svg>
    ),
  },
  {
    id: 'office',
    title: 'Our Office',
    primary: 'Lucknow, Uttar Pradesh',
    secondary: 'India - 226001',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
      </svg>
    ),
  },
  {
    id: 'support',
    title: 'Live Support',
    primary: 'Chat with us',
    secondary: 'Mon - Sat : 9 AM - 7 PM',
    href: 'http://localhost:5173/login',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Zm-3 10H7v-2h10v2Zm0-3H7V7h10v2Z" />
      </svg>
    ),
  },
]

const FAQS = [
  {
    id: 'join',
    question: 'How can I join NetGain Affiliate?',
    answer:
      'Click "Get Started" or "Join Now", select your preferred Learning Course (Basic ₹2,499, Standard ₹4,999, or Premium ₹9,999), complete registration and KYC details, and your account will be activated after verification.',
  },
  {
    id: 'earn',
    question: 'How do I earn through NetGain?',
    answer:
      'Eligible participants earn via Direct Referral (20%), Matching Income (10% across up to 3 levels; 2:1 first pair then 1:1), Level Income (up to 10% across 15 levels), Weekly Bonus (2% CTO), Leadership Bonus (5% CTO), and Rank Rewards. Incentives depend on qualifying sales and company terms.',
  },
  {
    id: 'courses',
    question: 'What are the learning course plans?',
    answer:
      'We offer three course tiers: Basic (₹2,499 • 1 PV • 3 courses • 7 levels), Standard (₹4,999 • 2 PV • 5 courses • 10 levels), and Premium (₹9,999 • 4 PV • all 9 digital skill categories • 15 levels).',
  },
  {
    id: 'withdrawals',
    question: 'What is the withdrawal policy and minimum limit?',
    answer:
      'Withdrawal requests can be submitted 24×7 and eligible withdrawals are processed within 24 hours. The minimum withdrawal limit is ₹100, and processed transactions are subject to 2% TDS as per income tax laws.',
  },
  {
    id: 'eligibility',
    question: 'What is the Direct Sales eligibility rule?',
    answer:
      '1 Direct Sale opens 1 level, while 10 Direct Sales unlock all level incomes and rank-associated rewards (Silver through Director). Weekly Bonus requires 3 compulsory direct sales in that week.',
  },
  {
    id: 'support',
    question: 'Is there any support available?',
    answer:
      'Yes! Our support desk is available Monday to Saturday from 9:00 AM to 7:00 PM via phone (+91 91409 12345), email (support@netgainaffiliate.com), and the Help & Support ticket system inside the Member Portal.',
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [openFaqs, setOpenFaqs] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return
    }
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', category: '', message: '' })
  }

  const toggleFaq = (id) => {
    setOpenFaqs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const toggleAllFaqs = () => {
    if (openFaqs.length === FAQS.length) {
      setOpenFaqs([])
    } else {
      setOpenFaqs(FAQS.map((f) => f.id))
    }
  }

  return (
    <div className="bg-[#f4f7fc]">
      {/* Hero Banner (Using About Us Banner Image) */}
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
              <span className="font-semibold text-white">Contact Us</span>
            </nav>

            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-[44px] lg:text-[50px]">
              Contact <span className="text-[#fbbf24]">Us</span>
            </h1>

            <div className="my-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#fde047] to-[#d97706]" />

            <p className="max-w-[440px] text-[14.5px] leading-relaxed text-slate-200/95 sm:text-[16px]">
              We&apos;re here to help! Get in touch with us for any queries, course guidance, or affiliate support.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-white">
              <span className="text-[#fbbf24]" aria-hidden="true">🤝</span>
              <span>Let&apos;s Grow Together</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Contact Info Cards */}
      <section className="mx-auto max-w-[1260px] px-4 pt-8 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_CARDS.map((card) => {
            const inner = (
              <div className="flex h-full items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_8px_24px_rgba(15,35,75,0.06)] transition hover:-translate-y-0.5 hover:border-sky-300">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1c62e8] via-[#0d3ca3] to-[#061c54] text-white shadow-[0_6px_14px_rgba(13,60,163,0.28)]">
                  {card.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-slate-500">
                    {card.title}
                  </p>
                  <p className="truncate text-[14.5px] font-extrabold text-[#0b1f4d]">
                    {card.primary}
                  </p>
                  <p className="truncate text-[12px] text-slate-500">
                    {card.secondary}
                  </p>
                </div>
              </div>
            )

            return card.href ? (
              <a key={card.id} href={card.href} className="block">
                {inner}
              </a>
            ) : (
              <div key={card.id}>{inner}</div>
            )
          })}
        </div>
      </section>

      {/* Send Us a Message + Office Address & Map */}
      <section className="mx-auto max-w-[1260px] px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Send Us a Message Form Card */}
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-sky-400/30 border-b-2 border-b-[#f59e0b]/80 bg-gradient-to-br from-[#061848] via-[#0a2b7c] to-[#041036] p-6 text-white shadow-[0_18px_42px_rgba(4,16,54,0.28)] sm:p-8 lg:col-span-6">
            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/30 bg-sky-400/20 text-[#fbbf24]">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </span>
                <h2 className="text-[24px] font-extrabold tracking-tight sm:text-[27px]">
                  Send Us a <span className="text-[#fbbf24]">Message</span>
                </h2>
              </div>

              <p className="mt-2 text-[13.5px] leading-relaxed text-sky-100/85">
                Have a question or need assistance? Fill out the form below and we&apos;ll get back to you shortly.
              </p>

              {submitted && (
                <div className="mt-4 rounded-xl border border-emerald-400/50 bg-emerald-500/20 px-4 py-2.5 text-[13px] text-emerald-100">
                  Thank you! Your message has been received. Our support team will contact you within 24 hours.
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className="flex h-[44px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 text-slate-800 shadow-xs transition focus-within:border-[#fbbf24] focus-within:ring-2 focus-within:ring-[#fbbf24]/35">
                      <svg className="h-4 w-4 shrink-0 text-[#0e4ec7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2c-3.87 0-7 2.02-7 4.5V20h14v-1.5c0-2.48-3.13-4.5-7-4.5Z" />
                      </svg>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Your Name *"
                        className="h-full w-full bg-transparent text-[13.5px] text-slate-800 placeholder:text-slate-500 focus:outline-none"
                      />
                    </div>

                    <div className="flex h-[44px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 text-slate-800 shadow-xs transition focus-within:border-[#fbbf24] focus-within:ring-2 focus-within:ring-[#fbbf24]/35">
                      <svg className="h-4 w-4 shrink-0 text-[#0e4ec7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm8 7.5L20 6H4l8 5.5Z" />
                      </svg>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                        placeholder="Your Email *"
                        className="h-full w-full bg-transparent text-[13.5px] text-slate-800 placeholder:text-slate-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className="flex h-[44px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 text-slate-800 shadow-xs transition focus-within:border-[#fbbf24] focus-within:ring-2 focus-within:ring-[#fbbf24]/35">
                      <svg className="h-4 w-4 shrink-0 text-[#0e4ec7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M4 6h16v2H4V6Zm0 5h16v2H4v-2Zm0 5h10v2H4v-2Z" />
                      </svg>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
                        placeholder="Subject *"
                        className="h-full w-full bg-transparent text-[13.5px] text-slate-800 placeholder:text-slate-500 focus:outline-none"
                      />
                    </div>

                    <div className="flex h-[44px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 text-slate-800 shadow-xs transition focus-within:border-[#fbbf24] focus-within:ring-2 focus-within:ring-[#fbbf24]/35">
                      <svg className="h-4 w-4 shrink-0 text-[#0e4ec7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 3.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0Z" />
                      </svg>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value }))}
                        aria-label="Select Category"
                        className="h-full w-full cursor-pointer bg-transparent text-[13.5px] text-slate-700 focus:outline-none"
                      >
                        <option value="">Select Category</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Learning Courses">Learning Courses</option>
                        <option value="Affiliate Business Plan">Affiliate Business Plan</option>
                        <option value="KYC & Withdrawals">KYC &amp; Withdrawals</option>
                        <option value="Technical Issue">Technical Issue</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-slate-800 shadow-xs transition focus-within:border-[#fbbf24] focus-within:ring-2 focus-within:ring-[#fbbf24]/35">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#0e4ec7]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Zm-3 9H7V9h10v2Zm-4 4H7v-2h6v2Z" />
                    </svg>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Your Message *"
                      className="w-full resize-none bg-transparent text-[13.5px] text-slate-800 placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#fcd34d] via-[#f59e0b] to-[#d97706] px-8 py-3 text-[14.5px] font-bold text-[#0a1936] shadow-[0_6px_20px_rgba(245,158,11,0.4)] transition hover:brightness-105"
                  >
                    <span>Send Message</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right: Office Address & Map */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Office Address Card */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-[#f9fbff] to-[#eef4ff] p-6 shadow-[0_10px_28px_rgba(15,35,75,0.06)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-[#0e4ec7]">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M4 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5h2a2 2 0 0 1 2 2v11h-4v-4h-4v4H4Zm4-14v2h2V8H8Zm0 4v2h2v-2H8Zm4-4v2h2V8h-2Zm0 4v2h2v-2h-2Z" />
                      </svg>
                    </span>
                    <h2 className="text-[20px] font-extrabold text-[#0b1f4d]">
                      Our Office Address
                    </h2>
                  </div>

                  <p className="mt-3 text-[15px] font-bold text-[#0b1f4d]">
                    NetGain Affiliate
                  </p>
                  <p className="text-[13.5px] text-slate-600">
                    Lucknow, Uttar Pradesh – 226001
                  </p>
                  <p className="text-[13.5px] text-slate-600">India</p>

                  <div className="mt-4 flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-[#0e4ec7]">
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 10.4 3.3 2-.8 1.3L11 13V7h2v5.4Z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-[13.5px] font-bold text-[#0b1f4d]">
                        Working Hours
                      </p>
                      <p className="text-[12.5px] text-slate-600">
                        Monday – Saturday
                      </p>
                      <p className="text-[12.5px] text-slate-600">
                        9:00 AM – 7:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                {/* Decorative 3D Map Pin Illustration */}
                <div className="hidden shrink-0 sm:block" aria-hidden="true">
                  <svg className="h-32 w-32 drop-shadow-md" viewBox="0 0 120 120">
                    <polygon points="15,85 60,65 105,85 60,108" fill="#dbeafe" stroke="#60a5fa" strokeWidth="2" />
                    <polygon points="25,85 60,69 95,85 60,102" fill="#eff6ff" />
                    <path d="M60 20c-13.8 0-25 11.2-25 25 0 18.7 25 42 25 42s25-23.3 25-42c0-13.8-11.2-25-25-25Z" fill="#ef4444" />
                    <circle cx="60" cy="44" r="10" fill="#ffffff" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_10px_28px_rgba(15,35,75,0.06)]">
              <iframe
                title="NetGain Affiliate Lucknow Office Map"
                src="https://www.google.com/maps?q=Lucknow,Uttar+Pradesh,226001&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[220px] w-full border-0 sm:h-[250px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="mx-auto max-w-[1260px] px-4 pb-8 sm:px-6">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_10px_28px_rgba(15,35,75,0.05)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1c62e8] to-[#0a3699] text-white">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Zm-7 12h-2v-2h2v2Zm0-4h-2V6h2v4Z" />
                </svg>
              </span>
              <div>
                <h2 className="text-[22px] font-extrabold text-[#0b1f4d] sm:text-[25px]">
                  Frequently Asked <span className="text-[#0e4ec7]">Questions</span>
                </h2>
                <p className="text-[13px] text-slate-600">
                  Find quick answers to common questions about NetGain Affiliate.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleAllFaqs}
              className="cursor-pointer rounded-full border border-slate-300 bg-white px-4 py-2 text-[13px] font-bold text-[#0b1f4d] transition hover:border-sky-400 hover:bg-sky-50"
            >
              {openFaqs.length === FAQS.length ? 'Collapse All ↑' : 'View All FAQs →'}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {FAQS.map((faq) => {
              const isOpen = openFaqs.includes(faq.id)
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-slate-200/90 bg-[#f9fbff] transition hover:border-sky-300"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left"
                  >
                    <span className="text-[14px] font-bold text-[#0b1f4d]">
                      {faq.question}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-[15px] font-bold text-[#0e4ec7]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200/80 px-4 py-3 text-[13px] leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom Trophy CTA Banner */}
      <section className="mx-auto max-w-[1260px] px-4 pb-10 sm:px-6 sm:pb-12">
        <div className="relative overflow-hidden rounded-3xl border-b-2 border-[#f59e0b]/80 bg-gradient-to-r from-[#041036] via-[#092775] to-[#041036] px-6 py-6 text-white shadow-[0_14px_34px_rgba(4,16,54,0.28)] sm:px-10">
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-400/15 text-[#fbbf24] ring-1 ring-amber-400/35">
                <svg className="h-9 w-9" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2Z" />
                </svg>
              </div>
              <div>
                <h2 className="text-[22px] font-extrabold tracking-tight sm:text-[26px]">
                  Start Your <span className="text-[#fbbf24]">Learning Journey</span> Today!
                </h2>
                <p className="mt-0.5 text-[13.5px] text-sky-100/85">
                  Join NetGain Affiliate and build a brighter future with us.
                </p>
              </div>
            </div>

            <Link
              to="/register"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-b from-[#fcd34d] via-[#f59e0b] to-[#d97706] px-7 py-2.5 text-[14px] font-bold text-[#0a1936] shadow-[0_6px_18px_rgba(245,158,11,0.4)] transition hover:brightness-105"
            >
              <span>Join Now</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
