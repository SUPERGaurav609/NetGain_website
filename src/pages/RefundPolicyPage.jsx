import PolicyPageLayout from '../components/layout/PolicyPageLayout'

const REFUND_SECTIONS = [
  {
    heading: 'Digital Course & Plan Refund Policy',
    paragraphs: [
      'NetGain Affiliate provides instant digital access to skill-based courses upon plan activation (Basic ₹2,499, Standard ₹4,999, or Premium ₹9,999). Because digital learning resources and affiliate tracking activate immediately, refunds are governed by strict eligibility criteria.',
    ],
  },
  {
    heading: '7-Day Conditional Refund Window',
    bullets: [
      'A refund request may be considered within 7 calendar days of initial payment only if the member has NOT accessed or downloaded more than 10% of the course modules.',
      'No referral, matching, level, or bonus commissions must have been generated, approved, or withdrawn against that enrollment.',
      'Once substantial course content is consumed or affiliate commissions are credited to sponsors, the purchase becomes non-refundable.',
    ],
  },
  {
    heading: 'Duplicate or Failed Payment Reversals',
    paragraphs: [
      'If your bank/UPI account was debited twice for the same enrollment or a payment failed after debit, the duplicate amount is eligible for a 100% refund upon UTR / transaction verification.',
    ],
  },
  {
    heading: 'Refund Processing Timeline',
    bullets: [
      'Approved refunds are credited back to the original payment method (UPI / Bank Account / Card) within 5–7 business days.',
      'If a refund is approved, the corresponding course access, PV points, and any pending affiliate benefits associated with that transaction are reversed.',
    ],
  },
  {
    heading: 'How to Request a Refund',
    paragraphs: [
      'To submit a refund or duplicate-payment request, email support@netgainaffiliate.com or raise a ticket from your Member Portal / Contact Us page with your Member ID (e.g., NGA0001), registered email, payment UTR/reference number, and reason for request.',
    ],
  },
]

export default function RefundPolicyPage() {
  return (
    <PolicyPageLayout
      badge="Billing & Cancellations"
      title="Refund Policy"
      subtitle="Transparent guidelines on digital course plan cancellations, duplicate payment reversals, and refund timelines."
      lastUpdated="December 2026"
      sections={REFUND_SECTIONS}
      note="Need help with a payment or UTR verification? Reach out to support@netgainaffiliate.com with your transaction details for quick resolution."
    />
  )
}
