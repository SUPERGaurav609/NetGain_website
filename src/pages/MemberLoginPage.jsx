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

const FEATURES = [
  { labelTop: 'Online', labelBottom: 'Education', icon: 'education' },
  { labelTop: 'Affiliate', labelBottom: 'Earnings', icon: 'earnings' },
  { labelTop: 'Global', labelBottom: 'Community', icon: 'community' },
  { labelTop: 'Success', labelBottom: 'Together', icon: 'success' },
]

function FeatureIcon({ type }) {
  const cls = 'h-4 w-4 text-[#f6c445]'
  switch (type) {
    case 'education':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-6.82 8.95V16c0 2.21 3.05 4 6.82 4s6.82-1.79 6.82-4v-4.05L12 15.65l-6.82-3.7Z" />
        </svg>
      )
    case 'earnings':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 17l6-6 4 4 7-7" />
          <path d="M15 8h5v5" />
          <path d="M4 20h16" />
        </svg>
      )
    case 'community':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3Zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3Zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5Z" />
        </svg>
      )
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2Z" />
        </svg>
      )
  }
}

export default function MemberLoginPage() {
  const [emailOrId, setEmailOrId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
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
    <section className="relative flex min-h-[calc(100vh-114px)] w-full items-center justify-center bg-[#edf2f9] px-4 py-8 sm:px-6 sm:py-10">
      {/* Centered Rounded Card matching Super Admin theme */}
      <div
        className="relative z-10 flex w-full max-w-[980px] items-center overflow-hidden rounded-[22px] border border-white/80 bg-[#040d24] bg-cover bg-center bg-no-repeat px-5 py-8 shadow-[0_24px_60px_rgba(12,26,64,0.28)] sm:px-9 sm:py-10"
        style={{ backgroundImage: "url('/login_bg.png')" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030b22]/55 via-transparent to-[#030b22]/35" />

        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left Branding & Hero */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:pl-6 lg:text-left">
            <img
              src="/netgain_logo.png"
              alt="NetGain Affiliate"
              className="h-auto w-[140px] object-contain drop-shadow-[0_6px_20px_rgba(0,0,0,0.65)] sm:w-[175px]"
            />

            <div className="mt-3">
              <h1 className="text-[26px] font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.6)] sm:text-[34px]">
                Empowering{' '}
                <span className="text-[#fbbf24] lg:block">Minds.</span>
              </h1>
              <p className="mt-1 text-[19px] font-extrabold leading-[1.1] tracking-tight text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.6)] sm:text-[25px]">
                Enriching{' '}
                <span className="italic text-[#fbbf24]">Futures.</span>
              </p>
              <p className="mt-1.5 text-[12.5px] font-medium tracking-wide text-slate-100/95 sm:text-[14px]">
                Learn. Apply. Grow. Gain.
              </p>
            </div>

            <div className="mt-5 hidden grid-cols-4 gap-3 sm:grid">
              {FEATURES.map((item) => (
                <div key={item.labelTop} className="flex flex-col items-center text-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#eab308]/85 bg-[#071947]/85 shadow-[0_0_14px_rgba(234,179,8,0.3)]">
                    <FeatureIcon type={item.icon} />
                  </div>
                  <span className="mt-1 text-[10.5px] font-medium leading-tight text-slate-100">
                    {item.labelTop}
                    <br />
                    {item.labelBottom}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Glassmorphic Member Login Card */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative mt-5 w-full max-w-[360px] rounded-[20px] border-[1.5px] border-sky-300/80 bg-gradient-to-br from-[#0e3ca3]/85 via-[#08246b]/90 to-[#041442]/95 px-6 pb-5 pt-9 text-white shadow-[0_0_30px_rgba(56,189,248,0.42),inset_0_0_22px_rgba(56,189,248,0.18),0_20px_50px_rgba(2,6,23,0.75)] backdrop-blur-md">
              {/* Top Overlapping Circular Member Badge */}
              <div className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#f6c445] bg-[#061847] shadow-[0_0_22px_rgba(246,196,69,0.5)]">
                <svg className="h-7 w-7 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.33 0-6 1.73-6 3.85V19h12v-1.15C18 15.73 15.33 14 12 14Z" />
                </svg>
                <span className="absolute -bottom-0.5 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-[#f6c445] text-[#061847] shadow-md">
                  <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Z" />
                  </svg>
                </span>
              </div>

              <div className="text-center">
                <h2 className="text-[20px] font-bold tracking-tight text-white">
                  Welcome Back!
                </h2>
                <p className="mt-0.5 text-[11.5px] text-slate-200/85">
                  Sign in to your Member Portal Account
                </p>
              </div>

              {errorMsg && (
                <div className="mt-2.5 rounded-xl border border-rose-400/50 bg-rose-500/20 px-3 py-1.5 text-center text-[11px] text-rose-200">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div className="flex h-[39px] items-center overflow-hidden rounded-full border border-sky-300/45 bg-[#092463]/70 px-3.5 transition focus-within:border-[#f6c445] focus-within:ring-2 focus-within:ring-[#f6c445]/25">
                  <svg className="mr-2.5 h-4 w-4 shrink-0 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                  </svg>
                  <input
                    type="text"
                    value={emailOrId}
                    onChange={(e) => setEmailOrId(e.target.value)}
                    placeholder="Member ID (e.g. NGA0001) or Email"
                    autoComplete="email"
                    className="h-full w-full bg-transparent text-[12.5px] text-white placeholder:text-slate-300/80 focus:outline-none"
                  />
                </div>

                <div className="flex h-[39px] items-center overflow-hidden rounded-full border border-sky-300/45 bg-[#092463]/70 px-3.5 transition focus-within:border-[#f6c445] focus-within:ring-2 focus-within:ring-[#f6c445]/25">
                  <svg className="mr-2.5 h-4 w-4 shrink-0 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2Zm-7-2a2 2 0 0 1 4 0v2h-4V7Zm2 10a1.5 1.5 0 1 1 1.5-1.5A1.5 1.5 0 0 1 12 17Z" />
                  </svg>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    autoComplete="current-password"
                    className="h-full w-full bg-transparent text-[13px] text-white placeholder:text-slate-300/80 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="ml-2 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-200 transition hover:bg-white/10 hover:text-white"
                  >
                    {showPassword ? (
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-6.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-3.17 4.5" />
                        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between px-1 text-[12px]">
                  <label className="flex cursor-pointer select-none items-center gap-2 font-medium text-white">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="peer sr-only"
                    />
                    <span className="flex h-4 w-4 items-center justify-center rounded-[4px] border border-sky-300/60 bg-white/10 transition peer-checked:border-[#2563eb] peer-checked:bg-[#2563eb]">
                      {rememberMe && (
                        <svg className="h-2.5 w-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </span>
                    Remember Me
                  </label>

                  <button
                    type="button"
                    className="cursor-pointer font-medium text-[#fbbf24] transition hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-[39px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f8d568] via-[#eab308] to-[#f59e0b] text-[13.5px] font-bold text-[#081434] shadow-[0_6px_20px_rgba(245,158,11,0.42)] transition hover:brightness-105 disabled:opacity-60"
                >
                  <span>{loading ? 'Signing in...' : 'Login'}</span>
                </button>
              </form>

              <div className="my-2.5 flex items-center gap-3">
                <div className="h-px flex-1 bg-sky-300/35" />
                <span className="text-[10px] font-bold tracking-wider text-white">
                  OR
                </span>
                <div className="h-px flex-1 bg-sky-300/35" />
              </div>

              <button
                type="button"
                className="flex h-[38px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-sky-300/50 bg-[#08225c]/60 text-[12.5px] font-medium text-white transition hover:bg-[#0d2d75]/80"
              >
                <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Zm-1 14-1-4h2l-1-4 3 4h-2l1 4Z" />
                </svg>
                <span>
                  Login with <strong className="font-bold">OTP</strong>
                </span>
              </button>

              <p className="mt-3 text-center text-[11.5px] text-slate-200">
                New to NetGain?{' '}
                <Link to="/register" className="font-semibold text-[#fbbf24] hover:underline">
                  Register as Member
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
