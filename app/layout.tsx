// app/layout.tsx
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { CelebrationBackground } from '@/components/landing/CelebrationBackground'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  ),
  title: {
    default: 'Pixvite — Beautiful birthday invites in 60 seconds',
    template: '%s · Pixvite',
  },
  description:
    'Create animated, themed birthday invites, share via WhatsApp, collect RSVPs, and share photos live at the party.',
  openGraph: {
    type: 'website',
    title: 'Pixvite — Beautiful birthday invites in 60 seconds',
    description:
      'Animated invites, RSVP collection, and a live photo wall for any party.',
    url: '/',
    siteName: 'Pixvite',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pixvite — Beautiful birthday invites in 60 seconds',
  },
}

export const viewport: Viewport = {
  themeColor: '#F4547A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:wght@300;400;500;600;700&family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <div aria-hidden style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
          <CelebrationBackground />
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
      </body>
    </html>
  )
}
