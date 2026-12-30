import { Link } from 'react-router-dom'

const QUICK_LINKS_LEFT = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Contact', to: '/contact' },
]

const QUICK_LINKS_RIGHT = [
  { label: 'Business Plan', to: '/#business-plan' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Member Login', to: '/login' },
  { label: 'Register', to: '/register' },
]

const SOCIALS = [
  {
    name: 'YouTube',
    href: '#youtube',
    bg: 'bg-[#0f172a] border-white/25 text-white hover:bg-rose-600',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2C1.96 8.9 1.96 12 1.96 12s0 3.1.46 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.71.46-4.81.46-4.81s0-3.1-.46-4.81ZM10 15.1V8.9L15.4 12 10 15.1Z" />
      </svg>
    ),
  },
  {
    name: 'Telegram',
    href: '#telegram',
    bg: 'bg-[#0ea5e9] border-sky-300/40 text-white hover:brightness-110',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.5 4.5 2.9 11.7c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 11-7c.5-.3 1-.1.6.2l-8.9 8.1-.3 4.7c.5 0 .7-.2 1-.5l2.4-2.3 5 3.7c.9.5 1.6.2 1.8-.8l3.2-15.1c.3-1.3-.5-1.9-1.8-1.2Z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: '#facebook',
    bg: 'bg-[#1877f2] border-sky-300/40 text-white hover:brightness-110',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: '#instagram',
    bg: 'bg-gradient-to-tr from-[#f59e0b] via-[#ec4899] to-[#6366f1] border-white/25 text-white hover:brightness-110',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#linkedin',
    bg: 'bg-[#0a66c2] border-sky-300/40 text-white hover:brightness-110',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: '#x',
    bg: 'bg-[#090d16] border-white/30 text-white hover:bg-slate-800',
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden border-t-2 border-[#f59e0b]/70 bg-gradient-to-r from-[#030b26] via-[#071c54] to-[#030b26] text-white"
    >
      {/* Subtle Golden Corner Curve Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-52 rounded-tl-[100px] bg-gradient-to-tl from-[#f59e0b]/50 via-[#eab308]/20 to-transparent blur-[2px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:grid-cols-12 lg:items-stretch lg:gap-0 lg:divide-x lg:divide-sky-400/20">
          {/* Column 1: Logo */}
          <div className="flex items-center justify-start lg:col-span-3 lg:justify-center lg:pr-6">
            <a href="#home" className="inline-block">
              <img
                src="/netgain_logo.png"
                alt="NetGain Affiliate"
                className="h-20 w-auto object-contain sm:h-24"
              />
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 lg:px-7">
            <h3 className="text-[15.5px] font-bold text-white">Quick Links</h3>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[13.5px] text-slate-200">
              <ul className="space-y-1.5">
                {QUICK_LINKS_LEFT.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-[#fbbf24]"
                    >
                      <span className="text-[10px] text-[#fbbf24]">▸</span>
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-1.5">
                {QUICK_LINKS_RIGHT.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link
                        to={link.to}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-[#fbbf24]"
                      >
                        <span className="text-[10px] text-[#fbbf24]">▸</span>
                        <span>{link.label}</span>
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-[#fbbf24]"
                      >
                        <span className="text-[10px] text-[#fbbf24]">▸</span>
                        <span>{link.label}</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Follow Us */}
          <div className="lg:col-span-4 lg:px-7">
            <h3 className="text-[15.5px] font-bold text-white">Follow Us</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  title={social.name}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border shadow-sm transition hover:-translate-y-0.5 ${social.bg}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="lg:col-span-2 lg:pl-7">
            <h3 className="text-[15.5px] font-bold text-white">Get in Touch</h3>
            <p className="mt-2.5 text-[12.5px] text-slate-300">
              Lucknow, UP – 226001
            </p>
            <a
              href="tel:+919140912345"
              className="mt-1 block text-[12.5px] font-semibold text-white hover:text-[#fbbf24]"
            >
              +91 91409 12345
            </a>
            <a
              href="mailto:support@netgainaffiliate.com"
              className="mt-1 inline-block text-[12px] font-medium text-[#fbbf24] hover:underline"
            >
              support@netgainaffiliate.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="relative z-10 border-t border-sky-400/25 bg-[#02081e]/75">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-4 py-3.5 text-[12.5px] text-slate-300 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} NetGain Affiliate. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 text-slate-300">
            <span>This software designed by</span>
            <a
              href="https://digicoders.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 transition"
            >
              <img
                src="/DIGICODERS%20LOGO.jpg.jpeg"
                alt="Team DigiCoders"
                className="h-8 w-auto rounded bg-white px-1 py-0.5 object-contain shadow-xs"
              />
              <span className="flex flex-col text-left leading-tight">
                <span className="text-[12.5px] font-bold tracking-wider text-white uppercase transition group-hover:text-[#fbbf24]">
                  TEAM DIGICODERS
                </span>
                <span className="text-[11px] font-medium italic text-emerald-400">
                  A Trusted Brand
                </span>
              </span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-slate-200">
            <Link to="/terms" className="transition hover:text-[#fbbf24]">
              Terms &amp; Conditions
            </Link>
            <span className="text-slate-500">|</span>
            <Link to="/privacy" className="transition hover:text-[#fbbf24]">
              Privacy Policy
            </Link>
            <span className="text-slate-500">|</span>
            <Link to="/refund-policy" className="transition hover:text-[#fbbf24]">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
