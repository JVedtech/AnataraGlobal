import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2, LineChart, Briefcase, CheckCircle2,
  ArrowRight, Sparkles, Scale, BookOpen, Shield
} from 'lucide-react'

const services = [
  {
    id: 'readiness',
    icon: Building2,
    title: 'Venture Readiness Assessments',
    subtitle: 'Strategy Assessment Intake',
    description: 'Diagnosing product, traction, legal, and financial gaps through a confidential Strategy Assessment before you begin investor outreach.',
    benefits: [
      '256-bit encrypted Strategy Assessment intake',
      'Product, traction & stage-reality gap diagnostics',
      'Milestone proof review across Pre-Seed to Series A',
      'Clear pre-raise remediation roadmap',
    ],
    metric: '256-bit',
    metricLabel: 'Encrypted Intake',
    primaryColor: 'var(--color-accent)',
    primaryFaded: 'rgba(0,128,129,0.15)',
  },
  {
    id: 'capital',
    icon: LineChart,
    title: 'Capital Strategy & Fundraising Advisory',
    subtitle: 'Equity & Non-Dilutive Fit',
    description: 'Matching Pre-Seed, Seed, Series A, RBF, Venture Debt, NBFC working capital, invoice financing, and active grant options to stage reality.',
    benefits: [
      'Equity round planning (Pre-Seed, Seed, Series A)',
      'Non-dilutive mix: RBF, Venture Debt & NBFC loans',
      'Invoice financing & working capital structuring',
      'Active grants (post-SISFS closure May 31, 2026)',
    ],
    metric: '14–28w',
    metricLabel: '2026 Raise Timeline',
    primaryColor: 'var(--color-accent-light)',
    primaryFaded: 'rgba(51,181,181,0.15)',
  },
  {
    id: 'crm',
    icon: Briefcase,
    title: 'Investor Pipeline & Fundraising CRM',
    subtitle: 'Round Execution Tracking',
    description: 'Tracking rounds, investor contacts, outreach waves, and follow-ups in one structured workspace instead of scattered spreadsheets.',
    benefits: [
      'Round-level stage and thesis alignment filters',
      'Sequenced outreach waves & follow-up discipline',
      'Centralized investor contact & note history',
      'Built for 14–22w Pre-Seed & 18–28w Seed cycles',
    ],
    metric: '1 Hub',
    metricLabel: 'Pipeline Control',
    primaryColor: 'var(--color-accent)',
    primaryFaded: 'rgba(0,128,129,0.15)',
  },
  {
    id: 'dataroom',
    icon: Shield,
    title: 'Secure Document & KYC Data Room',
    subtitle: 'Diligence Preparedness',
    description: 'Organizing pitch decks, cap tables reconciled to PAS-3/MGT-7/MGT-14, financial models, and FEMA/ROC records for clean investor review.',
    benefits: [
      'Structured VDR for decks, teasers & MIS packs',
      'Cap table reconciled to PAS-3 / MGT-7 / MGT-14',
      'FEMA pricing norms, FC-GPR & ROC compliance files',
      'Co-founder agreements, vesting & IP assignment logs',
    ],
    metric: 'KYC',
    metricLabel: 'Audit-Structured Vault',
    primaryColor: 'var(--color-accent-light)',
    primaryFaded: 'rgba(51,181,181,0.15)',
  },
  {
    id: 'msme',
    icon: Scale,
    title: 'MSME Financial Health & Compliance',
    subtitle: 'Coordinated With Fyndra & Verdict',
    description: 'Standardizing reporting, burn/runway discipline, and capital readiness for growing businesses through Belvo Ventures Group sister divisions.',
    benefits: [
      'Monthly MIS, P&L & burn/runway hygiene',
      'Unit economics, CAC payback & margin tracking',
      'NBFC working capital & invoice financing prep',
      'CA & legal coordination via Fyndra & Verdict',
    ],
    metric: 'BVG',
    metricLabel: 'Integrated Ecosystem',
    primaryColor: 'var(--color-accent)',
    primaryFaded: 'rgba(0,128,129,0.15)',
  },
  {
    id: 'knowledge',
    icon: BookOpen,
    title: 'Strategic Advisory & Knowledge Hub',
    subtitle: '2026 Frameworks & Insights',
    description: 'Connecting founders with domain advisors and up-to-date 2026 regulatory, valuation, and fundraising frameworks—free of outdated hype.',
    benefits: [
      '2026 Indian market benchmarks (Tracxn 9M 2026)',
      'SEBI Angel Fund AI transition & Angel Tax updates',
      'Berkus, Scorecard, VC Method & dilution math guides',
      'Access to BVG’s 10-division advisory ecosystem',
    ],
    metric: '2026',
    metricLabel: 'Current Benchmarks',
    primaryColor: 'var(--color-accent-light)',
    primaryFaded: 'rgba(51,181,181,0.15)',
  },
]

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState('readiness')

  const currentService = services.find((s) => s.id === activeTab) || services[0]
  const IconComponent = currentService.icon

  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: '#000000' }}>
      {/* Decorative Gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full opacity-[0.04] blur-3xl" style={{ backgroundColor: 'var(--color-accent)' }} />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full opacity-[0.04] blur-3xl" style={{ backgroundColor: 'var(--color-accent-light)' }} />
      </div>

      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold border mb-4"
            style={{ backgroundColor: 'rgba(51,181,181,0.08)', borderColor: 'rgba(51,181,181,0.2)', color: 'var(--color-accent-light)' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Capvanta Platform Modules
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight"
            style={{ color: '#FFFFFF' }}
          >
            Readiness-First Modules for Founders &amp; MSMEs
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.6)' }}
          >
            Every module inside Division 02 is built to replace fragmented guesswork with structured readiness, clean compliance, and disciplined capital strategy.
          </motion.p>
        </div>

        {/* Tab Selection buttons */}
        <div className="flex flex-col lg:flex-row gap-12 items-stretch">
          <div className="lg:w-1/3 flex flex-col gap-4 justify-center">
            {services.map((service) => {
              const ServiceIcon = service.icon
              const isActive = activeTab === service.id
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveTab(service.id)}
                  className={`group relative text-left p-6 rounded-2xl border transition-all duration-300 flex items-start gap-4 ${
                    isActive
                      ? 'bg-white/[0.07] border-white/20'
                      : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="activeBorder" 
                      className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
                      style={{ borderColor: service.primaryColor }}
                    />
                  )}
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                    isActive 
                      ? 'scale-105' 
                      : 'bg-white/5 border-white/10 text-white/50 group-hover:text-white/80 group-hover:border-white/20'
                  }`}
                    style={isActive ? { backgroundColor: service.primaryFaded, borderColor: service.primaryColor, color: service.primaryColor } : undefined}>
                    <ServiceIcon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold text-base transition-colors ${
                      isActive ? 'text-white' : 'text-white/70 group-hover:text-white'
                    }`}>
                      {service.title}
                    </h3>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>{service.subtitle}</p>
                  </div>
                  <ArrowRight className={`h-4 w-4 shrink-0 transition-transform duration-300 mt-1 ${
                    isActive ? 'translate-x-1' : 'text-white/20 group-hover:text-white/40'
                  }`} style={{ color: isActive ? service.primaryColor : undefined }} />
                </button>
              )
            })}
          </div>

          {/* Active Tab Details */}
          <div className="flex-1 lg:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="h-full rounded-3xl border bg-white/[0.03] backdrop-blur-md p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden"
                style={{ borderColor: 'rgba(255,255,255,0.1)' }}
              >
                {/* Background glow specific to card */}
                <div 
                  className="absolute -right-20 -top-20 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
                  style={{ backgroundColor: currentService.primaryColor }}
                />

                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div 
                      className="p-3 rounded-xl border flex items-center justify-center"
                      style={{ 
                        backgroundColor: currentService.primaryFaded,
                        borderColor: currentService.primaryColor,
                        color: currentService.primaryColor 
                      }}
                    >
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold tracking-widest uppercase" style={{ color: currentService.primaryColor }}>
                        {currentService.subtitle}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                        {currentService.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg leading-relaxed text-white/70 mb-8 max-w-xl">
                    {currentService.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 mb-8">
                    {currentService.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-3 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                        <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" style={{ color: currentService.primaryColor }} />
                        <span className="text-sm font-medium text-white/90">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl sm:text-4xl font-black text-white">{currentService.metric}</span>
                    <span className="text-xs uppercase tracking-wider font-semibold text-white/50">{currentService.metricLabel}</span>
                  </div>

                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-white text-black transition-all duration-300 hover:scale-105 hover:bg-white/90"
                  >
                    <span>Apply for a Strategy Assessment</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
