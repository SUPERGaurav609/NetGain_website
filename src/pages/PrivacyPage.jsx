import PolicyPageLayout from '../components/layout/PolicyPageLayout'

const PRIVACY_SECTIONS = [
  {
    heading: 'Information We Collect',
    bullets: [
      'Account & Contact Data: Full name, email address, mobile number, password (stored securely in hashed form), and optional Sponsor/Referral ID.',
      'KYC & Payout Data: PAN number, Aadhaar number, document images (stored securely for verification), bank account number, IFSC code, and UPI ID.',
      'Platform Activity Data: Selected Course Plan, course progress, referral tree placement, PV volume, commission ledger, and withdrawal history.',
    ],
  },
  {
    heading: 'How We Use Your Information',
    bullets: [
      'To create and authenticate your Member Portal account and unlock your enrolled digital courses.',
      'To verify your identity via Super Admin KYC review before enabling affiliate withdrawals.',
      'To accurately calculate Direct Referral, Matching, Level, Weekly, Leadership, and Rank incentives, and to generate tax-compliant (2% TDS) payout records.',
      'To respond to support tickets, contact inquiries, and important account notifications.',
    ],
  },
  {
    heading: 'Data Security & Storage',
    paragraphs: [
      'We use industry-standard authentication tokens (JWT), password hashing (bcrypt), and role-based access controls to protect member and KYC records. Only authorized Super Admin reviewers can inspect submitted KYC verification documents.',
    ],
  },
  {
    heading: 'Information Sharing & Legal Compliance',
    paragraphs: [
      'NetGain Affiliate never sells or rents your personal data to third-party marketers. Information may only be disclosed when required by applicable law, tax authorities (TDS reporting), or payment settlement partners to process your requested withdrawals.',
    ],
  },
  {
    heading: 'Your Rights & Data Updates',
    bullets: [
      'You can view and update your profile, bank/UPI details, and KYC information from your Member Portal.',
      'For account corrections, data export, or account deletion requests, contact our support team at support@netgainaffiliate.com.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <PolicyPageLayout
      badge="Data Protection"
      title="Privacy Policy"
      subtitle="How NetGain Affiliate collects, secures, verifies, and uses your personal, course, and KYC payout information."
      lastUpdated="December 2026"
      sections={PRIVACY_SECTIONS}
      note="We collect only the information necessary to deliver digital courses, verify KYC, and process legitimate affiliate payouts. For privacy requests, email support@netgainaffiliate.com."
    />
  )
}
