import { motion } from 'framer-motion'
import {
  ShieldCheck, BookOpen, Sparkles, Users, Award, TrendingUp, ArrowRight
} from 'lucide-react'

const values = [
  {
    icon: ShieldCheck,
    title: 'Clarity Before Capital',
    desc: 'Honest diagnostics come before investor decks. We tell founders where readiness stands today—not what they want to hear.',
    points: ['256-bit encrypted intake', 'Honest gap assessment', 'No funding guarantees sold'],
  },
  {
    icon: BookOpen,
    title: 'Milestone Proof Over Stage Labels',
    desc: 'Two identical rounds can carry different labels. Investors underwrite retention, unit economics, and repeatable loops—not titles.',
    points: ['Real traction benchmarks', 'Cohort & margin discipline', 'Stage-reality alignment'],
  },
  {
    icon: Sparkles,
    title: 'Capital Efficiency',
    desc: 'Equity is expensive. We help founders evaluate RBF, venture debt, NBFC working capital, invoice financing, and active grants alongside VC.',
    points: ['Burn Multiple awareness', 'Non-dilutive capital mix', 'Runway buffer planning'],
  },
  {
    icon: Users,
    title: 'Ecosystem Integration',
    desc: 'Founders lose momentum juggling separate freelancers. Belvo Ventures Group unifies 10 specialized divisions under one coordinated roof.',
    points: ['Fyndra (CA & modeling)', 'Verdict (legal & diligence)', 'Belvo Digital & Belqora'],
  },
  {
    icon: Award,
    title: 'Regulatory Discipline',
    desc: 'Fundraising stalls on avoidable compliance misses. We stay current with 2026 Indian rules before diligence begins.',
    points: ['PAS-3 / MGT-7 / MGT-14 fit', 'FEMA & ROC preparedness', 'SEBI AI & Angel Tax updates'],
  },
  {
    icon: TrendingUp,
    title: 'Founder-First Execution',
    desc: 'Built in Mumbai by a founder who saw the fragmentation firsthand—grounded in practical workflows rather than abstract slides.',
    points: ['By a founder, for founders', 'Sequenced CRM outreach', 'Structured KYC data rooms'],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

export default function CoreValuesSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'var(--color-accent-light)' }}>Our Core Values</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight" style={{ color: '#000000' }}>
            Principles <span style={{ color: 'var(--color-accent)' }}>That Drive Us</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed" style={{ color: 'rgba(0,0,0,0.55)' }}>
            Six operating principles that guide every Strategy Assessment, data room review, and capital recommendation at Capvanta (Division 02 of Belvo Ventures Group).
          </p>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, idx) => {
            const Icon = value.icon
            const isOrange = idx % 2 === 0
            return (
              <motion.div key={value.title} variants={cardVariants} whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="group relative rounded-3xl p-7 shadow-md hover:shadow-2xl transition-all duration-500"
                style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }}>
                <div className="absolute top-0 left-0 w-full h-1 rounded-t-3xl"
                  style={{ background: isOrange ? 'linear-gradient(90deg, var(--color-accent), rgba(0,128,129,0.3))' : 'linear-gradient(90deg, var(--color-accent-light), rgba(51,181,181,0.3))' }} />

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: isOrange ? 'rgba(0,128,129,0.08)' : 'rgba(51,181,181,0.08)',
                    borderColor: isOrange ? 'rgba(0,128,129,0.15)' : 'rgba(51,181,181,0.15)',
                    color: isOrange ? 'var(--color-accent)' : 'var(--color-accent-light)',
                  }}>
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-lg font-extrabold" style={{ color: '#000000' }}>{value.title}</h3>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'rgba(0,0,0,0.5)' }}>{value.desc}</p>

                <ul className="mt-5 pt-5 space-y-2" style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                  {value.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-xs font-medium" style={{ color: 'rgba(0,0,0,0.7)' }}>
                      <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: isOrange ? 'var(--color-accent)' : 'var(--color-accent-light)' }} />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>

        {/* ── Brand Statement ── */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }} className="mt-16 text-center">
          <div className="relative inline-block max-w-3xl w-full">
            <div className="absolute -inset-1 rounded-3xl" style={{ background: 'linear-gradient(135deg, rgba(0,128,129,0.15), rgba(51,181,181,0.08))', filter: 'blur(8px)' }} />
            <div className="relative rounded-3xl p-8 sm:p-10 overflow-hidden" style={{ backgroundColor: '#000000', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="absolute top-0 left-0 w-full h-px" style={{ background: 'linear-gradient(to right, transparent, var(--color-accent), transparent)' }} />
              <p className="text-base sm:text-lg font-semibold leading-relaxed max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)' }}>
                At Capvanta, credibility is earned before the pitch deck opens—through clean numbers, verified compliance, and honest readiness across the Belvo Ventures Group ecosystem.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="/contact"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
              style={{ backgroundColor: '#000000' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-accent)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#000000'}>
              Apply for a Strategy Assessment <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/ecosystem"
              className="inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-bold uppercase tracking-wider hover:scale-105 transition-all duration-300"
              style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.12)', color: 'rgba(0,0,0,0.6)' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-accent)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.12)'; e.currentTarget.style.color = 'rgba(0,0,0,0.6)' }}>
              Connect with Belvo Ventures Group
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
