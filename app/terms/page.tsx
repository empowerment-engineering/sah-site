import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions governing use of the State of the Art Healing LLC public website (sotahealing.com).',
}

const termsSections = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using https://sotahealing.com or https://www.sotahealing.com (the "Site"), operated by State of the Art Healing LLC ("SAH"), you agree to these Terms and Conditions and our Privacy Policy. If you do not agree with these terms, please discontinue use of the Site.',
  },
  {
    title: '2. Informational Purpose — Not Medical Advice',
    body: 'All content published on this Site is provided for general informational and educational purposes only. Website text, service descriptions, and FAQs do not constitute medical advice, clinical diagnosis, or an offer of treatment, and visiting this Site or submitting a contact or referral inquiry does not establish a clinician-patient relationship.',
  },
  {
    title: '3. Medical & Behavioral Health Emergencies',
    body: 'Do not use this Site or email to seek help during a medical or psychiatric emergency. If you or someone else is experiencing a life-threatening emergency, call 911 immediately or go to the nearest emergency department. For immediate mental health or suicide crisis support, call or text 988 to reach the 988 Suicide & Crisis Lifeline.',
  },
  {
    title: '4. Clinical Services, Prescribing Independence & Pharmacy Choice',
    body: 'All behavioral health services, treatment plans, and electronic prescriptions are provided exclusively by licensed healthcare professionals following formal clinical evaluation and intake admission. Licensed prescribers retain independent clinical judgment regarding all medication decisions based on medical necessity. Patients always retain unrestricted freedom to choose their preferred retail or mail-order pharmacy.',
  },
  {
    title: '5. Insurance, Billing & Self-Pay',
    body: 'State of the Art Healing accepts New Mexico Medicaid, participating managed care insurance plans, and self-pay arrangements where applicable. Coverage and patient financial responsibility depend on individual plan benefits and eligibility verification at the time of service.',
  },
  {
    title: '6. Acceptable Use & Intellectual Property',
    body: 'You agree to use this Site only for lawful purposes and not to disrupt, scrape, attempt unauthorized access to, or misuse Site forms or infrastructure. All text, graphics, branding, and design elements on this Site are owned by or licensed to State of the Art Healing LLC and may not be reproduced commercially without prior written permission.',
  },
  {
    title: '7. Disclaimer of Warranties & Limitation of Liability',
    body: 'This Site is provided on an "as-is" and "as-available" basis without warranties of any kind, express or implied. To the fullest extent permitted by New Mexico law, State of the Art Healing LLC is not liable for indirect, incidental, or consequential damages arising from your use of, or inability to access, this public website.',
  },
  {
    title: '8. Governing Law & Updates',
    body: 'These Terms and Conditions are governed by the laws of the State of New Mexico without regard to conflict-of-law principles. State of the Art Healing LLC may update these Terms and Conditions periodically; continued use of the Site following updates constitutes acceptance of the revised terms.',
  },
]

export default function TermsPage() {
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
              <span className="section-label">Terms &amp; Conditions</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.08] mb-8">
              Website terms of{' '}
              <span className="text-blue-electric">service &amp; care disclosures.</span>
            </h1>
            <p className="section-body max-w-3xl">
              Effective Date: December 2026 · State of the Art Healing LLC · Albuquerque, New Mexico.
            </p>
          </div>
        </div>
      </section>

      {/* Emergency notice */}
      <section className="pt-10">
        <div className="section-container max-w-4xl">
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-5 text-center">
            <p className="text-red-300 text-sm font-medium">
              Medical or behavioral health emergency? Call <a href="tel:911" className="underline font-bold">911</a>, call or text{' '}
              <a href="tel:988" className="underline font-bold">988</a>, or go to the nearest emergency room.
            </p>
          </div>
        </div>
      </section>

      {/* Terms Body */}
      <section className="py-16">
        <div className="section-container max-w-4xl space-y-6">
          {termsSections.map((section) => (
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
            Questions about these terms? Contact State of the Art Healing LLC at (505) 206-0288 or support@sotahealing.com.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">Contact Us</Link>
            <Link href="/privacy" className="btn-outline">Privacy Policy</Link>
            <Link href="/faq" className="btn-outline">Read FAQ</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
