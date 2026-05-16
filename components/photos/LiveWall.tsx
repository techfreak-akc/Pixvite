'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Party, Photo, ThemeConfig } from '@/types'
import { getTheme } from '@/lib/themeConfig'
import QRCode from 'react-qr-code'
import { inviteUrl } from '@/lib/utils'
import { ConfettiBurst } from '@/components/themes/ThemeScene'

interface LiveWallProps {
  party: Party
  initialPhotos: Photo[]
  appUrl: string
}

export function LiveWall({ party, initialPhotos, appUrl }: LiveWallProps) {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos)
  const [newPhotoIds, setNewPhotoIds] = useState<Set<string>>(new Set())
  const [showConfetti, setShowConfetti] = useState(false)
  const theme: ThemeConfig = getTheme(party.theme) || FALLBACK_THEME

  const triggerConfetti = useCallback(() => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3500)
  }, [])

  useEffect(() => {
    const supabase = createClient()
    const channel = supabase
      .channel(`wall-${party.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'photos',
          filter: `party_id=eq.${party.id}`,
        },
        (payload) => {
          const photo = payload.new as Photo
          setPhotos((prev) => [photo, ...prev])
          setNewPhotoIds((prev) => new Set([...prev, photo.id]))
          triggerConfetti()
          // Remove "new" highlight after 4 s
          setTimeout(() => {
            setNewPhotoIds((prev) => {
              const next = new Set(prev)
              next.delete(photo.id)
              return next
            })
          }, 4000)
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [party.id, triggerConfetti])

  const shareUrl = `${appUrl}/party/${party.id}`

  return (
    <div
      className="w-screen h-screen overflow-hidden relative select-none"
      style={{ backgroundColor: theme.colors.background }}
    >
      {showConfetti && <ConfettiBurst colors={theme.scene.confettiColors} count={120} />}

      {/* Floating theme emojis background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        {theme.scene.floatingEmojis.map((emoji, i) => (
          <span
            key={i}
            className="absolute text-5xl animate-float opacity-20"
            style={{
              left: `${(i * 23 + 5) % 90}%`,
              top: `${(i * 37 + 5) % 80}%`,
              animationDelay: `${i * 0.9}s`,
              animationDuration: `${7 + i * 0.6}s`,
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      {/* Main photo grid */}
      <div className="absolute inset-0 p-4 pb-24">
        {photos.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-8xl mb-4 animate-wiggle">{theme.emoji}</div>
            <h2
              className="font-display font-extrabold text-4xl mb-3"
              style={{ color: theme.colors.primary }}
            >
              Photos will appear here!
            </h2>
            <p className="text-white text-xl opacity-80">
              Guests scan the QR code to upload their photos 📸
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 h-full overflow-hidden content-start">
            {photos.slice(0, 30).map((photo) => (
              <div
                key={photo.id}
                className={`relative rounded-2xl overflow-hidden aspect-square transition-all duration-500 ${
                  newPhotoIds.has(photo.id)
                    ? 'scale-110 ring-4 ring-yellow-400 ring-offset-2 z-10'
                    : ''
                }`}
              >
                <img
                  src={photo.public_url}
                  alt={`${photo.uploader_name}'s photo`}
                  className="w-full h-full object-cover"
                />
                {newPhotoIds.has(photo.id) && (
                  <div className="absolute bottom-0 inset-x-0 bg-black/50 text-white text-xs font-bold text-center py-1">
                    Just added! ✨
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 flex items-center justify-between px-8"
        style={{ backgroundColor: theme.colors.primary }}
      >
        {/* Party info */}
        <div className="flex items-center gap-4">
          <span className="text-4xl">{theme.emoji}</span>
          <div>
            <div className="font-display font-extrabold text-white text-xl leading-none">
              {party.child_name}'s {party.theme.replace(/-/g, ' ')} Party
            </div>
            <div className="text-white opacity-80 text-sm">
              {photos.length} photo{photos.length === 1 ? '' : 's'} shared · Add yours!
            </div>
          </div>
        </div>

        {/* QR code */}
        <div className="flex items-center gap-4">
          <div className="text-white text-right text-sm">
            <div className="font-bold">Scan to add photos</div>
            <div className="opacity-70">{shareUrl}</div>
          </div>
          <div className="bg-white p-3 rounded-2xl">
            <QRCode
              value={shareUrl}
              size={80}
              style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

// Minimal fallback if theme is not found
const FALLBACK_THEME: ThemeConfig = {
  id: 'fallback',
  name: 'Birthday',
  emoji: '🎉',
  category: 'classic',
  targetAge: 'all',
  gender: 'all',
  popular: false,
  colors: {
    primary: '#ec4899',
    secondary: '#8b5cf6',
    accent: '#fbbf24',
    background: '#1e1b4b',
    text: '#1a1a2e',
    cardBg: '#fff',
  },
  fonts: { heading: 'Baloo 2', body: 'Poppins' },
  copy: {
    tagline: '🎉 Party Time!',
    yesButton: '🎉 YES!',
    noButton: "Can't make it",
    successTitle: 'See you there!',
    successMessage: "Can't wait to see {guestName}!",
    rsvpTitle: 'Will you come?',
    chatGreeting: 'Hi! Welcome to the party!',
    chatQuestion: 'Will you come to {childName}\'s party?',
  },
  scene: {
    floatingEmojis: ['🎉', '🎈', '⭐', '🎂', '✨'],
    confettiColors: ['#ec4899', '#8b5cf6', '#fbbf24', '#34d399'],
    backgroundElements: [],
  },
}
