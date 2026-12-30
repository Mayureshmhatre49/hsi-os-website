'use client'

import { useEffect } from 'react'

/**
 * Sends GA4 `generate_lead` when a visitor taps WhatsApp, phone or email, or
 * sends a first chat message. Only the bare link is sent, never the prefilled
 * WhatsApp text. The Google tag itself is loaded in layout.tsx (nonce needed).
 *
 * Google Ads conversions start once NEXT_PUBLIC_GOOGLE_ADS_ID and a label are set.
 */
type Kind = 'whatsapp' | 'call' | 'email' | 'chat'

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
const LABELS: Record<Kind, string | undefined> = {
  whatsapp: process.env.NEXT_PUBLIC_ADS_LABEL_WHATSAPP,
  call: process.env.NEXT_PUBLIC_ADS_LABEL_CALL,
  email: process.env.NEXT_PUBLIC_ADS_LABEL_EMAIL,
  chat: process.env.NEXT_PUBLIC_ADS_LABEL_CHAT,
}

function send(kind: Kind, link: string) {
  if (typeof window.gtag !== 'function') return
  window.gtag('event', 'generate_lead', { method: kind, link_url: link, transport_type: 'beacon' })
  if (ADS_ID && LABELS[kind]) {
    window.gtag('event', 'conversion', { send_to: `${ADS_ID}/${LABELS[kind]}`, transport_type: 'beacon' })
  }
}

function kindOf(href: string): Kind | null {
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) return 'whatsapp'
  if (/^tel:/i.test(href)) return 'call'
  if (/^mailto:/i.test(href)) return 'email'
  return null
}

export default function LeadTracking() {
  useEffect(() => {
    if (ADS_ID) window.gtag?.('config', ADS_ID)

    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.('a[href]')?.getAttribute('href') ?? ''
      const kind = kindOf(href)
      if (kind) send(kind, href.split('?')[0])
    }
    // The chat widget: count the first message per page load.
    let chatSent = false
    const onSubmit = (e: SubmitEvent) => {
      if (chatSent || !(e.target as Element | null)?.querySelector?.('button[aria-label="Send message"]')) return
      chatSent = true
      send('chat', 'chat-widget')
    }
    document.addEventListener('click', onClick, true)
    document.addEventListener('submit', onSubmit, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('submit', onSubmit, true)
    }
  }, [])
  return null
}
