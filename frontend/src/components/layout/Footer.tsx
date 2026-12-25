import { Link } from 'wouter'
import { Phone, MapPin, ExternalLink } from 'lucide-react'

function LinkedInIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Target Audience', href: '/target-audience' },
  { label: 'Ecosystem', href: '/ecosystem' },
  { label: 'Why Us', href: '/differentiator' },
  { label: 'Core Values', href: '/core-values' },
  { label: 'Knowledge Hub', href: '/knowledge' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: '#000000' }}>
      <div className="absolute top-0 left-0 w-full h-px" style={{ background: 'linear-gradient(to right, transparent, #FD7C06, transparent)' }} />
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(253,124,6,0.06)' }} />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(253,124,6,0.06)' }} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 group">
              <img
                src="/logo-white.png"
                alt="Capvanta"
                className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed max-w-md" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Division 02 (Funding Support &amp; Strategic Advisory) under Belvo Ventures Group.
              A confidential, readiness-first gateway helping Indian startups and MSMEs prepare,
              structure, and navigate capital strategy.
            </p>
            <a
              href="https://belvo.buzz"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-3.5 rounded-2xl border px-3.5 py-2.5 transition-all duration-200 hover:border-white/30"
              style={{ borderColor: 'rgba(255,255,255,0.12)', backgroundColor: 'rgba(255,255,255,0.03)' }}
            >
              <img
                src="/belvo-logo.png"
                alt="Belvo Ventures Group (BVG)"
                className="h-12 w-12 shrink-0 rounded-xl bg-black object-cover"
              />
              <div className="leading-tight">
                <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  Division 02 of
                </p>
                <p className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5">
                  Belvo Ventures Group (BVG)
                  <ExternalLink className="h-3 w-3 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </p>
                <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  belvo.buzz &middot; 10 divisions &middot; Mumbai
                </p>
              </div>
            </a>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-5" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm transition-all duration-200 inline-block"
                    style={{ color: 'rgba(255,255,255,0.45)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#FD7C06'; e.currentTarget.style.transform = 'translateX(4px)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; e.currentTarget.style.transform = 'translateX(0)' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-5" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="text-sm font-semibold text-white">
                Belvo Ventures Group
              </li>
              <li className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" style={{ color: 'rgba(253,124,6,0.75)' }} />
                <span>Resource Workspace, HMG House, Plot Number 33, MIDC Central Road, Chakala Industrial Area, MIDC, Andheri East, Mumbai, Maharashtra.</span>
              </li>
              <li className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                <Phone className="h-4 w-4 mt-0.5 shrink-0" style={{ color: 'rgba(253,124,6,0.75)' }} />
                <a
                  href="tel:+918928466820"
                  className="transition-colors hover:text-white"
                >
                  +91 8928466820
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                <LinkedInIcon className="h-4 w-4 mt-0.5 shrink-0" style={{ color: 'rgba(253,124,6,0.75)' }} />
                <a
                  href="https://www.linkedin.com/in/hrishi-m-7865a13a7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Hrishikesh Mishra (Founder)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="text-xs text-center sm:text-left" style={{ color: 'rgba(255,255,255,0.4)' }}>
            &copy; {new Date().getFullYear()} Capvanta (Division 02) &middot;{' '}
            <a
              href="https://belvo.buzz"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/25 underline-offset-2 transition-colors hover:text-white"
            >
              Belvo Ventures Group (BVG)
            </a>
            . All rights reserved. Advisory platform; capital commitments are not guaranteed.
          </p>
          <div className="flex gap-6 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            <Link href="/contact" className="transition-all hover:underline" style={{ color: 'inherit' }} onMouseEnter={(e) => e.currentTarget.style.color = '#FD7C06'} onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}>Strategy Assessment</Link>
            <Link href="/ecosystem" className="transition-all hover:underline" style={{ color: 'inherit' }} onMouseEnter={(e) => e.currentTarget.style.color = '#FD7C06'} onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}>BVG Ecosystem</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
