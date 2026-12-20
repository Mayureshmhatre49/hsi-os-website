import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import RevealOnScroll from '@/components/ui/RevealOnScroll'
import { getAlternates, breadcrumb, serviceSchema, socialMeta } from '@/lib/seo'
import { JsonLd } from '@/lib/JsonLd'
import { getVerifiedTestimonial } from '@/content/testimonials'

export const metadata: Metadata = {
  title: 'For Homeowners — Interior Execution, Full Visibility',
  description:
    'Build your Alibag villa with cost clarity, live progress tracking and daily photo proof — even from Mumbai or abroad. Turnkey interior execution by HSI.',
  alternates: getAlternates('/for-homeowners'),
  ...socialMeta('/for-homeowners', 'For Homeowners — Interior Execution, Full Visibility', 'Build your Alibag villa with cost clarity, live progress tracking and daily photo proof — even from Mumbai or abroad. Turnkey interior execution by HSI.'),
}

const serviceData = serviceSchema({
  name: 'Luxury Home Interior Execution for Homeowners',
  description:
    'Complete interior execution for luxury villas and premium residences — full cost clarity, real-time progress tracking, and zero execution surprises powered by HSIOS™.',
  url: 'https://www.hsios.in/for-homeowners',
  areaServed: ['India'],
})

const breadcrumbSchema = breadcrumb([
  { name: 'Home', url: 'https://www.hsios.in' },
  { name: 'For Homeowners', url: 'https://www.hsios.in/for-homeowners' },
])

const painPoints = [
  { title: 'Budget overrun discovered at handover',       solution: 'Live tracking — every rupee visible, every day.' },
  { title: 'No idea what stage the project is at',        solution: 'Real-time dashboard — done, active, and pending.' },
  { title: 'Vendor delays with no warning',               solution: 'HSIOS™ flags delays before they impact your timeline.' },
  { title: 'Managing from another city or abroad',        solution: 'Full control from any device, zero site visits required.' },
]

const benefits = [
  { code: 'PV', title: 'Complete Project Visibility',   desc: 'Phase-by-phase dashboards accessible from any device, anywhere in the world.' },
  { code: 'CC', title: 'Cost Clarity at Every Stage',   desc: 'Real-time budget tracking across every room, trade, and vendor. Approved spend and projected cost — always visible.' },
  { code: 'DD', title: 'Every Decision Documented',     desc: 'No verbal agreements. Every change, approval, and instruction is logged in HSIOS™ — permanently.' },
  { code: 'QV', title: 'Quality You Can Verify',        desc: 'Photo-documented milestone inspections. Work only proceeds after your sign-off.' },
  { code: 'OT', title: 'One Accountable Team',          desc: 'No blame-shifting between vendors. One team owns the outcome from brief to handover.' },
  { code: 'NR', title: 'NRI-Ready Remote Management',   desc: 'Same visibility and control whether you are in Mumbai, London, or Melbourne.' },
]

export default async function ForHomeownersPage() {
  return (
    <>
      <JsonLd data={[serviceData, breadcrumbSchema]} />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative min-h-[100svh] flex items-end pb-24 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/hestia-villa-bellissimo.jpg"
            alt="Luxury villa interior — Hestia Smart Interiors, for homeowners"
            fill
            className="object-cover"
            priority
            fetchPriority="high"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-800/40 to-charcoal-900/20" />
        </div>
        <div className="container-luxury relative z-10">
          <div>
            <div className="max-w-2xl">
              <div className="section-label text-sandstone-400">For Homeowners</div>
              <h1 className="font-serif text-display-xl text-white mb-6">
                Your Home. Your Vision.<br />
                <em className="not-italic text-sandstone-300">Your Control.</em>
              </h1>
              <p className="text-warmgray-200 text-lg leading-relaxed mb-8">
                Complete project visibility, cost clarity, and peace of mind — whether you&apos;re on-site or overseas.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn btn-bronze">Book Private Consultation</Link>
                <Link href="/how-it-works" className="btn btn-outline-white">See Our Process</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── POSITIONING STATEMENT ─────────────────────────── */}
      <section className="section-py bg-charcoal-800">
        <div className="container-luxury max-w-3xl text-center">
          <RevealOnScroll>
            <p className="font-serif text-display-sm text-white leading-snug mb-4">
              You have invested in a vision. We make certain it is the home you receive.
            </p>
            <p className="text-warmgray-300 text-lg leading-relaxed">
              HSIOS™ closes the gaps behind rework, budget drift and lost accountability — the problems that define most premium projects. Clarity at every stage, from brief to handover.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── PAIN POINTS ───────────────────────────────────── */}
      <section className="section-py bg-ivory-100">
        <div className="container-luxury">
          <RevealOnScroll className="max-w-xl mb-10 lg:mb-16">
            <div className="section-label">The Problems We Eliminate</div>
            <h2 className="font-serif text-display-lg text-charcoal-800">
              Every Problem Has a<br />
              <span className="text-sandstone-600">Documented Answer in HSIOS™.</span>
            </h2>
          </RevealOnScroll>

          <div className="space-y-4 max-w-3xl">
            {painPoints.map(({ title, solution }, i) => (
              <RevealOnScroll key={title} delay={i * 0.07}>
                <div className="grid sm:grid-cols-2 gap-6 p-7 rounded-2xl bg-white border border-ivory-300 hover:border-sandstone-300 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2 block" />
                    <p className="text-warmgray-700 font-medium leading-snug">{title}</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-sandstone-500 flex-shrink-0 mt-2 block" />
                    <p className="text-warmgray-600 text-sm leading-relaxed">{solution}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ──────────────────────────────────────── */}
      <section className="section-py bg-ivory-200">
        <div className="container-luxury">
          <RevealOnScroll className="max-w-xl mb-10 lg:mb-16">
            <div className="section-label">What Every HSI Project Delivers</div>
            <h2 className="font-serif text-display-lg text-charcoal-800">
              Six Commitments.<br />
              <span className="text-sandstone-600">All of Them Documented.</span>
            </h2>
          </RevealOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map(({ code, title, desc }, i) => (
              <RevealOnScroll key={title} delay={i * 0.07}>
                <div className="card-warm p-8 h-full">
                  <div className="w-10 h-10 rounded-lg bg-sandstone-100 border border-sandstone-200 flex items-center justify-center mb-5">
                    <span className="font-bold text-[11px] tracking-widest text-sandstone-600">{code}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-charcoal-800 mb-3">{title}</h3>
                  <p className="text-warmgray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── NRI CALLOUT ───────────────────────────────────── */}
      <section className="section-py bg-charcoal-800 text-white">
        <div className="container-luxury grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <RevealOnScroll>
            <div className="section-label text-sandstone-400">NRI Homeowners</div>
            <h2 className="font-serif text-display-md text-white mb-6">
              Your India Villa.<br />
              <span className="text-sandstone-300">Managed From Anywhere.</span>
            </h2>
            <p className="text-warmgray-300 leading-relaxed mb-6">
              HSIOS™ was built with NRI homeowners in mind. Distance is just a timezone difference — your dashboard never leaves you.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Live project dashboard — accessible 24/7 from any device',
                'Daily progress updates with photos and notes',
                'Real-time cost tracking — no financial surprises',
                'Video calls at key milestones — we come to you',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-warmgray-300">
                  <span className="w-5 h-5 rounded-full bg-sandstone-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="8" height="7" viewBox="0 0 8 7" fill="none">
                      <path d="M1 3.5l2 2 4-4" stroke="#C4A882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/nri-home-interior-management" className="btn btn-bronze">
              NRI Management Details →
            </Link>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <div className="relative rounded-4xl overflow-hidden aspect-square">
              <Image
                src="/projects-casa-frangipani-3.jpg"
                alt="NRI villa management — Hestia Smart Interiors"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── FEATURED PROJECT ─────────────────────────────────────── */}
      <section className="section-py bg-white">
        <div className="container-luxury">
          <RevealOnScroll>
            <Link href="/projects/casa-frangipani" className="group grid lg:grid-cols-5 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-3 relative rounded-3xl overflow-hidden aspect-[16/9]">
                <Image
                  src="/projects-casa-frangipani-1.jpg"
                  alt="Casa Frangipani living room, Alibag — Hestia Smart Interiors"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
              <div className="lg:col-span-2">
                <div className="section-label">Featured Project</div>
                <h2 className="font-serif text-display-sm text-charcoal-800 mb-4 group-hover:text-sandstone-700 transition-colors">
                  Casa Frangipani, Alibag
                </h2>
                <p className="text-warmgray-600 leading-relaxed mb-6">
                  A 6-bedroom villa executed as a complete end-to-end interior — every decision, rupee
                  and site day tracked in HSIOS™ so the owners stayed in control throughout.
                </p>
                <span className="inline-flex items-center gap-2 font-semibold text-sandstone-700 group-hover:gap-3 transition-all">
                  View full project →
                </span>
              </div>
            </Link>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── TESTIMONIAL — renders only when verified (src/content/testimonials.ts) ── */}
      {(() => {
        const t = getVerifiedTestimonial('nandita-s')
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
      <section className="section-py bg-sandstone-700 text-center">
        <RevealOnScroll>
          <div className="container-luxury max-w-2xl">
            <h2 className="font-serif text-display-md text-white mb-5">
              Start the Conversation.
            </h2>
            <p className="text-white/80 leading-relaxed mb-8">
              Tell us about your project. We will show you exactly how HSIOS™ applies to your scope, timeline, and investment — before you commit to anything.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn bg-white text-charcoal-800 hover:bg-ivory-100">
                Book a Consultation
              </Link>
              <a
                href="https://wa.me/918010234802?text=Hi%20HSI%2C%20I%27m%20a%20homeowner%20interested%20in%20your%20services"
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
