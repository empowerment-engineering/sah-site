import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about behavioral health treatment, insurance and Medicaid coverage, electronic prescribing, pharmacy choice, privacy, and referrals at State of the Art Healing.',
}

const faqSections = [
  {
    category: 'Eligibility & Services',
    items: [
      {
        q: 'Who can use State of the Art Healing’s services?',
        a: 'State of the Art Healing LLC serves adults in Albuquerque and across New Mexico seeking outpatient behavioral health treatment, substance use disorder care, medication-assisted treatment (MAT) and medication management, intensive outpatient programming (IOP), adult residential treatment, certified peer support, recovery housing, and employment pathways. Referrals are welcome from hospitals, emergency departments, courts, case managers, clinicians, family members, and individuals referring themselves.',
      },
      {
        q: 'What makes State of the Art Healing’s care model different?',
        a: 'Rather than separating medical care, therapy, housing, and employment across disconnected organizations, State of the Art Healing integrates clinical treatment, six structured levels of recovery housing (250+ units), peer support, and workforce development in one coordinated care system supported by our internal electronic health record platform (MMGM).',
      },
    ],
  },
  {
    category: 'Insurance & Payment',
    items: [
      {
        q: 'Do you accept health insurance and Medicaid?',
        a: 'Yes. State of the Art Healing accepts and bills health insurance — including New Mexico Medicaid and participating managed care organizations — at the time of clinical visits. Our intake and billing team verifies eligibility and submits claims on behalf of eligible patients.',
      },
      {
        q: 'Are cash-pay or self-pay options available?',
        a: 'Yes. In addition to accepting and processing insurance at provider visits, we accommodate self-pay and cash-pay arrangements when applicable. Call (505) 206-0288 to review coverage or self-pay options with our admissions team.',
      },
    ],
  },
  {
    category: 'Electronic Prescribing & Pharmacy Choice',
    items: [
      {
        q: 'How are prescriptions sent to my pharmacy?',
        a: 'Our licensed prescribers (MD, DO, NP, PA) use integrated electronic prescribing inside our clinical workflow during patient visits. Prescriptions are transmitted electronically directly from your chart to your selected pharmacy, and our clinicians also review medication history, check prescription benefit coverage, and respond electronically to pharmacy refill or medication-change requests.',
      },
      {
        q: 'Can I choose my own pharmacy for prescriptions?',
        a: 'Yes — always. Patients freely choose any participating retail, specialty, or mail-order pharmacy nationwide, and you may update your preferred pharmacy with our care team at any visit.',
      },
      {
        q: 'Who decides which medications are prescribed?',
        a: 'Our licensed prescribers retain full, independent clinical judgment over all medication selections, dosing, and treatment plans based strictly on medical necessity, evidence-based clinical standards, and your individualized care goals.',
      },
      {
        q: 'Does State of the Art Healing have exclusive agreements with pharmacies or drug manufacturers?',
        a: 'No. State of the Art Healing has no exclusive pharmacy arrangements, no financial tie-ins with pharmaceutical manufacturers, and never steers patients toward any single pharmacy or manufacturer.',
      },
    ],
  },
  {
    category: 'Privacy, Referrals & Support',
    items: [
      {
        q: 'How is my health and substance use disorder information protected?',
        a: 'All personal and clinical information is protected under federal HIPAA privacy and security standards (45 CFR Parts 160 and 164) and federal substance use disorder confidentiality regulations (42 CFR Part 2). We never sell patient data or disclose protected records without lawful authority or your written authorization. Read our full Privacy Policy for details.',
      },
      {
        q: 'How do I schedule an appointment, ask a pharmacy question, or make a referral?',
        a: 'Call or text our clinic at (505) 206-0288, email support@sotahealing.com, visit our clinic at 5509 & 5511 Central Ave NW in Albuquerque, NM 87105 during business hours (Monday–Friday, 8:00 AM–5:00 PM MST), or submit an online referral at any time. For immediate behavioral health emergencies, call 988 or 911.',
      },
    ],
  },
]

export default function FaqPage() {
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
              <span className="section-label">Frequently Asked Questions</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.08] mb-8">
              Clear answers about{' '}
              <span className="text-blue-electric">care, coverage &amp; prescriptions.</span>
            </h1>
            <p className="section-body max-w-3xl">
              Everything patients, families, and referral partners need to know about our
              behavioral health services, insurance and self-pay options, electronic prescribing
              workflow, pharmacy choice, and privacy protections.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20">
        <div className="section-container max-w-4xl space-y-14">
          {faqSections.map((section) => (
            <div key={section.category}>
              <div className="flex items-center gap-3 mb-6">
                <div className="gradient-line" />
                <span className="section-label">{section.category}</span>
              </div>
              <div className="space-y-4">
                {section.items.map((item) => (
                  <div key={item.q} className="card-hover">
                    <h2 className="text-white font-bold text-lg mb-3">{item.q}</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-light border-t border-navy-border">
        <div className="section-container text-center">
          <h2 className="section-title text-white mb-4 max-w-2xl mx-auto">
            Still have a <span className="text-blue-electric">question?</span>
          </h2>
          <p className="section-body mb-8 max-w-xl mx-auto">
            Our clinic staff can help with scheduling, coverage checks, pharmacy questions, and referrals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">Contact Our Clinic</Link>
            <Link href="/referrals" className="btn-outline">Refer a Client</Link>
            <Link href="/privacy" className="btn-outline">Privacy Policy</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
