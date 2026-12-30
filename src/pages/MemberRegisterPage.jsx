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

const REGISTER_POINTS = [
  '9 Digital Skill Categories',
  'Unique Member & Referral ID',
  'Fast Super Admin KYC Approval',
  '24×7 Portal & Earnings Tracking',
]

const INPUT_CLS =
  'w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-3.5 py-2.5 text-[13px] text-slate-800 placeholder:text-slate-400 transition focus:border-[#0e4ec7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0e4ec7]/15'

export default function MemberRegisterPage() {
  const [searchParams] = useSearchParams()
  const pkgParam = searchParams.get('package')
  const refParam = (searchParams.get('ref') || '').trim().toUpperCase()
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
    referralId: refParam,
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
    <section className="grid min-h-[calc(100vh-114px)] w-full grid-cols-1 bg-white lg:grid-cols-12">
      {/* Left Full-Height Graphic + Branding Column */}
      <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden bg-[#02113a] lg:col-span-5 lg:min-h-[680px]">
        <img
          src="/login_bg.png"
          alt="NetGain Affiliate Registration"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right-bottom sm:object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#02113a] via-[#03184d]/85 to-[#02113a]/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f59e0b]/25 to-transparent"
        />

        <div className="relative z-10 flex h-full flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 lg:px-10 lg:py-12">
          <div>
            <img
              src="/netgain_logo.png"
              alt="NetGain Affiliate"
              className="h-14 w-auto object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)] sm:h-16"
            />

            <div className="mt-7 max-w-[350px]">
              <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-tight text-white sm:text-[32px]">
                Start Your
                <span className="block">Digital Learning</span>
                <span className="block text-[#fbbf24]">Journey Today</span>
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-sky-100/90 sm:text-[14px]">
                Select your course plan, submit KYC details, and unlock your NetGain Member Portal.
              </p>

              <ul className="mt-6 space-y-2.5">
                {REGISTER_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-[13px] font-medium text-white">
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

      {/* Right Full-Height Registration Form Column */}
      <div className="flex flex-col justify-center bg-white px-5 py-9 sm:px-10 sm:py-12 lg:col-span-7 lg:px-14">
        <div className="mx-auto w-full max-w-[660px]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-[11.5px] font-semibold text-[#0e4ec7]">
                Member Registration &amp; KYC
              </span>
              <h1 className="mt-2.5 text-[24px] font-extrabold tracking-tight text-[#0b1f4d] sm:text-[28px]">
                Join <span className="text-[#0e4ec7]">NetGain Affiliate</span>
              </h1>
              <p className="mt-1 text-[13px] text-slate-500">
                Complete the 3 quick steps below for Super Admin verification
              </p>
            </div>

            <Link
              to="/login"
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-[12.5px] font-semibold text-[#0b1f4d] transition hover:border-[#0e4ec7]/40 hover:bg-sky-50 hover:text-[#0e4ec7]"
            >
              Already a Member? Login →
            </Link>
          </div>

          {submittedMember ? (
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-7 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md">
                <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 className="mt-4 text-[21px] font-bold text-[#0b1f4d]">
                Registration &amp; KYC Submitted!
              </h2>
              <p className="mt-1.5 text-[13.5px] text-slate-700">
                Your Generated Member / Referral ID:{' '}
                <strong className="text-[#0e4ec7]">{submittedMember.referralCode}</strong> ({submittedMember.email})
              </p>
              {submittedMember.parentCode && (
                <p className="mt-1 text-[12.5px] font-medium text-emerald-700">
                  Linked Parent / Sponsor: <strong>{submittedMember.sponsor} ({submittedMember.parentCode})</strong>
                </p>
              )}
              <p className="mx-auto mt-2 max-w-[480px] text-[12.5px] leading-relaxed text-slate-600">
                Your KYC request has been saved and sent to the <strong>Super Admin KYC Queue</strong>. Once approved, you can sign in to your Member Portal.
              </p>
              <div className="mt-6 flex justify-center">
                <Link
                  to="/login"
                  className="rounded-full bg-gradient-to-r from-[#0e4ec7] to-[#08389a] px-7 py-2.5 text-[13.5px] font-bold text-white shadow-md transition hover:brightness-105"
                >
                  Go to Member Login →
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* 3-Step Indicator */}
              <div className="mt-6 grid grid-cols-3 gap-2.5">
                {STEPS.map((s) => {
                  const active = step === s.num
                  const done = step > s.num
                  return (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => setStep(s.num)}
                      className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border py-2.5 text-[12.5px] font-semibold transition ${
                        active
                          ? 'border-[#0e4ec7] bg-[#0e4ec7] text-white shadow-sm'
                          : done
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                            : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                          active
                            ? 'bg-white/20 text-white'
                            : done
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {done ? '✓' : s.num}
                      </span>
                      <span className="hidden sm:inline">{s.title}</span>
                    </button>
                  )
                })}
              </div>

              {errorMsg && (
                <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-center text-[12.5px] font-medium text-rose-700">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6">
                {/* Step 1: Course Selection */}
                {step === 1 && (
                  <div className="space-y-4">
                    <p className="text-[13px] font-bold text-[#0b1f4d]">
                      Select Membership Course Plan
                    </p>
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                      {PACKAGES.map((pkg) => {
                        const selected = form.package === pkg.id
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setForm((p) => ({ ...p, package: pkg.id }))}
                            className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                              selected
                                ? 'border-[#0e4ec7] bg-sky-50/70 ring-2 ring-[#0e4ec7]/20'
                                : 'border-slate-200 bg-[#f8fafc] hover:border-sky-300 hover:bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[15.5px] font-bold text-[#0b1f4d]">{pkg.label}</span>
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                                {pkg.pv}
                              </span>
                            </div>
                            <p className="mt-2.5 text-[24px] font-extrabold text-[#0e4ec7]">{pkg.price}</p>
                            <p className="mt-1 text-[11.5px] font-medium text-slate-500">
                              {pkg.levels} Income Eligibility
                            </p>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Personal & Optional Referral ID */}
                {step === 2 && (
                  <div className="space-y-3.5">
                    <p className="text-[13px] font-bold text-[#0b1f4d]">
                      Personal &amp; Referral Details
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                        placeholder="Full Name *"
                        className={INPUT_CLS}
                      />
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="Email Address *"
                        className={INPUT_CLS}
                      />
                      <input
                        type="text"
                        required
                        value={form.mobile}
                        onChange={(e) => setForm((p) => ({ ...p, mobile: e.target.value }))}
                        placeholder="Mobile Number *"
                        className={INPUT_CLS}
                      />
                      <input
                        type="date"
                        value={form.dob}
                        onChange={(e) => setForm((p) => ({ ...p, dob: e.target.value }))}
                        className={INPUT_CLS}
                      />
                      <input
                        type="text"
                        value={form.referralId}
                        onChange={(e) => setForm((p) => ({ ...p, referralId: e.target.value.toUpperCase() }))}
                        placeholder="Referral ID (Optional)"
                        className={`${INPUT_CLS} uppercase placeholder:normal-case`}
                      />
                      <select
                        value={form.placement}
                        onChange={(e) => setForm((p) => ({ ...p, placement: e.target.value }))}
                        className={INPUT_CLS}
                      >
                        <option>L1 - Left</option>
                        <option>L1 - Right</option>
                      </select>
                      <input
                        type="text"
                        value={form.address}
                        onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                        placeholder="Address"
                        className={`${INPUT_CLS} sm:col-span-2`}
                      />
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                        placeholder="City"
                        className={INPUT_CLS}
                      />
                      <input
                        type="text"
                        value={form.state}
                        onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                        placeholder="State"
                        className={INPUT_CLS}
                      />
                      <input
                        type="text"
                        value={form.pincode}
                        onChange={(e) => setForm((p) => ({ ...p, pincode: e.target.value }))}
                        placeholder="Pincode"
                        className={INPUT_CLS}
                      />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={form.password}
                        onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                        placeholder="Create Password (min 6) *"
                        className={INPUT_CLS}
                      />
                    </div>
                  </div>
                )}

                {/* Step 3: KYC & Bank Details */}
                {step === 3 && (
                  <div className="space-y-3.5">
                    <p className="text-[13px] font-bold text-[#0b1f4d]">
                      KYC &amp; Bank Details (For Super Admin Verification)
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        required
                        value={form.pan}
                        onChange={(e) => setForm((p) => ({ ...p, pan: e.target.value }))}
                        placeholder="PAN Number *"
                        className={`${INPUT_CLS} uppercase placeholder:normal-case`}
                      />
                      <input
                        type="text"
                        required
                        value={form.aadhaar}
                        onChange={(e) => setForm((p) => ({ ...p, aadhaar: e.target.value }))}
                        placeholder="Aadhaar Number *"
                        className={INPUT_CLS}
                      />
                      <input
                        type="text"
                        required
                        value={form.bankName}
                        onChange={(e) => setForm((p) => ({ ...p, bankName: e.target.value }))}
                        placeholder="Bank Name *"
                        className={INPUT_CLS}
                      />
                      <input
                        type="text"
                        required
                        value={form.accountNo}
                        onChange={(e) => setForm((p) => ({ ...p, accountNo: e.target.value }))}
                        placeholder="Bank Account Number *"
                        className={`${INPUT_CLS} sm:col-span-2`}
                      />
                      <input
                        type="text"
                        required
                        value={form.ifsc}
                        onChange={(e) => setForm((p) => ({ ...p, ifsc: e.target.value }))}
                        placeholder="IFSC Code *"
                        className={`${INPUT_CLS} uppercase placeholder:normal-case`}
                      />
                      <div className="sm:col-span-3">
                        <label className="mb-1.5 block text-[12px] font-medium text-slate-600">
                          Upload KYC Proof / Cancelled Cheque (Optional, max 2MB)
                        </label>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={handleDocUpload}
                          className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-3 py-2 text-[12.5px] text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-[#0e4ec7] file:px-3 file:py-1 file:text-[12px] file:font-semibold file:text-white hover:file:brightness-110"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer Navigation */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => s - 1)}
                      className="cursor-pointer rounded-full border border-slate-300 bg-white px-5 py-2.5 text-[13px] font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      ← Previous
                    </button>
                  ) : (
                    <span className="text-[12.5px] text-slate-500">
                      Selected Plan: <strong className="text-[#0e4ec7]">{form.package}</strong>
                    </span>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="cursor-pointer rounded-full bg-gradient-to-r from-[#0e4ec7] to-[#08389a] px-7 py-2.5 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(14,78,199,0.28)] transition hover:brightness-105 disabled:opacity-60"
                  >
                    {step < 3 ? 'Continue →' : loading ? 'Submitting...' : 'Register & Submit KYC'}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
