import { useEffect, useState } from 'react'
import { Link, useRoute } from 'wouter'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  HelpCircle,
  Share2,
  Sparkles,
  Tag,
} from 'lucide-react'
import { blogsData, type BlogSection } from '../data/blogsData'

const DEFAULT_TITLE = 'Capvanta — By a founder, for founders'
const DEFAULT_DESCRIPTION =
  'Capvanta is a strategic business advisory, venture readiness, fundraising support, and capital connectivity platform helping startups, MSMEs, and growth-stage founders prepare, connect, and grow.'

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(selector)
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(attribute, key)
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', content)
}

function setJsonLdScript(id: string, data: Record<string, unknown> | null) {
  const existing = document.getElementById(id)
  if (!data) {
    existing?.remove()
    return
  }
  let script = existing as HTMLScriptElement | null
  if (!script) {
    script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}

function LinkedInMark({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function renderSection(section: BlogSection, idx: number) {
  switch (section.type) {
    case 'heading':
      return (
        <h2
          key={idx}
          className="pt-4 text-2xl font-black tracking-tight"
          style={{ color: '#31274F' }}
        >
          {section.text}
        </h2>
      )
    case 'subheading':
      return (
        <h3
          key={idx}
          className="pt-2 text-lg font-extrabold"
          style={{ color: '#31274F' }}
        >
          {section.text}
        </h3>
      )
    case 'paragraph':
      return (
        <p key={idx} className="text-base leading-relaxed text-black/80">
          {section.text}
        </p>
      )
    case 'bullets':
      return (
        <ul key={idx} className="space-y-2.5 pl-1">
          {section.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-base leading-relaxed text-black/80">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: '#FD7C06' }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'numbered':
      return (
        <ol key={idx} className="space-y-3">
          {section.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3.5 rounded-2xl border p-4"
              style={{ backgroundColor: '#FFF8F2', borderColor: 'rgba(49,39,79,0.1)' }}
            >
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white mt-0.5"
                style={{ backgroundColor: '#31274F' }}
              >
                {i + 1}
              </span>
              <div className="text-sm sm:text-base leading-relaxed text-black/80">
                <strong className="font-bold text-[#31274F]">{item.title}:</strong> {item.body}
              </div>
            </li>
          ))}
        </ol>
      )
    case 'table':
      return (
        <div key={idx} className="py-2">
          {section.data.caption && (
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-black/50">
              {section.data.caption}
            </p>
          )}
          <div
            className="overflow-x-auto rounded-2xl border shadow-sm"
            style={{ borderColor: 'rgba(49,39,79,0.15)' }}
          >
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr style={{ backgroundColor: '#31274F', color: '#FFFFFF' }}>
                  {section.data.headers.map((header, hIdx) => (
                    <th key={hIdx} className="px-4 py-3.5 font-bold whitespace-nowrap">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.data.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-t transition-colors hover:bg-[#FFF8F2]"
                    style={{
                      borderColor: 'rgba(49,39,79,0.08)',
                      backgroundColor: rIdx % 2 === 1 ? 'rgba(255,248,242,0.55)' : '#FFFFFF',
                    }}
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 align-top ${cIdx === 0 ? 'font-bold text-[#31274F]' : 'text-black/80'}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    case 'callout': {
      const isOrange = section.tone === 'orange'
      return (
        <div
          key={idx}
          className="rounded-2xl border-l-4 p-5 sm:p-6"
          style={{
            backgroundColor: isOrange ? 'rgba(253,124,6,0.07)' : 'rgba(49,39,79,0.05)',
            borderColor: isOrange ? '#FD7C06' : '#31274F',
          }}
        >
          <p
            className="text-xs font-black uppercase tracking-wider mb-1.5"
            style={{ color: isOrange ? '#FD7C06' : '#31274F' }}
          >
            {section.title}
          </p>
          <p className="text-sm sm:text-base text-black/80 leading-relaxed">{section.body}</p>
        </div>
      )
    }
    case 'formula':
      return (
        <div
          key={idx}
          className="rounded-2xl border p-5 sm:p-6 text-center"
          style={{ backgroundColor: '#FFF8F2', borderColor: 'rgba(49,39,79,0.16)' }}
        >
          <p className="text-[11px] font-bold uppercase tracking-wider text-black/50 mb-2">
            {section.label}
          </p>
          <p className="font-mono text-base sm:text-lg font-bold tracking-tight" style={{ color: '#31274F' }}>
            {section.expression}
          </p>
          {section.note && (
            <p className="mt-2.5 text-xs sm:text-sm text-black/65 max-w-2xl mx-auto leading-relaxed">
              {section.note}
            </p>
          )}
        </div>
      )
  }
}

export default function BlogDetail() {
  const [matchSingle, paramsSingle] = useRoute<{ slug: string }>('/blog/:slug')
  const [, paramsPlural] = useRoute<{ slug: string }>('/blogs/:slug')
  const activeSlug = matchSingle ? paramsSingle?.slug : paramsPlural?.slug
  const [copied, setCopied] = useState(false)

  const post = blogsData.find((p) => p.slug === activeSlug)
  const prevPost = post?.prevSlug ? blogsData.find((p) => p.slug === post.prevSlug) : undefined
  const nextPost = post?.nextSlug ? blogsData.find((p) => p.slug === post.nextSlug) : undefined

  useEffect(() => {
    const title = post ? post.metaTitle || post.seoTitle || post.title : 'Article Not Found | Capvanta'
    const description = post ? post.metaDescription || post.summary : DEFAULT_DESCRIPTION
    const keywords = post
      ? [post.primaryKeyword, ...(post.secondaryKeywords ?? [])].filter(Boolean).join(', ')
      : ''

    document.title = title
    setMetaTag('meta[name="description"]', 'name', 'description', description)
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title)
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description)
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', post ? 'article' : 'website')
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords)
    }

    if (post) {
      const canonicalUrl = `${window.location.origin}/blog/${post.slug}`
      setJsonLdScript('blog-article-jsonld', {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description,
        articleSection: post.category,
        keywords,
        datePublished: post.datePublishedISO || post.lastUpdatedISO,
        dateModified: post.lastUpdatedISO,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        author: {
          '@type': 'Person',
          name: post.authorCard.schemaName,
          jobTitle: post.authorCard.role,
          sameAs: [post.authorCard.linkedinUrl],
          ...(post.authorCard.avatarUrl
            ? { image: `${window.location.origin}${post.authorCard.avatarUrl}` }
            : {}),
        },
        publisher: {
          '@type': 'Organization',
          name: 'Capvanta / Belvo Ventures Group',
        },
      })

      if (post.faqSchema && post.faqSchema.length > 0) {
        setJsonLdScript('blog-faq-jsonld', {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqSchema.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        })
      } else {
        setJsonLdScript('blog-faq-jsonld', null)
      }
    } else {
      setJsonLdScript('blog-article-jsonld', null)
      setJsonLdScript('blog-faq-jsonld', null)
    }

    return () => {
      document.title = DEFAULT_TITLE
      setMetaTag('meta[name="description"]', 'name', 'description', DEFAULT_DESCRIPTION)
      setMetaTag('meta[property="og:title"]', 'property', 'og:title', DEFAULT_TITLE)
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', DEFAULT_DESCRIPTION)
      setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website')
      setJsonLdScript('blog-article-jsonld', null)
      setJsonLdScript('blog-faq-jsonld', null)
    }
  }, [post])

  const handleShare = () => {
    if (!post) return
    const url = `${window.location.origin}/blog/${post.slug}`
    navigator.clipboard?.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!post) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-4" style={{ backgroundColor: '#FFF8F2' }}>
        <div className="max-w-xl mx-auto text-center rounded-3xl border bg-white p-10 shadow-md" style={{ borderColor: 'rgba(49,39,79,0.12)' }}>
          <BookOpen className="h-12 w-12 mx-auto mb-4" style={{ color: '#31274F', opacity: 0.4 }} />
          <h1 className="text-2xl font-black" style={{ color: '#31274F' }}>Article not found</h1>
          <p className="text-sm text-black/65 mt-2">
            The article you are looking for may have moved or no longer exists.
          </p>
          <Link
            href="/blogs"
            className="mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white transition-transform hover:scale-105"
            style={{ backgroundColor: '#31274F' }}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all articles
          </Link>
        </div>
      </div>
    )
  }

  const ctaHref = post.ctaTarget?.href || '/contact'
  const ctaLabel = post.ctaTarget?.label || 'Apply for a Strategy Assessment'
  const author = post.authorCard

  return (
    <div className="min-h-screen pt-28 pb-24 overflow-hidden relative" style={{ backgroundColor: '#FFF8F2' }}>
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-24 right-10 w-96 h-96 rounded-full blur-3xl opacity-15" style={{ backgroundColor: '#31274F' }} />
        <div className="absolute bottom-40 left-10 w-96 h-96 rounded-full blur-3xl opacity-15" style={{ backgroundColor: '#FD7C06' }} />
      </div>

      <article className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Top Action Bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-2 text-xs font-bold transition-all hover:shadow-sm"
            style={{ borderColor: 'rgba(49,39,79,0.14)', color: '#31274F' }}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all blogs</span>
          </Link>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-xl border bg-white px-4 py-2 text-xs font-bold transition-all hover:shadow-sm cursor-pointer"
            style={{ borderColor: 'rgba(49,39,79,0.14)', color: copied ? '#FD7C06' : '#31274F' }}
            title="Copy article link"
          >
            <Share2 className="h-4 w-4" />
            <span>{copied ? 'Link Copied!' : 'Share'}</span>
          </button>
        </div>

        {/* 5-Part Series Progress Strip */}
        <div
          className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border bg-white/85 px-4 py-3 text-xs shadow-sm"
          style={{ borderColor: 'rgba(49,39,79,0.1)' }}
        >
          <span className="font-black uppercase tracking-wider text-[10px] mr-1" style={{ color: '#31274F' }}>
            Series
          </span>
          {blogsData.map((item) => {
            const isActive = item.slug === post.slug
            return (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  isActive
                    ? 'text-white shadow-xs'
                    : 'bg-black/5 text-black/65 hover:text-[#31274F]'
                }`}
                style={isActive ? { backgroundColor: '#31274F' } : undefined}
                title={item.title}
              >
                <span>0{item.order}</span>
                <span className="hidden sm:inline max-w-[110px] truncate">{item.category.split('&')[0].trim()}</span>
              </Link>
            )
          })}
        </div>

        {/* Main Article Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl border bg-white p-6 sm:p-10 lg:p-12 shadow-xl space-y-8"
          style={{ borderColor: 'rgba(49,39,79,0.1)' }}
        >
          {/* Meta Header */}
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-black/60 mb-4">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-white text-[11px] font-bold uppercase tracking-wider"
                style={{ backgroundColor: '#31274F' }}
              >
                <Tag className="h-3 w-3 text-[#FD7C06]" />
                {post.category}
              </span>
              <span className="rounded-md px-2.5 py-1 text-[11px] font-bold bg-[#FD7C06]/10 text-[#FD7C06]">
                Part {post.order} of {blogsData.length}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                Last Updated:{' '}
                <time dateTime={post.lastUpdatedISO} className="font-bold text-[#31274F]">
                  {post.lastUpdated}
                </time>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black leading-tight tracking-tight" style={{ color: '#31274F' }}>
              {post.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-black/65 leading-relaxed">
              {post.summary}
            </p>
          </div>

          {/* Verified Author Byline */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border"
            style={{ backgroundColor: 'rgba(49,39,79,0.03)', borderColor: 'rgba(49,39,79,0.1)' }}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className="h-12 w-12 shrink-0 overflow-hidden rounded-full text-white flex items-center justify-center font-bold text-sm ring-2 ring-[#FD7C06]/30 shadow-xs"
                style={{ backgroundColor: '#31274F' }}
              >
                {author.avatarUrl ? (
                  <img
                    src={author.avatarUrl}
                    alt={`${author.name} — ${author.role}`}
                    className="h-full w-full object-cover scale-[1.52] translate-x-[3%] translate-y-[4%]"
                  />
                ) : (
                  author.avatarInitials
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-black text-[#31274F]">{author.name}</p>
                  <span className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold text-[#FD7C06] bg-[#FD7C06]/10 border border-[#FD7C06]/25">
                    <BadgeCheck className="h-3 w-3" />
                    {author.badge}
                  </span>
                </div>
                <p className="text-xs text-black/60 mt-0.5">{author.role}</p>
              </div>
            </div>
            <a
              href={author.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border bg-white px-3 py-1.5 text-xs font-bold transition-colors hover:bg-[#0A66C2]/[0.06]"
              style={{ borderColor: 'rgba(10,102,194,0.25)', color: '#0A66C2' }}
            >
              <LinkedInMark className="h-3.5 w-3.5" />
              LinkedIn
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          </div>

          {/* Takeaways Callout Box */}
          <div
            className="p-6 sm:p-7 rounded-2xl border"
            style={{ backgroundColor: '#FFF8F2', borderColor: 'rgba(49,39,79,0.16)' }}
          >
            <h2
              className="text-xs font-black uppercase tracking-wider flex items-center gap-2 mb-3.5"
              style={{ color: '#31274F' }}
            >
              <Sparkles className="h-4 w-4" style={{ color: '#FD7C06' }} />
              Executive Key Takeaways
            </h2>
            <ul className="space-y-3">
              {post.takeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-black/85 leading-relaxed">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-1" style={{ color: '#FD7C06' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Structured Article Content */}
          <div className="space-y-5 border-t pt-7" style={{ borderColor: 'rgba(49,39,79,0.1)' }}>
            {post.sections && post.sections.length > 0
              ? post.sections.map((section, i) => renderSection(section, i))
              : post.content.map((paragraph, i) => (
                  <p key={i} className="text-base leading-relaxed text-black/80">
                    {paragraph}
                  </p>
                ))}
          </div>

          {/* FAQ Section (matches FAQPage JSON-LD) */}
          {post.faqSchema && post.faqSchema.length > 0 && (
            <section className="border-t pt-7 space-y-4" style={{ borderColor: 'rgba(49,39,79,0.1)' }}>
              <h2 className="text-xl font-black flex items-center gap-2" style={{ color: '#31274F' }}>
                <HelpCircle className="h-5 w-5" style={{ color: '#FD7C06' }} />
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {post.faqSchema.map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border p-5"
                    style={{ backgroundColor: '#FFF8F2', borderColor: 'rgba(49,39,79,0.12)' }}
                  >
                    <h3 className="text-sm sm:text-base font-bold" style={{ color: '#31274F' }}>
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm text-black/75 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Conversion CTA */}
          <div
            className="p-6 sm:p-8 rounded-2xl text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
            style={{ backgroundColor: '#31274F' }}
          >
            <div>
              <h2 className="text-lg font-bold">Connect with Belvo Ventures Group</h2>
              <p className="text-xs sm:text-sm text-white/75 mt-1">
                Submit a confidential Strategy Assessment for Capvanta (Division 02) or connect directly with Hrishikesh on LinkedIn.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={author.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pl-2 pr-4 py-2 rounded-xl font-bold text-xs text-white border border-white/25 transition-colors hover:bg-white/10"
              >
                {author.avatarUrl ? (
                  <span className="h-6 w-6 shrink-0 overflow-hidden rounded-full ring-1 ring-white/40">
                    <img
                      src={author.avatarUrl}
                      alt={author.name}
                      className="h-full w-full object-cover scale-[1.52] translate-x-[3%] translate-y-[4%]"
                    />
                  </span>
                ) : (
                  <LinkedInMark className="h-3.5 w-3.5" />
                )}
                <span>Connect with {author.name}</span>
              </a>
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs text-white transition-transform hover:scale-105 shadow-md"
                style={{ backgroundColor: '#FD7C06' }}
              >
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Sequential Cross-Linking (1 -> 2 -> 3 -> 4 -> 5) */}
          {(prevPost || nextPost) && (
            <nav
              className="grid gap-4 sm:grid-cols-2 border-t pt-7"
              style={{ borderColor: 'rgba(49,39,79,0.1)' }}
              aria-label="Article series navigation"
            >
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="group rounded-2xl border p-4 bg-white transition-all hover:border-[#31274F]/35 hover:shadow-md"
                  style={{ borderColor: 'rgba(49,39,79,0.12)' }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-black/45 flex items-center gap-1">
                    <ArrowLeft className="h-3 w-3" />
                    Previous · Part 0{prevPost.order}
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#31274F] group-hover:text-[#FD7C06] transition-colors line-clamp-2">
                    {prevPost.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {nextPost && (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="group rounded-2xl border p-4 bg-white text-right transition-all hover:border-[#FD7C06]/50 hover:shadow-md"
                  style={{ borderColor: 'rgba(49,39,79,0.12)' }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#FD7C06] flex items-center justify-end gap-1">
                    Next in Series · Part 0{nextPost.order}
                    <ArrowRight className="h-3 w-3" />
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#31274F] group-hover:text-[#FD7C06] transition-colors line-clamp-2">
                    {nextPost.title}
                  </p>
                </Link>
              )}
            </nav>
          )}
        </motion.div>
      </article>
    </div>
  )
}
