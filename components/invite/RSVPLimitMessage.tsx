import type { ThemeConfig } from '@/types'

interface Props {
  childName: string
  theme: ThemeConfig | undefined
}

export function RSVPLimitMessage({ childName, theme }: Props) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: theme?.colors.background || '#fdf2f8' }}
    >
      <div className="text-7xl mb-4">{theme?.emoji || '🎉'}</div>
      <h1
        className="font-display font-extrabold text-3xl mb-3"
        style={{ color: theme?.colors.primary || '#ec4899' }}
      >
        This party's RSVP list is full 🎉
      </h1>
      <p className="text-lg max-w-sm" style={{ color: theme?.colors.text || '#1a1a2e' }}>
        {childName}'s party is very popular! Contact the host directly to let them know you're coming.
      </p>
    </div>
  )
}
