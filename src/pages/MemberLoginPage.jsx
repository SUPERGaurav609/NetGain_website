import { useState } from 'react'
import { Link } from 'react-router-dom'
import { loginMemberApi } from '../services/memberAuthService'

function resolvePortalUrl() {
  const isLocal =
    typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname)
  const fallback = isLocal ? 'http://localhost:5173' : 'https://net-gain-panel.vercel.app'
  const configured = (import.meta.env.VITE_PORTAL_URL || fallback).replace(/\/+$/, '')
  if (typeof window !== 'undefined' && configured === window.location.origin) {
    if (window.location.port === '5173') return `${window.location.protocol}//${window.location.hostname}:5174`
    if (window.location.port === '5174') return `${window.location.protocol}//${window.location.hostname}:5173`
  }
  return configured
}

const PORTAL_URL = resolvePortalUrl()

const JOURNEY_POINTS = [
  'Access Your Courses',
  'Track Your Progress',
  'Earn Rewards',
  'Grow Your Skills',
]

export default function MemberLoginPage() {
  const [emailOrId, setEmailOrId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    if (!emailOrId.trim() || !password) {
      setErrorMsg('Please enter Member ID / Email and password.')
      return
    }

    setLoading(true)
    try {
      const res = await loginMemberApi({
        emailOrId: emailOrId.trim(),
        password,
      })
      if (res?.token) {
        const m = res.member || {}
        const slimMember = {
          _id: m._id,
          id: m.id,
          memberCode: m.memberCode,
          referralCode: m.referralCode,
          name: m.name,
          fullName: m.fullName,
          email: m.email,
          mobile: m.mobile,
          package: m.package,
          rank: m.rank,
          status: m.status,
          kycStatus: m.kycStatus,
          walletBalance: m.walletBalance,
          totalEarnings: m.totalEarnings,
          leftPv: m.leftPv,
          rightPv: m.rightPv,
          directs: m.directs,
        }
        const encodedMember = btoa(unescape(encodeURIComponent(JSON.stringify(slimMember))))
        window.location.replace(
          `${PORTAL_URL}/member/sso#token=${encodeURIComponent(res.token)}&m=${encodeURIComponent(encodedMember)}`,
        )
      } else {
        setErrorMsg('Login succeeded but session token was missing.')
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="grid min-h-[calc(100vh-114px)] w-full grid-cols-1 bg-white lg:grid-cols-12">
      {/* Left Full-Height Graphic + Branding Column */}
      <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#02113a] lg:col-span-7 lg:min-h-[640px]">
        {/* Background Graphic anchored right-bottom so the character, cap, and books never crop */}
        <img
          src="/login_bg.png"
          alt="NetGain Affiliate Learning Journey"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right-bottom sm:object-right"
        />
        {/* Smooth left gradient so text & logo stay crisp over the dark-blue graphic */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#02113a] via-[#03184d]/80 to-transparent lg:w-[68%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f59e0b]/25 to-transparent"
        />

        {/* Foreground Branding & Highlights */}
        <div className="relative z-10 flex h-full flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
          <div>
            <img
              src="/netgain_logo.png"
              alt="NetGain Affiliate"
              className="h-14 w-auto object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)] sm:h-16"
            />

            <div className="mt-7 max-w-[360px]">
              <h2 className="text-[28px] font-extrabold leading-[1.15] tracking-tight text-white sm:text-[34px]">
                Welcome Back!
                <span className="block">Continue Your</span>
                <span className="block text-[#fbbf24]">Learning Journey</span>
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-sky-100/90 sm:text-[14.5px]">
                Login to access your courses, track progress and achieve more.
              </p>

              <ul className="mt-6 space-y-2.5">
                {JOURNEY_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-[13.5px] font-medium text-white">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fbbf24] text-[#06153c]">
                      <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <p className="inline-block border-b-2 border-[#fbbf24]/80 pb-1 text-[16px] font-bold italic tracking-wide text-[#fde047] sm:text-[18px]">
              Learn • Earn • Lead
            </p>
          </div>
        </div>
      </div>

      {/* Right Full-Height Member Login Form Column */}
      <div className="flex flex-col justify-center bg-white px-6 py-10 sm:px-12 sm:py-14 lg:col-span-5 lg:px-14">
        <div className="mx-auto w-full max-w-[400px]">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1 text-[11.5px] font-semibold text-[#0e4ec7]">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.33 0-6 1.73-6 3.85V19h12v-1.15C18 15.73 15.33 14 12 14Z" />
              </svg>
              Member Login
            </span>
            <h1 className="mt-3 text-[26px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[30px]">
              Login to <span className="text-[#0e4ec7]">NetGain Affiliate</span>
            </h1>
            <p className="mt-1.5 text-[13.5px] text-slate-500">
              Enter your details to access your member account
            </p>
          </div>

          {errorMsg && (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-center text-[12.5px] font-medium text-rose-700">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="member-login-id" className="mb-1.5 block text-[12.5px] font-semibold text-slate-700">
                Member ID or Email
              </label>
              <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-[#f8fafc] px-3.5 transition focus-within:border-[#0e4ec7] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0e4ec7]/15">
                <svg className="mr-3 h-4.5 w-4.5 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                </svg>
                <input
                  id="member-login-id"
                  type="text"
                  value={emailOrId}
                  onChange={(e) => setEmailOrId(e.target.value)}
                  placeholder="Member ID (e.g. NGA0001) or Email"
                  autoComplete="email"
                  className="h-full w-full bg-transparent text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="member-login-password" className="mb-1.5 block text-[12.5px] font-semibold text-slate-700">
                Password
              </label>
              <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-[#f8fafc] px-3.5 transition focus-within:border-[#0e4ec7] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0e4ec7]/15">
                <svg className="mr-3 h-4.5 w-4.5 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2Zm-7-2a2 2 0 0 1 4 0v2h-4V7Zm2 10a1.5 1.5 0 1 1 1.5-1.5A1.5 1.5 0 0 1 12 17Z" />
                </svg>
                <input
                  id="member-login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="h-full w-full bg-transparent text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="ml-2 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700"
                >
                  {showPassword ? (
                    <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-6.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-3.17 4.5" />
                      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0e4ec7] to-[#08389a] text-[14.5px] font-bold text-white shadow-[0_8px_22px_rgba(14,78,199,0.28)] transition hover:brightness-105 disabled:opacity-60"
            >
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              <span>{loading ? 'Signing in...' : 'Login'}</span>
            </button>
          </form>

          <p className="mt-6 text-center text-[13px] text-slate-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-bold text-[#0e4ec7] hover:underline">
              Join Now
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
