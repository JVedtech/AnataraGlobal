import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function BrandClosingCTA() {
  return (
    <section className="relative py-24 lg:py-32 bg-deep-navy overflow-hidden" aria-labelledby="closing-heading">
      <div className="absolute inset-0 bg-gradient-to-br from-deep-navy via-deep-navy to-deep-navy-dark" />
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gold/10 blur-3xl animate-float pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-emerald/10 blur-3xl animate-float pointer-events-none" style={{ animationDelay: '3s' }} />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)', backgroundSize: '44px 44px' }} />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-8">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span className="text-[11px] font-semibold tracking-widest uppercase text-white/70">
              Capvanta · Division 02 of Belvo Ventures Group
            </span>
          </div>

          {/* Short Company Description */}
          <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-3xl mx-auto">
            Capvanta is Division 02 (Funding Support &amp; Strategic Advisory) inside Belvo Ventures Group —
            a Mumbai-based, 10-division ecosystem founded in February 2022 by Hrishikesh Mishra. Built with a
            50-person team and a nationwide internship initiative that has trained 1,000+ learners, we help
            startups and MSMEs become diligence-ready before approaching capital.
          </p>
        </motion.div>

        {/* Closing Brand Statement */}
        <motion.h2
          id="closing-heading"
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white"
        >
          Democratizing Business Knowledge.
          <br />
          Connecting Opportunities.{' '}
          <span className="text-gradient-premium bg-gradient-to-r from-gold via-gold-light to-emerald bg-clip-text text-transparent">
            Enabling Growth.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-sm sm:text-base text-white/60 leading-relaxed max-w-2xl mx-auto"
        >
          No cold-blast outreach or hype — coordinate fundraising readiness alongside Fyndra (CA &amp; modeling),
          Verdict (legal &amp; due diligence), Belvo Digital (growth), and Belqora (software) under one roof.
        </motion.p>

        {/* CTA Section */}
        <motion.h3
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 text-lg sm:text-xl font-bold text-white tracking-tight"
        >
          Ready to Build a Clear Capital Strategy?
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="/contact"
            whileHover={{ y: -3, boxShadow: '0 12px 40px rgba(184,138,43,0.35)' }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-gold to-gold-dark px-8 py-4 text-sm font-bold text-white shadow-lg shadow-gold/20"
          >
            Apply for a Strategy Assessment
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>

          <motion.a
            href="/ecosystem"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xl px-8 py-4 text-sm font-bold text-white hover:bg-white/10 hover:border-white/25 transition-colors duration-300"
          >
            Connect with Belvo Ventures Group
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}