import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact State of the Art Healing LLC in Albuquerque, NM for behavioral health admissions, scheduling, pharmacy & prescription inquiries, insurance verification, and medical records.',
}

const departments = [
  {
    icon: '🗓️',
    title: 'Admissions & Scheduling',
    desc: 'New client intakes, outpatient & IOP scheduling, residential inquiries, and New Mexico Medicaid or insurance verification.',
    actionLabel: 'Submit a Referral',
    actionHref: '/referrals',
  },
  {
    icon: '💊',
    title: 'Pharmacy & Prescriptions',
    desc: 'Questions about electronic prescriptions, updating your preferred retail or mail-order pharmacy, or refill coordination with your care team.',
    actionLabel: 'Call (505) 206-0288',
    actionHref: 'tel:+15052060288',
    external: true,
  },
  {
    icon: '🔒',
    title: 'Medical Records & Privacy',
    desc: 'HIPAA and 42 CFR Part 2 record requests, written authorizations, and Notice of Privacy Practices copies.',
    actionLabel: 'Read Privacy Policy',
    actionHref: '/privacy',
  },
  {
    icon: '🤝',
    title: 'Community & Hospital Partners',
    desc: 'Direct coordination for emergency departments, hospitals, courts, probation officers, and social workers referring clients.',
    actionLabel: 'Referral Portal',
    actionHref: '/referrals',
  },
]

export default function ContactPage() {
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
              <span className="section-label">Contact Us</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.08] mb-8">
              Reach our clinic{' '}
              <span className="text-blue-electric">in Albuquerque.</span>
            </h1>
            <p className="section-body max-w-3xl">
              Whether you are seeking care for yourself, referring a client, verifying insurance,
              or coordinating a prescription with your preferred pharmacy, our team is ready to help.
            </p>
          </div>
        </div>
      </section>

      {/* Primary Contact Cards */}
      <section className="py-16 bg-navy-light">
        <div className="section-container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-hover">
              <div className="text-3xl mb-4">📞</div>
              <div className="section-label mb-2">Phone (Call or Text)</div>
              <a href="tel:+15052060288" className="text-white font-black text-2xl hover:text-blue-electric transition-colors block mb-2">
                (505) 206-0288
              </a>
              <p className="text-gray-400 text-sm">
                Monday–Friday, 8:00 AM–5:00 PM MST<br />
                24/7 crisis line available
              </p>
            </div>

            <div className="card-hover">
              <div className="text-3xl mb-4">📧</div>
              <div className="section-label mb-2">Email Support</div>
              <a href="mailto:support@sotahealing.com" className="text-white font-bold text-lg hover:text-blue-electric transition-colors block mb-2 break-all">
                support@sotahealing.com
              </a>
              <p className="text-gray-400 text-sm">
                General inquiries, admissions, records requests, and provider coordination.
              </p>
            </div>

            <div className="card-hover">
              <div className="text-3xl mb-4">📍</div>
              <div className="section-label mb-2">Main Clinic Location</div>
              <div className="text-white font-bold text-lg mb-2">
                5509 &amp; 5511 Central Ave NW
              </div>
              <p className="text-gray-400 text-sm">
                Albuquerque, NM 87105<br />
                NM BHSD Licensed · CARF Accredited
              </p>
            </div>
          </div>

          <div className="mt-8 bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
            <p className="text-red-300 text-sm font-medium">
              If this is a medical or behavioral health emergency, call <a href="tel:911" className="underline font-bold">911</a> or{' '}
              <a href="tel:988" className="underline font-bold">988</a>, or go to your nearest emergency room.
            </p>
          </div>
        </div>
      </section>

      {/* Department Routing */}
      <section className="py-20">
        <div className="section-container max-w-5xl">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gradient-line" />
              <span className="section-label">How We Can Help</span>
              <div className="gradient-line" />
            </div>
            <h2 className="section-title text-white">
              Direct lines to <span className="text-blue-electric">the right team.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departments.map((dept) => (
              <div key={dept.title} className="card-hover flex flex-col justify-between">
                <div>
                  <div className="text-3xl mb-4">{dept.icon}</div>
                  <h3 className="text-white font-bold text-xl mb-2">{dept.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">{dept.desc}</p>
                </div>
                <div>
                  {dept.external ? (
                    <a href={dept.actionHref} className="text-blue-electric font-semibold text-sm hover:underline">
                      {dept.actionLabel} →
                    </a>
                  ) : (
                    <Link href={dept.actionHref} className="text-blue-electric font-semibold text-sm hover:underline">
                      {dept.actionLabel} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
