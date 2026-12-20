import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Repeat2, LayoutDashboard, ShoppingBag, ClipboardList, Eye, Zap } from 'lucide-react'
import RevealOnScroll from '@/components/ui/RevealOnScroll'
import { getAlternates, breadcrumb, serviceSchema, socialMeta } from '@/lib/seo'
import { JsonLd } from '@/lib/JsonLd'
import { ClientFeature } from '@/components/ui/ClientSpotlight'
import { getVerifiedTestimonial } from '@/content/testimonials'

export const metadata: Metadata = {
  title: 'For Developers — Sample Villas & Multi-Villa Execution',
  description:
    'Consistent interior execution across sample villas and multi-villa developments in the Alibag belt — quality, procurement and buyer visibility in HSIOS™.',
  alternates: getAlternates('/for-developers'),
  ...socialMeta('/for-developers', 'For Developers — Sample Villas & Multi-Villa Execution', 'Consistent interior execution across sample villas and multi-villa developments in the Alibag belt — quality, procurement and buyer visibility in HSIOS™.'),
}

const serviceData = serviceSchema({
  name: 'Scalable Luxury Interior Execution for Real Estate Developers',
  description:
    'HSIOS™ standardises premium interior execution across multi-unit developments — consistent quality, procurement efficiency, and buyer transparency at any scale.',
  url: 'https://www.hsios.in/for-developers',
  areaServed: ['India'],
})

const breadcrumbSchema = breadcrumb([
  { name: 'Home', url: 'https://www.hsios.in' },
  { name: 'For Developers', url: 'https://www.hsios.in/for-developers' },
])

const developerBenefits = [
  { Icon: Repeat2,         title: 'Standardised Execution',  desc: 'Repeatable execution templates across all units — consistent quality, every unit, every time.' },
  { Icon: LayoutDashboard, title: 'Multi-Unit Dashboard',    desc: 'All units, all progress, one view. Costs, timelines, and milestones across your entire portfolio.' },
  { Icon: ShoppingBag,     title: 'Procurement Efficiency',  desc: 'Consolidated procurement across units reduces cost, eliminates duplication, and improves lead times.' },
  { Icon: ClipboardList,   title: 'Quality Documentation',   desc: 'Auditable quality records for every unit — milestone-verified, permanently documented, and shareable with buyers.' },
  // [CONFIRM] Is a per-buyer progress portal live? Worded as "on request" until confirmed.
  { Icon: Eye,             title: 'Buyer Transparency',      desc: 'On request, give buyers real-time progress visibility on their own unit as a sales differentiator — premium execution, proven before handover.' },
  { Icon: Zap,             title: 'Faster Handover',         desc: 'Structured trade sequencing and quality gates reduce rework — accelerating handover by weeks.' },
]

const useCases = [
  {
    title: 'Sample Villa Fit-Out',
    desc: 'Your sample villa is your most powerful sales tool. HSIOS™ ensures it is delivered to specification, on time, with a documented quality record to present to buyers.',
    image: '/hestia-villa-bellissimo.jpg',
  },
  {
    title: 'Multi-Unit Luxury Development',
    desc: 'Delivering 10, 20 or 50 premium residences with consistent interior quality requires a system. HSIOS™ is that system — tracking every unit, every phase, every rupee.',
    image: '/projects-casa-frangipani-3.jpg',
  },
  {
    title: 'Boutique Resort Interiors',
    desc: 'Boutique hospitality demands finish consistency that standard execution rarely achieves. HSIOS™ brings structured trade sequencing and milestone-verified quality to every room — at every price point.',
    image: '/hestia-serenity-villa.jpg',
  },
]

export default async function ForDevelopersPage() {
  return (
    <>
      <JsonLd data={[serviceData, breadcrumbSchema]} />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative min-h-[100svh] flex items-end pb-24 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/projects-casa-frangipani-2.jpg"
            alt="Luxury developer project — Hestia Smart Interiors"
            fill
            className="object-cover"
            priority
            fetchPriority="high"
            quality={85}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/92 via-charcoal-800/50 to-charcoal-900/25" />
        </div>
        <div className="container-luxury relative z-10">
          <div>
            <div className="max-w-2xl">
              <div className="section-label text-sandstone-400">For Developers</div>
              <h1 className="font-serif text-display-xl text-white mb-6">
                Scale Luxury Execution<br />
                <em className="not-italic text-sandstone-300">Across Your Portfolio.</em>
              </h1>
              <p className="text-warmgray-200 text-lg leading-relaxed mb-8">
                HSI brings consistent interior execution to every unit in your development — from sample villas to multi-villa projects across the Alibag belt — tracked in HSIOS™.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn btn-bronze">Discuss Your Development</Link>
                <Link href="/hsi-os" className="btn btn-outline-white">Explore Our Platform</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PREMIUM BUYERS EXPECT ─────────────────────────── */}
      <section className="py-16 bg-charcoal-800">
        <div className="container-luxury">
          <RevealOnScroll>
            <div className="max-w-2xl mx-auto text-center mb-12">
              <p className="font-serif text-display-sm text-white leading-snug mb-4">
                Premium Buyers Expect More Than Square Feet.
              </p>
              <p className="text-warmgray-300 text-lg leading-relaxed">
                Discerning buyers read execution quality before they read the brochure. HSIOS™ gives you a documented, verified execution record — a material sales differentiator at the point of handover.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
              {['Structured execution','Material responsibility','Milestone verification','Documented accountability','Buyer-visible progress'].map((item, i) => (
                <div key={item} className="p-4 rounded-xl bg-white/8 border border-white/10 text-center">
                  <div className="font-serif text-3xl font-bold text-sandstone-400/30 leading-none mb-2">{String(i+1).padStart(2,'0')}</div>
                  <div className="text-xs font-semibold text-warmgray-200 leading-snug">{item}</div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── DEVELOPER CLIENT ──────────────────────────────── */}
      <section className="section-py bg-white" aria-label="Developer client">
        <div className="container-luxury">
          <ClientFeature context="developers" />
        </div>
      </section>

      {/* ── DEVELOPER BENEFITS ────────────────────────────── */}
      <section className="section-py bg-ivory-100">
        <div className="container-luxury">
          <RevealOnScroll className="max-w-xl mb-10 lg:mb-16">
            <div className="section-label">What HSI Delivers for Developers</div>
            <h2 className="font-serif text-display-lg text-charcoal-800">
              Consistent Quality.<br />
              <span className="text-sandstone-600">At Any Scale.</span>
            </h2>
          </RevealOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {developerBenefits.map(({ Icon, title, desc }, i) => (
              <RevealOnScroll key={title} delay={i * 0.07}>
                <div className="card-warm p-8 h-full">
                  <div className="w-10 h-10 rounded-xl bg-sandstone-100 border border-sandstone-200 flex items-center justify-center text-sandstone-600 mb-5">
                    <Icon size={18} strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-charcoal-800 mb-3">{title}</h3>
                  <p className="text-warmgray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll className="mt-10">
            <p className="text-warmgray-600 leading-relaxed">
              <span className="font-semibold text-charcoal-800">Coming later:</span> hand over every unit
              with its own HSIOS™ Digital Twin — assets, warranties and care instructions already on record
              for the buyer.{' '}
              <Link href="/digital-twin" className="text-sandstone-600 font-semibold hover:text-sandstone-700">
                See the Digital Twin →
              </Link>
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── USE CASES ─────────────────────────────────────── */}
      <section className="section-py bg-ivory-200">
        <div className="container-luxury">
          <RevealOnScroll className="max-w-xl mb-10 lg:mb-16">
            <div className="section-label">Use Cases</div>
            <h2 className="font-serif text-display-lg text-charcoal-800">
              Built for Every Stage of{' '}
              <span className="text-sandstone-600">Development.</span>
            </h2>
          </RevealOnScroll>

          <div className="space-y-8">
            {useCases.map(({ title, desc, image }, i) => (
              <RevealOnScroll key={title} delay={i * 0.08}>
                <div className={`grid lg:grid-cols-2 gap-0 items-center rounded-4xl overflow-hidden bg-white border border-ivory-300 ${i % 2 === 1 ? '' : ''}`}>
                  <div className={`relative aspect-[16/9] lg:aspect-auto lg:min-h-[320px] ${i % 2 === 1 ? 'lg:order-last' : ''}`}>
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-6 lg:p-10">
                    <div className="text-xs font-bold tracking-widest uppercase text-sandstone-600 mb-3">
                      Use Case {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 className="font-serif text-display-sm text-charcoal-800 mb-4">{title}</h3>
                    <p className="text-warmgray-600 leading-relaxed mb-6">{desc}</p>
                    <Link href="/contact" className="btn btn-outline-dark text-sm">
                      Discuss This →
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── HSIOS FOR DEVELOPERS ──────────────────────────── */}
      <section className="section-py bg-charcoal-800 text-white">
        <div className="container-luxury">
          <RevealOnScroll className="max-w-2xl mb-10 lg:mb-16">
            <div className="section-label text-sandstone-400">HSIOS™ for Scale</div>
            <h2 className="font-serif text-display-lg text-white">
              The Platform Behind<br />
              <span className="text-sandstone-300">Portfolio-Level Execution.</span>
            </h2>
          </RevealOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { n: '01', title: 'Unit-level dashboards',      desc: 'Individual progress tracking for every unit in your development.' },
              { n: '02', title: 'Portfolio overview',          desc: 'All units, all phases — one view.' },
              { n: '03', title: 'Cost benchmarking',           desc: 'Compare costs across units, control budget at scale.' },
              { n: '04', title: 'Buyer access portal',         desc: 'Each buyer sees their specific unit\'s live progress.' },
            ].map(({ n, title, desc }) => (
              <RevealOnScroll key={n}>
                <div className="p-7 rounded-2xl border border-white/8 bg-white/5 hover:bg-white/8 hover:border-sandstone-400/30 transition-all duration-300">
                  <div className="font-serif text-4xl font-bold text-sandstone-600/30 mb-3 leading-none">{n}</div>
                  <h3 className="font-sans font-semibold text-white mb-2">{title}</h3>
                  <p className="text-warmgray-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL — renders only when verified (src/content/testimonials.ts) ── */}
      {(() => {
        const t = getVerifiedTestimonial('rajesh-m')
        if (!t) return null
        return (
          <section className="py-20 bg-ivory-100">
            <div className="container-luxury max-w-3xl">
              <RevealOnScroll>
                <div className="card-luxury bg-white p-6 sm:p-10 text-center">
                  <div className="font-serif text-5xl text-sandstone-300 leading-none mb-6">&ldquo;</div>
                  <p className="font-serif text-xl text-charcoal-800 leading-relaxed italic mb-8 max-w-2xl mx-auto">
                    {t.quote}
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-sandstone-100 flex items-center justify-center font-serif font-bold text-sandstone-700 text-sm">{t.initials}</div>
                    <div className="text-left">
                      <div className="font-semibold text-charcoal-800 text-sm">{t.name}</div>
                      <div className="text-xs text-warmgray-500 mt-0.5">{t.location ? `${t.role} · ${t.location}` : t.role}</div>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </section>
        )
      })()}

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="py-24 bg-sandstone-700 text-center">
        <RevealOnScroll>
          <div className="container-luxury max-w-2xl">
            <h2 className="font-serif text-display-md text-white mb-5">
              Let&apos;s Discuss Your Development.
            </h2>
            <p className="text-white/80 leading-relaxed mb-8">
              One sample villa or a 50-unit development — we&apos;ll show you how HSIOS™ works at your scale.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn bg-white text-charcoal-800 hover:bg-ivory-100">
                Schedule a Call
              </Link>
              <a
                href="https://wa.me/918010234802?text=Hi%20HSI%2C%20I%27m%20a%20developer%20interested%20in%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-white"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </>
  )
}
