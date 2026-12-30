import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { registerMemberApi } from '../services/memberAuthService'

const PACKAGES = [
  { id: 'Basic', label: 'Basic', price: '₹2,499', pv: '1 PV', levels: '7 Levels' },
  { id: 'Standard', label: 'Standard', price: '₹4,999', pv: '2 PV', levels: '10 Levels' },
  { id: 'Premium', label: 'Premium', price: '₹9,999', pv: '4 PV', levels: '15 Levels' },
]

const STEPS = [
  { num: 1, title: 'Courses' },
  { num: 2, title: 'Personal & Referral' },
  { num: 3, title: 'KYC & Bank' },
]

export default function MemberRegisterPage() {
  const [searchParams] = useSearchParams()
  const pkgParam = searchParams.get('package')
  const defaultPkg = ['Basic', 'Standard', 'Premium'].includes(pkgParam)
    ? pkgParam
    : 'Standard'

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [submittedMember, setSubmittedMember] = useState(null)
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    dob: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    referralId: '',
    placement: 'L1 - Left',
    package: defaultPkg,
    pan: '',
    aadhaar: '',
    bankName: '',
    accountNo: '',
    ifsc: '',
    documentImage: '',
    password: '',
  })

  const handleDocUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg('KYC document image must be under 2MB.')
      return
    }
    setErrorMsg('')
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((p) => ({ ...p, documentImage: reader.result }))
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    if (step < 3) {
      setStep((s) => s + 1)
      return
    }
    setLoading(true)
    try {
      const res = await registerMemberApi(form)
      setSubmittedMember(res.member)
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      className="relative flex min-h-[calc(100vh-114px)] w-full items-center justify-center bg-[#040d24] bg-cover bg-center px-4 py-8 sm:px-6 sm:py-10"
      style={{ backgroundImage: "url('/login_bg.png')" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#030b22]/75 backdrop-blur-[2px]" />

      <div className="relative z-10 w-full max-w-[780px] rounded-[22px] border border-sky-300/50 bg-gradient-to-b from-[#0b2a75]/95 via-[#071c4f]/96 to-[#041030]/98 p-5 text-white shadow-[0_0_40px_rgba(56,189,248,0.22)] backdrop-blur-md sm:p-7">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-400/20 pb-3.5">
          <div className="flex items-center gap-3">
            <img src="/netgain_logo.png" alt="NetGain Affiliate" className="h-10 w-auto object-contain" />
            <div>
              <h1 className="text-[18px] font-semibold text-white sm:text-[20px]">
                Member Registration &amp; KYC
              </h1>
              <p className="text-[11.5px] text-sky-200/80">
                Complete your profile &amp; KYC details for Super Admin approval
              </p>
            </div>
          </div>

          <Link
            to="/login"
            className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3.5 py-1.5 text-[12px] font-medium text-sky-200 transition hover:border-amber-400/60 hover:text-white"
          >
            ← Back to Login
          </Link>
        </div>

        {submittedMember ? (
          <div className="py-7 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-emerald-400 bg-emerald-500/20 text-emerald-300">
              <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="mt-3.5 text-[20px] font-semibold text-white">
              Registration &amp; KYC Submitted!
            </h2>
            <p className="mt-1 text-[13px] text-sky-200/85">
              Your Generated Member / Referral ID:{' '}
              <strong className="text-[#fbbf24]">{submittedMember.referralCode}</strong> ({submittedMember.email})
            </p>
            {submittedMember.parentCode && (
              <p className="mt-1 text-[12px] text-emerald-300">
                Linked Parent / Sponsor: <strong>{submittedMember.sponsor} ({submittedMember.parentCode})</strong>
              </p>
            )}
            <p className="mx-auto mt-1.5 max-w-[460px] text-[12px] text-slate-300">
              Your KYC request has been saved to MongoDB and sent to the <strong className="text-white">Super Admin KYC Queue</strong>. Once approved, you can sign in to your Member Portal.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Link
                to="/login"
                className="rounded-xl bg-gradient-to-r from-[#f8d568] via-[#eab308] to-[#d97706] px-6 py-2 text-[13px] font-semibold text-[#061233]"
              >
                Go to Login
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* 3-Step Indicator */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {STEPS.map((s) => {
                const active = step === s.num
                const done = step > s.num
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setStep(s.num)}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border py-2 text-[12px] font-medium transition ${
                      active
                        ? 'border-[#fbbf24] bg-amber-400/15 text-[#fbbf24]'
                        : done
                          ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                          : 'border-sky-400/20 bg-[#081c4f]/60 text-slate-300'
                    }`}
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[11px] font-semibold">
                      {done ? '✓' : s.num}
                    </span>
                    <span className="hidden sm:inline">{s.title}</span>
                  </button>
                )
              })}
            </div>

            {errorMsg && (
              <div className="mt-3 rounded-xl border border-rose-400/50 bg-rose-500/20 px-3.5 py-2 text-center text-[12px] text-rose-200">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4">
              {/* Step 1: Course Selection */}
              {step === 1 && (
                <div className="space-y-4">
                  <p className="text-[12.5px] font-medium text-amber-300">
                    Select Membership Course Plan
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {PACKAGES.map((pkg) => {
                      const selected = form.package === pkg.id
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, package: pkg.id }))}
                          className={`cursor-pointer rounded-xl border p-4 text-left transition ${
                            selected
                              ? 'border-[#fbbf24] bg-amber-400/15 shadow-[0_0_16px_rgba(251,191,36,0.2)]'
                              : 'border-sky-400/25 bg-[#081c4f]/65 hover:border-sky-300/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[15px] font-semibold text-white">{pkg.label}</span>
                            <span className="text-[11px] font-medium text-[#fbbf24]">{pkg.pv}</span>
                          </div>
                          <p className="mt-2 text-[22px] font-semibold text-white">{pkg.price}</p>
                          <p className="mt-1 text-[11.5px] text-sky-200/75">{pkg.levels} Income Eligibility</p>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Personal & Optional Referral ID */}
              {step === 2 && (
                <div className="space-y-3">
                  <p className="text-[12.5px] font-medium text-amber-300">
                    Personal &amp; Referral Details
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="Full Name *"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="Email Address *"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={form.mobile}
                      onChange={(e) => setForm((p) => ({ ...p, mobile: e.target.value }))}
                      placeholder="Mobile Number *"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="date"
                      value={form.dob}
                      onChange={(e) => setForm((p) => ({ ...p, dob: e.target.value }))}
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={form.referralId}
                      onChange={(e) => setForm((p) => ({ ...p, referralId: e.target.value.toUpperCase() }))}
                      placeholder="Referral ID (Optional)"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] uppercase text-white placeholder:normal-case placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <select
                      value={form.placement}
                      onChange={(e) => setForm((p) => ({ ...p, placement: e.target.value }))}
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/90 px-3 py-2 text-[12.5px] text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option>L1 - Left</option>
                      <option>L1 - Right</option>
                    </select>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                      placeholder="Address"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none sm:col-span-2"
                    />
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                      placeholder="City"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={form.state}
                      onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                      placeholder="State"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={form.pincode}
                      onChange={(e) => setForm((p) => ({ ...p, pincode: e.target.value }))}
                      placeholder="Pincode"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={form.password}
                      onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                      placeholder="Create Password (min 6) *"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: KYC & Bank Details */}
              {step === 3 && (
                <div className="space-y-3">
                  <p className="text-[12.5px] font-medium text-amber-300">
                    KYC &amp; Bank Details (Sent to Super Admin for Verification)
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    <input
                      type="text"
                      required
                      value={form.pan}
                      onChange={(e) => setForm((p) => ({ ...p, pan: e.target.value }))}
                      placeholder="PAN Number *"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] uppercase text-white placeholder:normal-case placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={form.aadhaar}
                      onChange={(e) => setForm((p) => ({ ...p, aadhaar: e.target.value }))}
                      placeholder="Aadhaar Number *"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={form.bankName}
                      onChange={(e) => setForm((p) => ({ ...p, bankName: e.target.value }))}
                      placeholder="Bank Name *"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={form.accountNo}
                      onChange={(e) => setForm((p) => ({ ...p, accountNo: e.target.value }))}
                      placeholder="Bank Account Number *"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] text-white placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none sm:col-span-2"
                    />
                    <input
                      type="text"
                      required
                      value={form.ifsc}
                      onChange={(e) => setForm((p) => ({ ...p, ifsc: e.target.value }))}
                      placeholder="IFSC Code *"
                      className="rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-2 text-[12.5px] uppercase text-white placeholder:normal-case placeholder:text-slate-300/65 focus:border-amber-400 focus:outline-none"
                    />
                    <div className="sm:col-span-3">
                      <label className="mb-1 block text-[11.5px] text-sky-200/85">
                        Upload KYC Proof / Cancelled Cheque (Base64 stored in DB, Optional)
                      </label>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleDocUpload}
                        className="w-full rounded-xl border border-sky-400/35 bg-[#081c4f]/80 px-3 py-1.5 text-[12px] text-slate-200"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Footer Navigation */}
              <div className="mt-5 flex items-center justify-between border-t border-sky-400/20 pt-3.5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="cursor-pointer rounded-xl border border-sky-400/35 bg-[#081c4f]/70 px-4 py-2 text-[12.5px] font-medium text-slate-200 hover:bg-[#0d2a73]/80"
                  >
                    ← Previous
                  </button>
                ) : (
                  <span className="text-[11.5px] text-sky-200/75">
                    Selected: <strong className="text-[#fbbf24]">{form.package}</strong>
                  </span>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="cursor-pointer rounded-xl bg-gradient-to-r from-[#f8d568] via-[#eab308] to-[#d97706] px-6 py-2 text-[12.5px] font-semibold text-[#061233] shadow-[0_4px_16px_rgba(234,179,8,0.35)] transition hover:brightness-105 disabled:opacity-60"
                >
                  {step < 3 ? 'Continue →' : loading ? 'Submitting...' : 'Register & Submit KYC'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  )
}
