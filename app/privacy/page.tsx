import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy and Notice of Confidentiality Practices for State of the Art Healing LLC, compliant with HIPAA (45 CFR Parts 160 & 164) and 42 CFR Part 2.',
}

const sections = [
  {
    title: '1. Our Commitment to Patient & Visitor Privacy',
    body: 'State of the Art Healing LLC ("SAH," "we," "our") is a licensed behavioral health and substance use disorder treatment organization in New Mexico. We respect your privacy and safeguard all personal information and Protected Health Information (PHI) in full compliance with the Health Insurance Portability and Accountability Act (HIPAA, 45 CFR Parts 160 and 164), federal substance use disorder confidentiality regulations (42 CFR Part 2), and applicable New Mexico privacy laws.',
  },
  {
    title: '2. Information We Collect Through This Website',
    body: 'When you browse sotahealing.com, we do not require an account or sell visitor information. When you voluntarily submit a referral inquiry, call, text, or email our team, we collect only the contact and referral details you provide so that our admissions and care coordination staff can respond to your request, verify treatment availability, or assist with scheduling.',
  },
  {
    title: '3. How We Use and Protect Clinical & Prescription Information',
    body: 'For active patients, clinical records are maintained inside our secure, access-controlled internal electronic health record platform (MMGM) accessible only to authorized licensed clinicians and staff. When our licensed prescribers transmit electronic prescriptions, check medication history, verify prescription benefit eligibility, or respond to pharmacy renewal and change requests, information is shared strictly with the patient’s chosen retail or mail-order pharmacy, authorized prescribing intermediaries, and health plans as permitted by law for treatment, payment, and healthcare operations.',
  },
  {
    title: '4. Special Protections for Substance Use Disorder Records (42 CFR Part 2)',
    body: 'Federal law (42 CFR Part 2) provides heightened confidentiality protections for substance use disorder treatment records. Except in narrowly defined circumstances permitted by federal regulations (such as medical emergencies, qualified audits, or court orders meeting strict federal criteria), State of the Art Healing will not disclose information that identifies a person as receiving substance use disorder care without the patient’s explicit written consent.',
  },
  {
    title: '5. Zero Sale of Data & Limited Disclosures',
    body: 'We never sell, rent, or trade patient records or website contact information. We do not disclose personal information to third-party advertisers, pharmaceutical marketers, or unauthorized parties. Information is disclosed only as needed for authorized treatment coordination, insurance billing, legal compliance, or pursuant to your written authorization.',
  },
  {
    title: '6. Security Safeguards',
    body: 'We maintain administrative, technical, and physical safeguards designed to protect personal and clinical information against unauthorized access, disclosure, alteration, or destruction, including role-based access controls, encrypted transmission, and audit logging. Please avoid submitting sensitive clinical details through unencrypted email; call our clinic directly at (505) 206-0288 for confidential care coordination.',
  },
  {
    title: '7. Your Privacy Rights',
    body: 'Under HIPAA and 42 CFR Part 2, patients have the right to inspect and request copies of their health records, request corrections to inaccurate information, receive an accounting of certain disclosures, request confidential communications, revoke a written authorization in writing (except to the extent action has already been taken), and obtain a full copy of our Notice of Privacy Practices at any time.',
  },
  {
    title: '8. Contact Our Privacy Office',
    body: 'To request our full Notice of Privacy Practices, exercise your privacy rights, or ask a privacy question, contact State of the Art Healing LLC by phone at (505) 206-0288, by email at support@sotahealing.com, or by mail at 5509 & 5511 Central Ave NW, Albuquerque, NM 87105.',
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-electric/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-electric/5 rounded-full blur-3xl" />
        </div>
        <div className="section-container relative py-32 md:py-40">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="gradient-line" />
              <span className="section-label">Privacy Policy</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.08] mb-8">
              Your privacy is protected by{' '}
              <span className="text-blue-electric">HIPAA &amp; 42 CFR Part 2.</span>
            </h1>
            <p className="section-body max-w-3xl">
              Effective Date: December 2026 · State of the Art Healing LLC · Albuquerque, New Mexico.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Body */}
      <section className="py-20">
        <div className="section-container max-w-4xl space-y-6">
          {sections.map((section) => (
            <div key={section.title} className="card">
              <h2 className="text-white font-bold text-lg mb-3">{section.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 bg-navy-light border-t border-navy-border">
        <div className="section-container text-center">
          <p className="text-gray-400 text-sm mb-6">
            Questions about our privacy practices or want a copy of our Notice of Privacy Practices?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">Contact Privacy Office</Link>
            <Link href="/terms" className="btn-outline">Terms &amp; Conditions</Link>
            <Link href="/faq" className="btn-outline">Read FAQ</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
