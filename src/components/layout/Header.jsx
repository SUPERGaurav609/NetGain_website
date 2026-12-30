import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const NAV_LINKS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'courses', label: 'Courses', to: '/courses' },
  { id: 'contact', label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const isNavActive = (item) => {
    if (item.id === 'about') return location.pathname === '/about'
    if (item.id === 'courses') return location.pathname === '/courses'
    if (item.id === 'contact') return location.pathname === '/contact'
    if (item.id === 'home') return location.pathname === '/' && !location.hash
    return location.pathname === '/' && location.hash === item.to.slice(1)
  }

  const handleNavClick = (e, item) => {
    setMobileOpen(false)
    if (item.to.startsWith('/#')) {
      e.preventDefault()
      const targetId = item.to.slice(2)
      if (location.pathname !== '/') {
        navigate(`/#${targetId}`)
      } else {
        navigate(`/#${targetId}`, { replace: true })
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-[0_2px_16px_rgba(15,23,42,0.05)] backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src="/netgain_logo.png"
            alt="NetGain Affiliate"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </Link>

        {/* Desktop Center Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-slate-200/85 bg-[#f4f7fc] p-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isNavActive(item)
            return (
              <Link
                key={item.id}
                to={item.to}
                onClick={(e) => handleNavClick(e, item)}
                className={`rounded-full px-5 py-1.5 text-[13.5px] font-semibold whitespace-nowrap transition ${
                  active
                    ? 'bg-gradient-to-r from-[#0e44b5] to-[#08308a] text-white shadow-[0_3px_10px_rgba(14,68,181,0.28)]'
                    : 'text-[#0f234b] hover:bg-white hover:text-[#0e44b5]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <Link
            to="/login"
            className="group flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-50/90 px-4 py-2 text-[13.5px] font-semibold whitespace-nowrap text-[#0f234b] transition hover:border-sky-300 hover:bg-sky-50 hover:text-[#0e44b5]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-[#0e44b5] transition group-hover:bg-sky-200">
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2c-3.87 0-7 2.02-7 4.5V20h14v-1.5c0-2.48-3.13-4.5-7-4.5Z" />
              </svg>
            </span>
            <span>Sign In</span>
          </Link>

          <Link
            to="/register"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#fcd34d] via-[#f59e0b] to-[#d97706] px-5 py-2 text-[13.5px] font-bold whitespace-nowrap text-[#0a1936] shadow-[0_4px_14px_rgba(245,158,11,0.35)] transition hover:brightness-105"
          >
            <span>Register</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-[#0f234b] transition hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item)
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`rounded-xl px-4 py-2.5 text-[14px] transition ${
                    active
                      ? 'bg-gradient-to-r from-[#0e44b5] to-[#08308a] font-semibold text-white'
                      : 'font-medium text-[#0f234b] hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-200 pt-4 sm:flex-row">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-300 px-4 py-2.5 text-[14px] font-semibold text-[#0f234b] hover:bg-slate-50"
            >
              <span>Sign In</span>
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#fcd34d] via-[#f59e0b] to-[#d97706] px-5 py-2.5 text-[14px] font-semibold text-[#0a1936] shadow-[0_4px_14px_rgba(245,158,11,0.3)]"
            >
              <span>Register →</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
