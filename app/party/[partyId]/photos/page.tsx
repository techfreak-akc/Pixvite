// app/party/[partyId]/photos/page.tsx

import { notFound } from 'next/navigation'
import { createServiceClient } from '@/lib/supabase/server'
import { getTheme } from '@/lib/themeConfig'
import { PhotoUpload } from '@/components/photos/PhotoUpload'
import { PhotoGallery } from '@/components/dashboard/PhotoGallery'
import { appUrl } from '@/lib/utils'

interface Props {
  params: { partyId: string }
}

export const dynamic = 'force-dynamic'

const FEATURES = [
  { icon: '📸', label: 'Guests upload party photos' },
  { icon: '🖼️', label: 'Beautiful shared gallery' },
  { icon: '📦', label: 'Download all photos as ZIP' },
  { icon: '🎞️', label: 'Up to 100 photos stored' },
  { icon: '✉️', label: 'Unlimited RSVPs' },
  { icon: '🎨', label: 'All 24 animated themes' },
]

export default async function PhotosPage({ params }: Props) {
  const supabase = createServiceClient()
  const { data: party, error } = await supabase
    .from('parties')
    .select('*')
    .eq('id', params.partyId)
    .single()

  if (error || !party) notFound()

  const theme = getTheme(party.theme)
  const canUpload = ['party', 'premium'].includes(party.plan)

  const { data: photos } = await supabase
    .from('photos')
    .select('*')
    .eq('party_id', party.id)
    .order('created_at', { ascending: false })

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: theme?.colors.background || '#FAF8F6', fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <div
        className="px-6 py-4 flex items-center gap-3 sticky top-0 z-10"
        style={{ backgroundColor: theme?.colors.primary || '#C85A08' }}
      >
        <span className="text-3xl">{theme?.emoji || '🎉'}</span>
        <div>
          <div className="font-extrabold text-white text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {party.child_name}&apos;s Party Photos
          </div>
          <div className="text-white/80 text-sm">
            {canUpload ? 'Upload your photos from the party!' : 'Memories worth keeping'}
          </div>
        </div>
      </div>

      {canUpload && theme ? (
        <>
          <PhotoUpload partyId={party.id} childName={party.child_name} theme={theme} />
          {photos && photos.length > 0 && (
            <div className="max-w-5xl mx-auto px-4 py-8">
              <h3 className="font-extrabold text-xl mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", color: '#1A1827' }}>
                Party memories
              </h3>
              <PhotoGallery photos={photos} partyId={party.id} childName={party.child_name} planAllowsPhotos={true} />
            </div>
          )}
        </>
      ) : (
        /* Upgrade prompt */
        <div className="flex items-center justify-center min-h-[80vh] px-4 py-16">
          <div style={{ width: '100%', maxWidth: 480 }}>

            {/* Card */}
            <div
              style={{
                background: 'rgba(255,255,255,0.88)',
                backdropFilter: 'blur(32px)',
                WebkitBackdropFilter: 'blur(32px)',
                borderRadius: 24,
                border: '1px solid rgba(255,255,255,0.95)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,1), 0 24px 64px rgba(0,0,0,0.10)',
                overflow: 'hidden',
              }}
            >
              {/* Top band */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #C85A08 0%, #a84706 100%)',
                  padding: '28px 32px 24px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Decorative circles */}
                <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
                <div style={{ position: 'absolute', bottom: -30, right: 40, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'rgba(255,255,255,0.18)',
                    border: '1px solid rgba(255,255,255,0.30)',
                    borderRadius: 100,
                    padding: '4px 12px',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#fff',
                    marginBottom: 12,
                  }}
                >
                  Party Plan — $9.99
                </div>

                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 700,
                    fontSize: '1.6rem',
                    color: '#fff',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2,
                    margin: 0,
                  }}
                >
                  Capture every moment
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.9rem', marginTop: 8, lineHeight: 1.5 }}>
                  Let guests upload their favourite shots and relive the magic together.
                </p>
              </div>

              {/* Features list */}
              <div style={{ padding: '24px 32px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 16px', marginBottom: 24 }}>
                  {FEATURES.map((f) => (
                    <div key={f.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C85A08" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span style={{ fontSize: '0.82rem', color: 'rgba(42,37,48,0.75)', fontWeight: 500 }}>{f.label}</span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(42,37,48,0.45)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      One-time payment
                    </div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: '2rem', color: '#1A1827', lineHeight: 1 }}>
                      $9.99
                    </div>
                  </div>
                </div>

                <a
                  href={`${appUrl()}/dashboard/${party.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    width: '100%',
                    padding: '15px 24px',
                    borderRadius: 9999,
                    background: 'linear-gradient(135deg, #C85A08, #a84706)',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    textDecoration: 'none',
                    boxShadow: '0 4px 20px rgba(200,90,8,0.35), inset 0 1px 0 rgba(255,255,255,0.15)',
                    transition: 'transform 150ms, box-shadow 150ms',
                    letterSpacing: '-0.01em',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  Upgrade to Party — $9.99
                </a>

                <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'rgba(42,37,48,0.40)', marginTop: 12 }}>
                  One-time payment · No subscription · Instant access
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
