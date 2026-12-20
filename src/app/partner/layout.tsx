import type { Metadata } from 'next'
import { socialMeta } from '@/lib/seo'

export const metadata: Metadata = {
  // Absolute so the root '%s | HSI' template doesn't double the suffix.
  title: { absolute: 'Partner Portal | HSI' },
  robots: { index: false, follow: false },
  ...socialMeta('/partner/login', 'HSI Partner Portal', 'Sign in to the Hestia Smart Interiors partner portal.'),
}

export default function PartnerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
