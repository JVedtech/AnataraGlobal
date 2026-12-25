import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, Sparkles, Lightbulb,
  Building2, Rocket, HeartHandshake, Cpu, Cloud, GraduationCap,
  ShoppingBag, Heart, CheckCircle2, Play
} from 'lucide-react'

const audienceTabs = [
  {
    id: 'startups',
    label: 'Early-Stage Founders',
    icon: Rocket,
    subGroups: [
      {
        title: 'Pre-Seed Readiness (14–22 Weeks)',
        desc: 'For teams validating problem, wedge product, and initial narrative before pitching.',
        points: ['Venture Readiness Assessment', '10-slide 3-minute pitch deck', 'Founder & vesting agreements', 'Runway buffer (7–8 months)', 'Active grant & angel mapping'],
      },
      {
        title: 'Seed Stage Preparation (18–28 Weeks)',
        desc: 'For startups demonstrating early traction and repeatable acquisition loops.',
        points: ['Investor Pipeline & Fundraising CRM', 'Cap table reconciled (PAS-3/MGT-7)', 'Berkus/Scorecard/VC valuation prep', 'Runway buffer (9–10 months)', 'SEBI Angel Fund & micro-VC fit'],
      },
      {
        title: 'Series A Preparation',
        desc: 'For teams scaling repeatable unit economics and institutional governance.',
        points: ['Burn Multiple, NRR & CAC payback', 'FEMA / FC-GPR & ROC audit prep', 'Full KYC Virtual Data Room', 'Venture debt runway layering', 'Fyndra & Verdict coordination'],
      },
    ],
  },
  {
    id: 'msmes',
    label: 'MSMEs & SMEs',
    icon: Building2,
    subGroups: [
      {
        title: 'Revenue-Generating MSMEs',
        desc: 'Accessing structured working capital without unnecessary equity dilution.',
        points: ['NBFC working capital prep (₹5L–₹2 Cr)', 'Monthly MIS & P&L hygiene', 'Cash-flow & margin discipline', 'Statutory GST/TDS/ROC alignment'],
      },
      {
        title: 'B2B Receivables Businesses',
        desc: 'Unlocking liquidity tied up in enterprise billing cycles.',
        points: ['Invoice financing prep (80%–85%)', 'Receivables aging documentation', 'Customer contract organization', 'Working capital cycle review'],
      },
      {
        title: 'D2C & Consumer Brands',
        desc: 'Matching capital cost to predictable marketing unit economics.',
        points: ['RBF eligibility review (₹10L–₹10+ Cr)', 'CM2 & ROAS payback reporting', 'Inventory cash-cycle planning', 'Belvo Digital growth alignment'],
      },
      {
        title: 'Growing Family Enterprises',
        desc: 'Standardizing financial health and governance for institutional partners.',
        points: ['Financial health benchmarking', 'Clean shareholding documentation', 'CA & compliance coordination (Fyndra)', 'Legal agreement review (Verdict)'],
      },
    ],
  },
  {
    id: 'emerging',
    label: 'Advisors & Capital Providers',
    icon: Lightbulb,
    industries: [
      { icon: Heart, label: 'Direct Angel Investors', points: ['Pre-screened readiness diagnostics', 'Clean pitch narratives', 'Transparent stage fit'] },
      { icon: Cpu, label: 'SEBI Angel Funds (AIs)', points: ['Accredited-investor transition context', 'Compliance-first data rooms', 'Structured cap tables'] },
      { icon: Cloud, label: 'Micro-VCs & Pre-Seed Funds', points: ['Thesis & cheque-size alignment', 'Reconciled ROC/PAS-3 records', 'Unit economics snapshots'] },
      { icon: GraduationCap, label: 'Institutional VC Funds', points: ['Diligence-ready VDR folders', 'Cohort & retention transparency', 'Clean legal/IP assignments'] },
      { icon: ShoppingBag, label: 'RBF & Venture Debt Lenders', points: ['Revenue & ROAS consistency', 'Burn Multiple visibility', 'Receivables documentation'] },
      { icon: HeartHandshake, label: 'BVG Advisory Specialists', points: ['Coordinated Fyndra & Verdict workflows', 'Single-room founder context', 'No fragmented handoffs'] },
    ],
  },
]

const journeyStages = [
  { stage: 'Step 01', title: 'Strategy Assessment', desc: 'Confidential 256-bit encrypted intake to diagnose real readiness gaps.' },
  { stage: 'Step 02', title: 'Readiness & Compliance', desc: 'Fix deck, financial model, cap table, and ROC/FEMA gaps with Fyndra & Verdict.' },
  { stage: 'Step 03', title: 'Capital Strategy & CRM', desc: 'Select equity or non-dilutive instruments and sequence outreach waves.' },
  { stage: 'Step 04', title: 'Diligence & Execution', desc: 'Run investor reviews from one structured KYC data room with zero guesswork.' },
]

export default function Solutions() {
  const [activeTab, setActiveTab] = useState('startups')

  const currentTab = audienceTabs.find(t => t.id === activeTab) || audienceTabs[0]

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[65vh] flex items-center overflow-hidden bg-gradient-to-br from-deep-navy via-deep-navy-dark to-deep-navy pt-28 pb-16">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-emerald/10 blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-gold/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
        </div>
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-xs font-semibold text-emerald-light border border-emerald/20 mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-light" />
              Target Audience
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight"
            >
              Empowering Businesses<br />
              <span className="bg-gradient-to-r from-emerald-light via-emerald to-emerald-dark bg-clip-text text-transparent">
                At Every Growth Stage
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-white/70 leading-relaxed max-w-xl"
            >
              Capvanta (Division 02 of Belvo Ventures Group) delivers stage-matched readiness,
              capital strategy, and diligence infrastructure for early-stage founders, MSMEs,
              and capital providers across India.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald to-emerald-dark px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald/20 hover:shadow-xl hover:shadow-emerald/30 hover:scale-105 transition-all duration-300"
              >
                Apply for a Strategy Assessment
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/ecosystem"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/10 hover:border-white/25 hover:scale-105 transition-all duration-300"
              >
                <Play className="h-4 w-4 fill-white/10" />
                Connect with Belvo Ventures Group
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Audience Tabs */}
      <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="inline-block rounded-full px-4 py-1 text-xs font-semibold tracking-widest uppercase" style={{ backgroundColor: '#000000', color: '#FFFFFF' }}>Who We Serve</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-deep-navy tracking-tight">
              Tailored to Stage Reality
            </h2>
            <p className="mt-4 text-medium-gray text-base leading-relaxed">
              Capvanta structures preparation differently for venture startups, working-capital MSMEs,
              and capital providers reviewing diligence-ready profiles.
            </p>
          </motion.div>

          {/* Tab Selector */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {audienceTabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'bg-deep-navy text-white border-deep-navy shadow-lg scale-105'
                      : 'bg-white text-medium-gray border-border-gray hover:border-deep-navy/30 hover:text-deep-navy'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-gold' : ''}`} />
                  {tab.label}
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Startups / MSMEs */}
              {activeTab !== 'emerging' && currentTab.subGroups && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentTab.subGroups.map((group, idx) => (
                    <motion.div
                      key={group.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      whileHover={{ y: -4 }}
                      className="rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
                      style={{ backgroundColor: '#FFFFFF', border: '1px solid #000000' }}
                    >
                      <h3 className="text-base font-extrabold mb-1" style={{ color: '#000000' }}>{group.title}</h3>
                      <p className="text-xs mb-4" style={{ color: 'rgba(0,0,0,0.5)' }}>{group.desc}</p>
                      <div className="space-y-2">
                        {group.points.map((point) => (
                          <div key={point} className="flex items-center gap-2 text-xs font-medium" style={{ color: 'rgba(0,0,0,0.7)' }}>
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                            {point}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Emerging Businesses */}
              {activeTab === 'emerging' && currentTab.industries && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentTab.industries.map((ind, idx) => {
                    const IndIcon = ind.icon
                    return (
                      <motion.div
                        key={ind.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        whileHover={{ y: -4 }}
                        className="rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
                        style={{ backgroundColor: '#FFFFFF', border: '1px solid #000000' }}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border mb-4"
                          style={{ backgroundColor: 'rgba(0,128,129,0.08)', borderColor: 'rgba(0,128,129,0.15)', color: 'var(--color-accent)' }}>
                          <IndIcon className="h-6 w-6" />
                        </div>
                        <h3 className="text-base font-extrabold mb-3" style={{ color: '#000000' }}>{ind.label}</h3>
                        <div className="space-y-2">
                          {ind.points.map((point) => (
                            <div key={point} className="flex items-center gap-2 text-xs font-medium" style={{ color: 'rgba(0,0,0,0.7)' }}>
                              <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--color-accent-light)' }} />
                              {point}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Business Growth Journey */}
      <section className="relative py-24 lg:py-32 bg-light-gray overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-block rounded-full px-4 py-1 text-xs font-semibold tracking-widest uppercase" style={{ backgroundColor: '#000000', color: '#FFFFFF' }}>Growth Journey</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ color: 'var(--color-accent)' }}>
              From Foundation To Scale
            </h2>
          </motion.div>

          <div className="relative">
            <div className="hidden lg:block absolute top-[13px] left-0 right-0 h-px" style={{ backgroundColor: 'rgba(0,0,0,0.06)' }}>
              <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="h-full origin-left" style={{ background: 'linear-gradient(90deg, var(--color-accent), var(--color-accent-light), var(--color-accent))' }} />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {journeyStages.map((stage, idx) => (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12 }}
                  className="relative"
                >
                  <div className="hidden lg:flex relative z-10 h-[26px] items-center mb-6">
                    <div className="h-6 w-6 rounded-full bg-white border-2 flex items-center justify-center"
                      style={{ borderColor: 'var(--color-accent-light)' }}>
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--color-accent-light)' }} />
                    </div>
                  </div>

                  <div className="rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }}>
                    <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: 'var(--color-accent-light)' }}>{stage.stage}</span>
                    <h3 className="text-lg font-extrabold mt-1" style={{ color: '#000000' }}>{stage.title}</h3>
                    <p className="text-xs mt-2" style={{ color: 'rgba(0,0,0,0.5)' }}>{stage.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 bg-deep-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Start With Clarity, Not Cold Emails
          </h2>
          <p className="mt-4 text-white/65 text-lg max-w-xl mx-auto">
            Complete our confidential, 256-bit encrypted Strategy Assessment to benchmark your readiness.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold to-gold-dark px-6 py-3 text-sm font-bold uppercase tracking-wider text-deep-navy shadow-md hover:shadow-lg hover:shadow-gold/30 hover:scale-105 transition-all duration-300"
            >
              Apply for a Strategy Assessment
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/ecosystem"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-all duration-300"
            >
              Connect with Belvo Ventures Group
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
