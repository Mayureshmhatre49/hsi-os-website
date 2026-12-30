import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { headers } from 'next/headers'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import StickyMobileCTA from '@/components/ui/StickyMobileCTA'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import ChatBot from '@/components/ui/ChatBot'
import SkipToContent from '@/components/ui/SkipToContent'
import WebVitals from '@/components/WebVitals'
import LeadTracking from '@/components/LeadTracking'
import { getAlternates } from '@/lib/seo'
import { META_EVENT_TRACKING_JS } from '@/lib/metaEventTracking'
import { ALIBAG, MUMBAI, placeSchema } from '@/content/locations'

/* ── Self-hosted fonts via next/font/google ────────────────
   Fonts are downloaded at build time, self-hosted, and served
   with optimal caching — no Google Fonts request at runtime.
   ─────────────────────────────────────────────────────────── */
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

/* ── Site-wide Metadata ────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL('https://www.hsios.in'),

  title: {
    default: 'Luxury Villa Interior Execution — HSIOS™ | Hestia Smart Interiors',
    template: '%s | HSI',
  },
  description:
    'Precision interior execution for luxury villas, premium homes & holiday properties in Alibag, Mumbai and beyond — powered by HSIOS™, India\'s interior execution operating system.',

  authors: [{ name: 'Hestia Smart Interiors', url: 'https://www.hsios.in' }],
  creator: 'Hestia Smart Interiors',
  publisher: 'Hestia Smart Interiors',

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.hsios.in',
    siteName: 'Hestia Smart Interiors',
    title: 'Hestia Smart Interiors — Luxury Villa Interiors, Responsibly Delivered',
    description:
      'Precision interior execution for luxury villas and premium residences — powered by HSIOS™. What is designed, gets built.',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Hestia Smart Interiors — Luxury Villa Interiors',
    description: 'Precision interior execution powered by HSIOS™ — every rupee tracked, every trade accountable, every project delivered as designed.',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large' },
  },

  alternates: getAlternates('/'),

  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  // Search Console / Bing Webmaster ownership tokens, set per environment.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION && { other: { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }),
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAF7F2',
  viewportFit: 'cover',
}

/* ── JSON-LD Schemas ───────────────────────────────────────── */
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['InteriorDesigner', 'HomeAndConstructionBusiness'],
  '@id': 'https://www.hsios.in/#business',
  name: 'Hestia Smart Interiors',
  alternateName: ['HSI', 'HSIOS', 'Hestia Smart Interiors'],
  url: 'https://www.hsios.in',
  logo: {
    '@type': 'ImageObject',
    url: 'https://www.hsios.in/logo.png',
    width: 600,
    height: 421,
  },
  image: [
    'https://www.hsios.in/projects-casa-frangipani-1.jpg',
    'https://www.hsios.in/hestia-villa-bellissimo.jpg',
    'https://www.hsios.in/hestia-villa-blue-haven.jpg',
    'https://www.hsios.in/hestia-serenity-villa.jpg',
  ],
  description:
    'Precision interior execution for luxury villas, premium residences and holiday homes in Alibag (Alibaug), Mumbai and across the Konkan coast — powered by HSIOS™.',
  telephone: '+91-8010234802',
  email: 'hello@hsios.in',
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-8010234802',
      contactType: 'customer service',
      email: 'hello@hsios.in',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    {
      '@type': 'ContactPoint',
      telephone: '+91-9766645771',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Mhatre Road, Dhokawade',
    addressLocality: 'Alibag',
    addressRegion: 'Maharashtra',
    postalCode: '402201',
    addressCountry: 'IN',
  },
  // Second HSI office. International offices on /contact are partner companies,
  // so they are deliberately not listed as HSI locations here.
  department: [
    {
      '@type': 'HomeAndConstructionBusiness',
      '@id': 'https://www.hsios.in/#pune-office',
      name: 'Hestia Smart Interiors — Pune Office',
      telephone: '+91-9766645771',
      email: 'hello@hsios.in',
      url: 'https://www.hsios.in/contact',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'B 706, Teerth Technospace, Behind Mercedes Benz Showroom, Baner',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411045',
        addressCountry: 'IN',
      },
    },
  ],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 18.6408,
    longitude: 72.8731,
  },
  /*
   * aggregateRating intentionally omitted — Google's structured-data policy
   * requires the rated reviews to be visibly rendered on the same page, with
   * Person + datePublished + reviewBody. Add back when a /reviews page or
   * homepage testimonials block exposes the underlying reviews.
   */
  priceRange: '₹₹₹₹',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '10:00',
      closes: '15:00',
    },
  ],
  currenciesAccepted: 'INR',
  paymentAccepted: 'Bank Transfer, NEFT, RTGS',
  foundingDate: '2021',
  founder: [
    {
      '@type': 'Person',
      '@id': 'https://www.hsios.in/about#nishant-mhatre',
      name: 'Nishant Mhatre',
      jobTitle: 'Founder & CEO',
      url: 'https://www.hsios.in/about#nishant-mhatre',
      sameAs: 'https://www.linkedin.com/in/nishantmhatre',
    },
    {
      '@type': 'Person',
      '@id': 'https://www.hsios.in/about#sanjay-joshi',
      name: 'Sanjay Joshi',
      jobTitle: 'Co-founder & CTO',
      url: 'https://www.hsios.in/about#sanjay-joshi',
    },
  ],
  // Primary markets first, fully disambiguated (see src/content/locations.ts).
  areaServed: [
    placeSchema(ALIBAG),
    placeSchema(MUMBAI),
    { '@type': 'AdministrativeArea', name: 'Raigad district', sameAs: 'https://en.wikipedia.org/wiki/Raigad_district' },
    { '@type': 'Place', name: 'Konkan coast', sameAs: 'https://en.wikipedia.org/wiki/Konkan' },
    { '@type': 'City', name: 'Karjat' },
    { '@type': 'City', name: 'Lonavala' },
    { '@type': 'City', name: 'Pune' },
    { '@type': 'State', name: 'Goa' },
    { '@type': 'City', name: 'Nashik' },
    { '@type': 'City', name: 'Bangalore' },
    { '@type': 'Country', name: 'India' },
  ],
  knowsAbout: [
    'Luxury Interior Design',
    'Villa Interior Execution',
    'Premium Home Construction',
    'Interior Project Management',
    'Sustainable Interior Design',
    'NRI Property Management',
    'Holiday Home Interiors',
    'Boutique Hospitality Interiors',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Interior Design Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Villa Interior Execution' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Premium Apartment Interiors' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Holiday Home Interiors' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Luxury Renovation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Interior Execution' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'NRI Remote Interior Management' } },
    ],
  },
  sameAs: [
    'https://hestiavillas.in',
    'https://www.youtube.com/@hestiavillas',
    'https://www.instagram.com/hestiavillas',
    'https://www.linkedin.com/company/hestiasmartinteriors',
    // TODO(owner): Add Google Business Profile URL once verified
    // TODO(owner): Add Houzz India profile URL once created
    // TODO(owner): Add Justdial listing URL once created
  ],
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://www.hsios.in/#organization',
  name: 'Hestia Smart Interiors',
  url: 'https://www.hsios.in',
  logo: 'https://www.hsios.in/logo.png',
  founder: [
    {
      '@type': 'Person',
      '@id': 'https://www.hsios.in/about#nishant-mhatre',
      name: 'Nishant Mhatre',
      jobTitle: 'Founder & CEO',
      url: 'https://www.hsios.in/about#nishant-mhatre',
      sameAs: 'https://www.linkedin.com/in/nishantmhatre',
    },
    {
      '@type': 'Person',
      '@id': 'https://www.hsios.in/about#sanjay-joshi',
      name: 'Sanjay Joshi',
      jobTitle: 'Co-founder & CTO',
      url: 'https://www.hsios.in/about#sanjay-joshi',
    },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-8010234802',
      contactType: 'customer service',
      email: 'hello@hsios.in',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    {
      '@type': 'ContactPoint',
      telephone: '+91-9766645771',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  ],
  parentOrganization: {
    '@type': 'Organization',
    name: 'Hestia Villas',
    url: 'https://hestiavillas.in',
  },
  sameAs: [
    'https://hestiavillas.in',
    'https://www.youtube.com/@hestiavillas',
    'https://www.instagram.com/hestiavillas',
    'https://www.linkedin.com/company/hestiasmartinteriors',
    // TODO(owner): Add Google Business Profile URL once verified
    // TODO(owner): Add Houzz India profile URL once created
    // TODO(owner): Add Justdial listing URL once created
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.hsios.in/#website',
  url: 'https://www.hsios.in',
  name: 'Hestia Smart Interiors',
  description:
    'Precision interior execution for luxury villas, premium residences and holiday homes in India — powered by HSIOS™.',
  publisher: { '@id': 'https://www.hsios.in/#business' },
  inLanguage: ['en', 'en-IN'],
}

/* JSON.stringify with '<' escaped so a future stray '</script>' can't break out of the tag. */
const ldJson = (obj: unknown) => JSON.stringify(obj).replace(/</g, '\\u003c')

const META_PIXEL_ID = '3369912693196561'
// Public measurement ID of the "HSIOS - hsios.in" GA4 property; also in public/villa/config.js.
const GA4_ID = 'G-243ZNN10C2'

// Routes that suppress the site Navbar, Footer, and StickyMobileCTA
const SHELL_EXEMPT_EXACT    = ['/alibaug-villa', '/enquiry']
const SHELL_EXEMPT_PREFIXES = ['/admin', '/partner']

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const hdrs = await headers()
  const nonce = hdrs.get('x-nonce') ?? ''
  const pathname = hdrs.get('x-pathname') ?? ''
  const isLanding =
    SHELL_EXEMPT_EXACT.some(r => pathname === r) ||
    SHELL_EXEMPT_PREFIXES.some(p => pathname.startsWith(p))
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID || GA4_ID

  return (
    <html lang="en-IN" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        {/* Geo targeting */}
        <meta name="geo.region" content="IN-MH" />
        <meta name="geo.placename" content="Alibag, Maharashtra, India" />
        <meta name="geo.position" content="18.6408;72.8731" />
        <meta name="ICBM" content="18.6408, 72.8731" />

        {/* Performance: pre-connect to analytics origins */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://connect.facebook.net" />
        <link rel="dns-prefetch" href="https://wa.me" />

        {/* JSON-LD Schemas — nonce required for nonce-based CSP in production.
            suppressHydrationWarning: React 19 strips `nonce` from the client DOM,
            so SSR (has nonce) and client (no nonce) diverge — accepted pattern. */}
        <script
          nonce={nonce}
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: ldJson(localBusinessSchema) }}
        />
        <script
          nonce={nonce}
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: ldJson(organizationSchema) }}
        />
        <script
          nonce={nonce}
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: ldJson(websiteSchema) }}
        />

        {/* GA4 */}
        {ga4Id && (
          <>
            <script
              nonce={nonce}
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
              suppressHydrationWarning
            />
            <script
              nonce={nonce}
              suppressHydrationWarning
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga4Id}',{page_path:window.location.pathname,send_page_view:true});`,
              }}
            />
          </>
        )}

        {/* Meta Pixel — fbevents.js also fires PageView on client-side
            (pushState) navigations, so no route-change hook is needed. */}
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`,
          }}
        />

        {/* Meta Pixel — Lead Generation Event Tracking.
            Fires Lead/Contact/Schedule/ViewContent + custom events from CTA
            clicks and page context. Must stay after the Meta Pixel init
            script above (relies on `fbq` being defined). See
            src/lib/metaEventTracking.ts for the source. */}
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: META_EVENT_TRACKING_JS }}
        />
      </head>
      <body className="bg-ivory-100 text-charcoal-800 font-sans antialiased" suppressHydrationWarning>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element -- 1×1 tracking beacon, not content */}
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {!isLanding && <SkipToContent />}
        {!isLanding && <Navbar />}
        <main id="main-content">{children}</main>
        {!isLanding && <Footer />}
        {!isLanding && <StickyMobileCTA />}
        {!isLanding && <WhatsAppFloat />}
        {!isLanding && <ChatBot />}
        <WebVitals />
        <LeadTracking />
      </body>
    </html>
  )
}
