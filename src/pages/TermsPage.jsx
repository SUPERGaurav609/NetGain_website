import PolicyPageLayout from '../components/layout/PolicyPageLayout'

const TERMS_SECTIONS = [
  {
    heading: 'Acceptance of Terms & Platform Scope',
    paragraphs: [
      'By registering, purchasing a Course Plan, or using the NetGain Affiliate platform ("Platform"), you agree to be bound by these Terms & Conditions. NetGain Affiliate is a skill-based digital education platform paired with an optional referral & affiliate incentive program.',
    ],
  },
  {
    heading: 'Eligibility & Account Registration',
    bullets: [
      'Users must be at least 18 years old and legally competent to enter into a binding agreement under Indian law.',
      'You must provide accurate personal, mobile, email, and KYC details (PAN / Aadhaar / Bank details) during registration or verification.',
      'Each member receives a unique Member / Referral ID (e.g., NGA0001). Duplicate, fake, or misleading accounts may be suspended or permanently blocked.',
    ],
  },
  {
    heading: 'Course Plans & Educational Access',
    paragraphs: [
      'Enrollment is offered across three structured tiers: Basic (₹2,499 • 1 PV • 3 Courses • 7 Levels), Standard (₹4,999 • 2 PV • 5 Courses • 10 Levels), and Premium (₹9,999 • 4 PV • all 9 Digital Skill Categories • 15 Levels).',
      'Course materials, including Trading Skills, are strictly for educational purposes and do not constitute financial, investment, or legal advice.',
    ],
  },
  {
    heading: 'Affiliate Incentives & No-Guarantee Disclaimer',
    bullets: [
      'Direct Referral (20%), Matching Income (10% — 2:1 first pair then 1:1), Level Income (up to 10% across 7/10/15 levels), Weekly Bonus (2% CTO pool on 3 direct sales/week), Leadership Bonus (5% CTO pool for Rank 2+), and Rank Rewards are strictly performance-based.',
      '1 Direct Sale opens 1 level, and 10 Direct Sales are required to unlock all level incomes and rank-associated rewards.',
      'Daily income capping applies per tier (Basic ₹2,499/day, Standard ₹4,999/day, Premium ₹9,999/day). NetGain Affiliate does not guarantee fixed, passive, or automatic income.',
    ],
  },
  {
    heading: 'Withdrawals, KYC & Taxation (TDS)',
    bullets: [
      'Verified members can submit withdrawal requests 24×7 with a minimum threshold of ₹100; standard processing takes up to 24 hours.',
      'A statutory 2% TDS deduction applies on eligible affiliate payouts in accordance with applicable tax regulations.',
      'Pending KYC or policy-violating accounts cannot process withdrawals until verified by Super Admin.',
    ],
  },
  {
    heading: 'Prohibited Conduct & Termination',
    paragraphs: [
      'Members must not make false income promises, spam referral links, misrepresent NetGain Affiliate as an investment scheme, or share paid course content outside the platform. Violation may result in immediate account suspension and forfeiture of pending unverified incentives.',
    ],
  },
]

export default function TermsPage() {
  return (
    <PolicyPageLayout
      badge="Legal Agreement"
      title="Terms & Conditions"
      subtitle="Clear rules governing NetGain Affiliate course access, referral eligibility, payouts, KYC compliance, and platform conduct."
      lastUpdated="December 2026"
      sections={TERMS_SECTIONS}
      note="Commissions and incentives are conditional, not guaranteed, and depend on qualifying sales, eligibility, company terms, and applicable law. For legal queries, write to support@netgainaffiliate.com."
    />
  )
}
