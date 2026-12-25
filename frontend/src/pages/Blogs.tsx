import { useState, useMemo, useEffect } from 'react'
import { Link } from 'wouter'
import { motion } from 'framer-motion'
import {
  Search,
  BookOpen,
  Clock,
  ArrowRight,
  Sparkles,
  Share2,
  BadgeCheck,
  Calendar,
  ExternalLink,
  Compass,
  Layers,
  Landmark,
  FileCheck2,
  LineChart,
} from 'lucide-react'
import {
  blogsData,
  BLOG_CATEGORIES,
  VERIFIED_FOUNDER_AUTHOR,
  type BlogPost,
  type BlogCategory,
} from '../data/blogsData'

const categoryIconMap: Record<BlogCategory, typeof Compass> = {
  'About Capvanta & Capital Strategy': Compass,
  'Funding Stages': Layers,
  'Investors & Ecosystem': Landmark,
  'Investor Readiness & Pitch Decks': FileCheck2,
  'Valuation & Financial Management': LineChart,
}

const categories = ['All', ...BLOG_CATEGORIES] as const
type CategoryType = 'All' | BlogCategory

const BLOG_INDEX_TITLE = 'Capvanta Blog | Startup Fundraising, Valuation & Strategy (2026)'
const BLOG_INDEX_DESC =
  'Read Capvanta’s 5-part SEO-optimized founder series covering capital strategy, funding stages, SEBI angel rules, pitch decks, due diligence, and startup valuation in India.'

function LinkedInMark({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export default function Blogs() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null)

  useEffect(() => {
    document.title = BLOG_INDEX_TITLE
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', BLOG_INDEX_DESC)
  }, [])

  const filteredPosts = useMemo(() => {
    return blogsData.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
      const query = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.summary.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        (post.primaryKeyword?.toLowerCase().includes(query) ?? false) ||
        (post.secondaryKeywords?.some((k) => k.toLowerCase().includes(query)) ?? false) ||
        post.takeaways.some((t) => t.toLowerCase().includes(query))
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  const handleShare = (e: React.MouseEvent, post: BlogPost) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard?.writeText(`${window.location.origin}/blog/${post.slug}`)
    setCopiedSlug(post.slug)
    setTimeout(() => setCopiedSlug((prev) => (prev === post.slug ? null : prev)), 2000)
  }

  return (
    <div className="min-h-screen pt-28 pb-24 overflow-hidden relative" style={{ backgroundColor: '#FFF8F2' }}>
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: '#31274F' }} />
        <div className="absolute bottom-40 left-10 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: '#FD7C06' }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Hero */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold border mb-4"
            style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(49,39,79,0.15)', color: '#31274F' }}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FD7C06]" />
            Capvanta · Division 02 of Belvo Ventures Group
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black tracking-tight"
            style={{ color: '#31274F' }}
          >
            Founder Fundraising &amp; Capital Playbooks
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-black/65 leading-relaxed"
          >
            A structured 5-part editorial series for Indian startups and MSMEs—covering capital strategy, funding stages, SEBI angel rules, pitch decks, due diligence, valuation, and 2026 growth metrics.
          </motion.p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="max-w-5xl mx-auto mb-12 space-y-5">
          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-black/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles on SEBI rules, valuation, pitch decks, dilution, burn multiple..."
              className="w-full rounded-2xl border pl-12 pr-16 py-3.5 text-sm font-medium bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#31274F] transition-all"
              style={{ borderColor: 'rgba(0,0,0,0.1)' }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-black/40 hover:text-black cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Exact 5 Category Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer ${
                    isSelected
                      ? 'bg-[#31274F] text-white border-[#31274F] shadow-md scale-[1.03]'
                      : 'bg-white text-black/70 border-black/10 hover:border-[#31274F]/30 hover:text-[#31274F]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Blog Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-black/10 p-8 max-w-xl mx-auto">
            <BookOpen className="h-10 w-10 mx-auto text-black/30 mb-3" />
            <h3 className="text-lg font-bold text-black">No articles found</h3>
            <p className="text-sm text-black/60 mt-1">Try adjusting your search terms or selecting another category.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery('') }}
              className="mt-4 px-4 py-2 bg-[#31274F] text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, idx) => {
              const CategoryIcon = categoryIconMap[post.category]
              return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group rounded-3xl border bg-white shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                style={{ borderColor: 'rgba(49,39,79,0.1)' }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex flex-1 flex-col justify-between p-7 focus:outline-none"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-[#31274F]/6 text-[#31274F]">
                        <CategoryIcon className="h-3 w-3 shrink-0 text-[#FD7C06]" />
                        <span className="line-clamp-1">{post.category}</span>
                      </span>
                      <span className="shrink-0 rounded-md px-2 py-0.5 text-[10px] font-black text-white" style={{ backgroundColor: '#31274F' }}>
                        0{post.order}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-black/50 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        Updated {post.lastUpdated}
                      </span>
                    </div>

                    <h2 className="text-xl font-black text-black group-hover:text-[#31274F] transition-colors leading-snug">
                      {post.title}
                    </h2>

                    <p className="mt-3 text-sm text-black/65 line-clamp-3 leading-relaxed">
                      {post.summary}
                    </p>

                    <div className="mt-4 pt-4 border-t border-black/5 space-y-1.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-black/40">Key Highlight</p>
                      <p className="text-xs text-black/80 font-medium line-clamp-2">
                        &bull; {post.takeaways[0]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-black/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="h-10 w-10 shrink-0 rounded-xl bg-[#31274F] text-[#FD7C06] shadow-sm flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                        <CategoryIcon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-black truncate">
                          {post.author.name}
                        </p>
                        <p className="text-[10px] text-black/55 truncate">{post.author.role}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => handleShare(e, post)}
                        className="p-2 rounded-xl border border-black/10 hover:bg-black/5 text-black/55 hover:text-[#31274F] transition-all text-[11px] flex items-center gap-1 cursor-pointer"
                        title="Share link"
                        aria-label={`Copy link for ${post.title}`}
                      >
                        <Share2 className="h-3.5 w-3.5" />
                        {copiedSlug === post.slug && (
                          <span className="font-bold" style={{ color: '#FD7C06' }}>Copied!</span>
                        )}
                      </button>

                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#31274F] group-hover:text-[#FD7C06] transition-colors group-hover:translate-x-0.5">
                        <span>Read</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
              )
            })}
          </div>
        )}

        {/* Verified Founder Author Card */}
        <section
          className="mt-14 rounded-3xl border bg-white p-6 sm:p-7 shadow-sm max-w-5xl mx-auto"
          style={{ borderColor: 'rgba(49,39,79,0.1)' }}
          aria-label="Verified Author"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div
              className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl text-white flex items-center justify-center text-base font-black self-start sm:self-center shadow-sm ring-2 ring-[#FD7C06]/30"
              style={{ backgroundColor: '#31274F' }}
            >
              {VERIFIED_FOUNDER_AUTHOR.avatarUrl ? (
                <img
                  src={VERIFIED_FOUNDER_AUTHOR.avatarUrl}
                  alt="Hrishikesh — Founder, Belvo Ventures Group"
                  className="h-full w-full object-cover scale-[1.52] translate-x-[3%] translate-y-[4%]"
                />
              ) : (
                VERIFIED_FOUNDER_AUTHOR.avatarInitials
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-black" style={{ color: '#31274F' }}>
                  {VERIFIED_FOUNDER_AUTHOR.name}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold text-[#FD7C06] bg-[#FD7C06]/10">
                  <BadgeCheck className="h-3 w-3" />
                  {VERIFIED_FOUNDER_AUTHOR.badge}
                </span>
              </div>
              <p className="text-xs font-semibold text-black/60 mt-0.5">
                {VERIFIED_FOUNDER_AUTHOR.role}
              </p>
              <div className="mt-3 space-y-2.5 text-sm text-black/75 leading-relaxed">
                {VERIFIED_FOUNDER_AUTHOR.bio.split('\n\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap sm:flex-col items-stretch gap-2 shrink-0">
              <a
                href={VERIFIED_FOUNDER_AUTHOR.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors hover:bg-[#0A66C2]/[0.06]"
                style={{ borderColor: 'rgba(10,102,194,0.22)', color: '#0A66C2' }}
              >
                <LinkedInMark className="h-3.5 w-3.5" />
                LinkedIn
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white transition-transform hover:scale-[1.03]"
                style={{ backgroundColor: '#31274F' }}
              >
                Assessment
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
