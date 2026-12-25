import { Link } from 'wouter'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  FileText,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  Lightbulb,
  LineChart,
  Network,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  FileCheck,
  Layers,
} from 'lucide-react'

const ecosystemFlow = [
  'Strategy Assessment',
  'Gap Diagnosis',
  'Data Room & Compliance',
  'Capital Strategy & CRM',
  'Ecosystem Execution',
]

const serviceCards = [
  {
    icon: Target,
    title: 'Venture Readiness Assessments',
    eyebrow: 'Module 01 · Diagnostic Intake',
    desc: 'Diagnosing product, traction, legal, and financial gaps before investor outreach through a confidential, 256-bit encrypted Strategy Assessment.',
    items: [
      '256-bit encrypted Strategy Assessment intake',
      'Product, traction & retention gap diagnostic',
      'Legal, cap table & compliance readiness check',
      'Financial model & unit economics review',
      'Stage-reality benchmark (Pre-Seed to Series A)',
      'Prioritized pre-raise remediation checklist',
    ],
    accent: 'emerald',
    highlight: 'Clarity before capital—diagnose before you pitch.',
  },
  {
    icon: CircleDollarSign,
    title: 'Capital Strategy & Fundraising Advisory',
    eyebrow: 'Module 02 · Stage-Matched Capital',
    desc: 'Matching Pre-Seed, Seed, Series A, RBF, Venture Debt, NBFC working capital, invoice financing, and active grant options to actual stage reality.',
    items: [
      'Equity planning: Pre-Seed, Seed & Series A prep',
      'Revenue-Based Financing (₹10L–₹10+ Cr non-dilutive)',
      'Venture Debt (₹1 Cr–₹50+ Cr runway extension)',
      'NBFC Working Capital Loans (₹5L–₹2 Cr)',
      'Invoice Financing (80%–85% of B2B receivables)',
      'Active Grants (NIDHI-PRAYAS, BIRAC BIG — SISFS closed May 31, 2026)',
    ],
    accent: 'gold',
    highlight: 'Never treat venture equity as the default answer.',
  },
  {
    icon: Network,
    title: 'Investor Pipeline & Fundraising CRM',
    eyebrow: 'Module 03 · Disciplined Execution',
    desc: 'Tracking rounds, investor contacts, outreach waves, and follow-ups in one place—built for India’s 14–22 week Pre-Seed and 18–28 week Seed timelines.',
    items: [
      'Round tracking across Pre-Seed, Seed & Series A',
      'Cheque-size & thesis fit filtering before outreach',
      'Sequenced outreach waves & follow-up cadence',
      'Centralized investor contact & feedback log',
      'Runway buffer planning (7–10 months recommended)',
      'Transparent funnel reporting for founders & advisors',
    ],
    accent: 'emerald',
    highlight: 'Replace cold-email chaos with sequenced execution.',
  },
  {
    icon: FileCheck,
    title: 'Secure Document & KYC Data Room',
    eyebrow: 'Module 04 · Diligence Vault',
    desc: 'Organizing pitch decks, cap tables (reconciled to PAS-3/MGT-7/MGT-14), financial models, and FEMA/ROC records so diligence doesn’t derail momentum.',
    items: [
      '10-slide, 3-minute-scan pitch deck organization',
      'Fully diluted cap table reconciled to PAS-3/MGT-7/MGT-14',
      'Certificate of Incorporation, MoA/AoA, PAN & GST',
      'Signed co-founder, vesting & IP assignment deeds',
      'Valuation certificates & FC-GPR FEMA filings',
      '24-month cash plan, monthly MIS & statutory logs',
    ],
    accent: 'gold',
    highlight: 'Keep diligence-ready documents in one structured room.',
  },
  {
    icon: Building2,
    title: 'MSME Financial Health & Compliance',
    eyebrow: 'Module 05 · Fyndra & Verdict Alignment',
    desc: 'Standardizing reporting, burn/runway discipline, and capital readiness for growing businesses alongside Belvo Ventures Group sister divisions.',
    items: [
      'Monthly MIS, P&L & cash-flow reporting hygiene',
      'Burn Multiple, LTV:CAC & CAC payback tracking',
      'Working capital & receivables optimization prep',
      'GST, TDS, PF/ESI & ROC compliance alignment',
      'CA & financial modeling support via Fyndra',
      'Legal contracts & agreement review via Verdict',
    ],
    accent: 'emerald',
    highlight: 'Built for both venture startups and revenue-generating MSMEs.',
  },
  {
    icon: BookOpen,
    title: 'Strategic Advisory & Knowledge Hub',
    eyebrow: 'Module 06 · 2026 Frameworks',
    desc: 'Connecting founders with domain advisors and current 2026 Indian fundraising, valuation, and regulatory frameworks—no outdated playbooks.',
    items: [
      '2026 Indian tech funding data (9M 2026: $10.3B total)',
      'Seed selectivity & first-time funded trends',
      'SEBI Angel Fund Accredited Investor rules (Mar 31, 2027 deadline)',
      'Angel Tax Section 56(2)(viib) permanent abolition brief',
      'Berkus, Scorecard, VC Method & Multiples valuation guides',
      'Direct access to Belvo Ventures Group’s 10 divisions',
    ],
    accent: 'gold',
    highlight: 'Grounded in 2026 market and regulatory accuracy.',
  },
]

const capitalNetwork = [
  { icon: Users, label: 'Direct Angel Investors' },
  { icon: Network, label: 'SEBI Angel Funds (AI)' },
  { icon: LineChart, label: 'Micro-VCs & Pre-Seed' },
  { icon: Building2, label: 'Institutional VC Funds' },
  { icon: Target, label: 'Revenue-Based Financing' },
  { icon: Briefcase, label: 'Venture Debt Funds' },
  { icon: Landmark, label: 'NBFC Working Capital' },
  { icon: FileText, label: 'Invoice Financing' },
  { icon: ShieldCheck, label: 'Active Govt. Grants' },
  { icon: Globe, label: 'Strategic Partners' },
  { icon: Handshake, label: 'Fyndra & Verdict Desks' },
  { icon: Layers, label: 'BVG 10-Division Support' },
]

const msmeServices = [
  'Working Capital Loan Readiness (NBFCs)',
  'Invoice Financing & Receivables Prep',
  'Monthly MIS & Financial Health Standardization',
  'Burn, Runway & Margin Discipline',
  'GST, TDS, ROC & Compliance Alignment',
  'CA & Modeling Support via Fyndra',
  'Legal & Agreements Support via Verdict',
  'Capital Strategy Assessment (256-bit Encrypted)',
]

const knowledgePrograms = [
  { icon: Lightbulb, label: '2026 Capital Strategy Guides' },
  { icon: BookOpen, label: 'Funding Stages Playbook' },
  { icon: Users, label: 'Angel vs. VC & SEBI Rules' },
  { icon: Globe, label: 'Investor Readiness & Pitch Decks' },
  { icon: GraduationCap, label: 'Valuation & Dilution Math' },
  { icon: FileText, label: 'Due Diligence Data Room Checklist' },
  { icon: Sparkles, label: 'BVG Ecosystem Advisory Briefs' },
]

const partnerCategories = [
  {
    icon: FileText,
    title: 'Fyndra — CA & Financial',
    items: ['Financial modeling & MIS', 'Audit & tax hygiene', 'Unit economics review'],
  },
  {
    icon: ShieldCheck,
    title: 'Verdict — Legal & Diligence',
    items: ['Co-founder & SHA/SSA agreements', 'ROC / FEMA filings', 'IP & ESOP documentation'],
  },
  {
    icon: TrendingUp,
    title: 'Belvo Digital — Marketing',
    items: ['Growth & acquisition funnels', 'Positioning & brand clarity', 'Predictable ROAS support'],
  },
  {
    icon: Handshake,
    title: 'Belqora — Software & Product',
    items: ['Product & MVP engineering', 'Technical architecture', 'Scalable platform delivery'],
  },
]

export default function Services() {
  return (
    <>
      <section className="relative min-h-[82vh] overflow-hidden pt-28 pb-16" style={{ backgroundColor: '#FFF8F2' }}>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold border text-white" style={{ backgroundColor: '#000000', borderColor: '#000000' }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Capvanta · Division 02 of Belvo Ventures Group
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              style={{ color: '#31274F' }}
            >
              <span>Clarity Before Capital.</span><br />
              <span>Readiness Before</span><br />
              <span className="text-[#FD7C06]">Investor Outreach.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'rgba(0,0,0,0.65)' }}
            >
              Six integrated platform modules covering Venture Readiness Assessments, Capital Strategy, Fundraising CRM, KYC Data Rooms, MSME Financial Health, and the 2026 Knowledge Hub.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold border-2 border-black shadow-lg transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: '#FFFFFF', color: '#000000' }}
              >
                Apply for a Strategy Assessment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/knowledge"
                className="inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: '#31274F' }}
              >
                Explore Knowledge Hub
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl rounded-3xl p-5 sm:p-7 shadow-2xl overflow-hidden border" style={{ backgroundColor: '#FFF8F2', borderColor: 'rgba(0,0,0,0.15)' }}>
              <div className="relative rounded-2xl p-5 border" style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.15)' }}>
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'rgba(0,0,0,0.5)' }}>Ecosystem Flow</p>
                    <h2 className="mt-1 text-xl font-extrabold" style={{ color: '#31274F' }}>From foundation to funding</h2>
                  </div>
                  <Network className="h-8 w-8" style={{ color: '#31274F' }} />
                </div>
                <div className="space-y-3">
                  {ecosystemFlow.map((item, index) => (
                    <div key={item} className="grid grid-cols-[2.5rem_1fr] items-center gap-3">
                      <div className="relative flex justify-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xs font-black border z-10" style={{ color: '#31274F', borderColor: 'rgba(0,0,0,0.15)' }}>
                          0{index + 1}
                        </div>
                        {index < ecosystemFlow.length - 1 && (
                          <div className="absolute top-10 h-6 w-0.5 bg-black/10" />
                        )}
                      </div>
                      <div className="rounded-xl border p-3 font-semibold text-sm" style={{ backgroundColor: '#FFF8F2', borderColor: 'rgba(0,0,0,0.08)', color: '#000000' }}>
                        {item}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="relative overflow-hidden py-24 lg:py-32" style={{ backgroundColor: '#FFF8F2' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold border text-white" style={{ backgroundColor: '#000000', borderColor: '#000000' }}>Platform Module Directory</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: '#31274F' }}>
              Six Core Modules Built for Serious Raises
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: 'rgba(0,0,0,0.6)' }}>
              Designed for Indian founders and MSMEs navigating 14–28 week raises, stricter diligence bars, and shifting 2026 capital regulations.
            </p>
          </motion.div>

          <div className="space-y-6">
            {serviceCards.map((card, index) => {
              const Icon = card.icon

              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-3xl border shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl" style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)' }}
                >
                  <div className="absolute left-0 top-0 h-full w-1.5" style={{ backgroundColor: '#31274F' }} />
                  <div className="grid gap-0 lg:grid-cols-[0.9fr_1.35fr]">
                    <div className="relative border-b p-7 lg:border-b-0 lg:border-r lg:p-9" style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)' }}>
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border" style={{ backgroundColor: '#31274F', borderColor: '#31274F' }}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#FD7C06]">
                        {card.eyebrow}
                      </span>
                      <h3 className="mt-3 text-2xl font-extrabold tracking-tight" style={{ color: '#31274F' }}>
                        {card.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-black/65">
                        {card.desc}
                      </p>
                      {card.highlight && (
                        <div className="mt-6 rounded-2xl border px-4 py-3 text-xs font-bold" style={{ backgroundColor: 'rgba(49,39,79,0.06)', borderColor: 'rgba(49,39,79,0.15)', color: '#31274F' }}>
                          ✓ {card.highlight}
                        </div>
                      )}
                    </div>

                    <div className="p-7 lg:p-9 flex flex-col justify-center">
                      <div className="grid gap-3 sm:grid-cols-2">
                        {card.items.map((item) => (
                          <div key={item} className="flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold" style={{ backgroundColor: '#FFF8F2', borderColor: 'rgba(0,0,0,0.08)', color: '#000000' }}>
                            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" style={{ color: '#31274F' }} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Capital Connectivity Section */}
      <section className="relative overflow-hidden py-24 lg:py-32" style={{ backgroundColor: '#FFF8F2' }}>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold border text-white" style={{ backgroundColor: '#000000', borderColor: '#000000' }}>2026 Capital Options</span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: '#31274F' }}>
                Matching Capital Instruments to Stage Reality
              </h2>
              <p className="mt-4 text-base leading-relaxed" style={{ color: 'rgba(0,0,0,0.65)' }}>
                With overall Indian tech funding at $10.3B in 9M 2026 (+6–7%) while seed funding fell 37% ($698M) and first-time funded startups dropped 30% (338), founders need the right capital mix—not blind equity outreach.
              </p>
              <div className="mt-8 rounded-2xl border p-5" style={{ backgroundColor: 'rgba(49,39,79,0.05)', borderColor: 'rgba(49,39,79,0.15)' }}>
                <p className="text-xs leading-relaxed text-black/70">
                  <strong className="text-black">Transparency Notice:</strong> Capvanta is a strategic advisory and readiness platform under Belvo Ventures Group. We do not sell funding guarantees, loans, or committed capital allocations.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative mx-auto max-w-2xl rounded-3xl border-2 p-5 shadow-xl sm:p-8 lg:flex lg:min-h-[560px] lg:items-center lg:justify-center" style={{ backgroundColor: '#FFFFFF', borderColor: '#000000' }}>
                <div className="absolute inset-8 hidden rounded-full border border-dashed lg:block" style={{ borderColor: '#31274F', opacity: 0.3 }} />
                <div className="absolute inset-20 hidden rounded-full border border-dashed lg:block" style={{ borderColor: '#FD7C06', opacity: 0.2 }} />
                <div className="relative z-10 mx-auto flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 text-center shadow-2xl" style={{ backgroundColor: '#31274F', borderColor: '#31274F' }}>
                  <img src="/logo-white.png" alt="Capvanta" className="h-14 w-auto object-contain" />
                </div>

                <div className="relative z-10 mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:absolute lg:inset-8 lg:mt-0 lg:content-between">
                  {capitalNetwork.map((item, index) => {
                    const Icon = item.icon
                    const alignRight = index % 2 === 1

                    return (
                      <div key={item.label} className={`flex ${alignRight ? 'lg:justify-end' : 'lg:justify-start'}`}>
                        <div className="flex w-full lg:w-auto lg:max-w-[11.5rem] items-center gap-2 rounded-2xl border px-3 py-2 text-xs font-semibold shadow-md" style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)', color: '#000000' }}>
                          <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: '#31274F' }} />
                          <span>{item.label}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MSME & Knowledge Section */}
      <section className="relative overflow-hidden py-24 lg:py-32" style={{ backgroundColor: '#FFF8F2' }}>
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border p-7 shadow-xl sm:p-9" style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.12)' }}
          >
            <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ backgroundColor: '#000000' }}>Tailored Solutions</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight flex items-center gap-3" style={{ color: '#000000' }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border" style={{ backgroundColor: '#31274F', borderColor: '#31274F' }}>
                <Building2 className="h-5 w-5 text-white" />
              </div>
              MSME & Growth Advisory
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-black/60">
              Assisting traditional businesses and growth enterprises to achieve venture readiness, debt optimization, and governance excellence.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {msmeServices.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold" style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)', color: '#000000' }}>
                  <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: '#31274F' }} />
                  {item}
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl border p-7 shadow-xl sm:p-9" style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.12)' }}
          >
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ backgroundColor: '#000000' }}>Knowledge & Awareness</span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight flex items-center gap-3" style={{ color: '#000000' }}>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border" style={{ backgroundColor: '#31274F', borderColor: '#31274F' }}>
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                Knowledge Hub & Masterclasses
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#FD7C06]">By a founder, for founders</p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-black/60">
                Capvanta shares 2026 benchmarks on funding stages, SEBI Angel Fund rules, Angel Tax abolition, pitch deck readiness, valuation methods, and dilution math.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {knowledgePrograms.map((program) => {
                  const ProgramIcon = program.icon

                  return (
                    <div key={program.label} className="flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold" style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)', color: '#000000' }}>
                      <ProgramIcon className="h-4 w-4 shrink-0" style={{ color: '#31274F' }} />
                      {program.label}
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Strategic Partners Network */}
      <section className="relative overflow-hidden py-24 lg:py-32" style={{ backgroundColor: '#FFF8F2' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-white" style={{ backgroundColor: '#000000' }}>Belvo Ventures Group Ecosystem</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: '#31274F' }}>
              Coordinated Across Sister Divisions Under One Roof
            </h2>
            <p className="mt-4 text-base leading-relaxed text-black/60">
              Instead of juggling disconnected freelancers, Capvanta connects founders directly to specialized BVG divisions when financial, legal, growth, or software execution is required.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partnerCategories.map((category, index) => {
              const CategoryIcon = category.icon

              return (
                <motion.article
                  key={category.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-3xl border p-7 shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl" style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.12)' }}
                >
                  <div className="absolute left-0 top-0 h-1 w-full" style={{ backgroundColor: '#31274F' }} />
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border" style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.12)', color: '#31274F' }}>
                    <CategoryIcon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-extrabold" style={{ color: '#000000' }}>{category.title}</h3>
                  <ul className="mt-5 space-y-3 border-t pt-5" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm font-medium" style={{ color: 'rgba(0,0,0,0.6)' }}>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#31274F' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
