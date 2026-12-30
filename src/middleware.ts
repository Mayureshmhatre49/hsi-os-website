import { NextRequest, NextResponse } from 'next/server'

const GOOGLE_ADS = 'https://www.google.com https://www.google.co.in https://googleads.g.doubleclick.net https://www.googleadservices.com'

const VILLA_CSP = [
  "default-src 'self'",
  `script-src 'self' https://www.googletagmanager.com https://connect.facebook.net ${GOOGLE_ADS}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  `img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com https://www.facebook.com ${GOOGLE_ADS}`,
  // script.google.com: the lead sheet. The last two are the Meta CAPI Gateway.
  `connect-src 'self' https://script.google.com https://script.googleusercontent.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.facebook.com https://connect.facebook.net https://c0-6fa785b9720f4f63a070b585fe6b7723.ecs.us-east-2.on.aws https://vwdb33u4tj1q.cloud.run ${GOOGLE_ADS}`,
  'frame-src https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com',
  "frame-ancestors 'none'",
  "form-action 'self' https://www.facebook.com",
  "base-uri 'self'",
  "object-src 'none'",
].join('; ')

export function middleware(request: NextRequest) {
  const isProd = process.env.NODE_ENV === 'production'
  const host = request.headers.get('host') ?? ''

  // Apex host redirect to www.hsios.in (Task 1)
  if (host === 'hsios.in') {
    const url = request.nextUrl.clone()
    url.protocol = 'https:'
    url.host = 'www.hsios.in'
    return NextResponse.redirect(url, { status: 301 })
  }

  // Subdomain protection: prevent indexing if os.hsios.in reaches this app (Task 3)
  if (host.startsWith('os.')) {
    const response = NextResponse.next()
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  // HTTPS enforcement — Nginx sets x-forwarded-proto
  if (isProd && request.headers.get('x-forwarded-proto') === 'http') {
    const url = request.nextUrl.clone()
    url.protocol = 'https:'
    return NextResponse.redirect(url, { status: 301 })
  }

  const isHtmlRoute = !request.nextUrl.pathname.startsWith('/api/')

  if (!isHtmlRoute) {
    return NextResponse.next()
  }

  // The ads landing page is static HTML in public/villa, so its scripts carry no
  // nonce. It gets its own CSP: same-origin scripts plus the Google/Meta tags.
  const { pathname } = request.nextUrl
  if (pathname === '/villa' || pathname.startsWith('/villa/')) {
    const response = NextResponse.next()
    response.headers.set('Content-Security-Policy', VILLA_CSP)
    return response
  }

  // Per-request nonce for CSP — Web Crypto API works in Edge Runtime
  const nonce = btoa(crypto.randomUUID())

  /*
   * In production: 'strict-dynamic' is the source of truth — only nonced scripts
   * (and scripts they load transitively) execute. The host allowlist is a fallback
   * for browsers without CSP3 support; CSP3-aware browsers ignore it entirely.
   */
  const scriptSrc = isProd
    ? `'nonce-${nonce}' 'strict-dynamic' https://www.googletagmanager.com https://*.google-analytics.com https://connect.facebook.net ${GOOGLE_ADS}`
    : `'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://*.google-analytics.com https://connect.facebook.net ${GOOGLE_ADS}`

  const csp = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self' data:",
    `img-src 'self' data: blob: https://hestiavillas.in https://www.hsios.in https://www.facebook.com https://i.ytimg.com https://img.youtube.com ${GOOGLE_ADS}`,
    // Meta Conversions API Gateway endpoints configured for the pixel in Events Manager.
    `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.facebook.com https://connect.facebook.net https://c0-6fa785b9720f4f63a070b585fe6b7723.ecs.us-east-2.on.aws https://vwdb33u4tj1q.cloud.run ${GOOGLE_ADS}`,
    "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://td.doubleclick.net",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    ...(isProd ? ["upgrade-insecure-requests"] : []),
  ].join('; ')

  // Forward nonce + pathname to server components via request header
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set('x-pathname', request.nextUrl.pathname)

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  })

  // CSP is set here — overrides the static one in next.config.ts for HTML routes
  response.headers.set('Content-Security-Policy', csp)
  return response
}

export const config = {
  matcher: [
    /*
     * Run on all routes except Next.js internals and static assets.
     * API routes are excluded from nonce logic but still get HTTPS enforcement.
     */
    '/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:jpg|jpeg|png|svg|gif|webp|avif|ico|woff|woff2)).*)',
  ],
}
