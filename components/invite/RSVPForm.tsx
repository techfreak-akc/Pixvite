'use client'

import { useState } from 'react'
import type { ThemeConfig } from '@/types'
import { cn } from '@/lib/utils'

interface RSVPFormProps {
  theme: ThemeConfig
  partyId: string
  childName: string
  onSuccess: (guestName: string, attending: boolean) => void
}

export function RSVPForm({ theme, partyId, childName, onSuccess }: RSVPFormProps) {
  const [guestName, setGuestName] = useState('')
  const [attending, setAttending] = useState<boolean | null>(null)
  const [guestCount, setGuestCount] = useState(1)
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function submit() {
    if (!guestName.trim()) {
      setError('Please enter your name')
      return
    }
    if (attending === null) {
      setError('Please select YES or NO')
      return
    }
    setError('')
    setSubmitting(true)

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ partyId, guestName: guestName.trim(), attending, guestCount, message }),
      })
      if (!res.ok) {
        const body = await res.json()
        setError(body.error || 'Something went wrong')
        setSubmitting(false)
        return
      }
      onSuccess(guestName.trim(), attending)
    } catch {
      setError('Could not submit RSVP. Check your connection and try again.')
      setSubmitting(false)
    }
  }

  const titleText = theme.copy.rsvpTitle.replace('{childName}', childName)

  const inputStyle = {
    borderColor: theme.colors.primary + '55',
    color: theme.colors.text,
    backgroundColor: theme.colors.cardBg,
    fontFamily: "'Nunito Sans', sans-serif",
  }

  return (
    <div className="w-full pt-2 border-t" style={{ borderColor: theme.colors.primary + '20' }}>
      <h2
        className="font-extrabold text-xl mb-5"
        style={{ color: theme.colors.primary, fontFamily: "'Quicksand', sans-serif" }}
      >
        {titleText}
      </h2>

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label
            className="block text-xs font-bold mb-1.5 uppercase tracking-wider"
            style={{ color: theme.colors.text + 'aa', fontFamily: "'Quicksand', sans-serif" }}
          >
            Your Name
          </label>
          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-xl border-2 px-4 py-3 text-base outline-none transition-colors"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = theme.colors.primary)}
            onBlur={(e) => (e.target.style.borderColor = theme.colors.primary + '55')}
          />
        </div>

        {/* YES / NO — pill buttons (Stitch style) */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setAttending(true)}
            className={cn(
              'rounded-full py-3.5 text-center font-extrabold text-sm transition-all active:scale-95',
              attending === true ? 'shadow-lg' : 'opacity-75 hover:opacity-100'
            )}
            style={{
              backgroundColor: attending === true ? theme.colors.primary : theme.colors.cardBg,
              color: attending === true ? '#fff' : theme.colors.primary,
              border: `2px solid ${theme.colors.primary}`,
              fontFamily: "'Quicksand', sans-serif",
            }}
          >
            {theme.copy.yesButton}
          </button>
          <button
            type="button"
            onClick={() => setAttending(false)}
            className={cn(
              'rounded-full py-3.5 text-center font-extrabold text-sm transition-all active:scale-95',
              attending === false ? 'shadow-lg' : 'opacity-75 hover:opacity-100'
            )}
            style={{
              backgroundColor: attending === false ? '#64748b' : theme.colors.cardBg,
              color: attending === false ? '#fff' : '#64748b',
              border: '2px solid #64748b',
              fontFamily: "'Quicksand', sans-serif",
            }}
          >
            {theme.copy.noButton}
          </button>
        </div>

        {/* Guest count (only if attending) */}
        {attending === true && (
          <div>
            <label
              className="block text-xs font-bold mb-2 uppercase tracking-wider"
              style={{ color: theme.colors.text + 'aa', fontFamily: "'Quicksand', sans-serif" }}
            >
              How many guests? (including yourself)
            </label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setGuestCount((n) => Math.max(1, n - 1))}
                className="w-10 h-10 rounded-full text-xl font-bold border-2 flex items-center justify-center active:scale-95 transition-all"
                style={{ borderColor: theme.colors.primary, color: theme.colors.primary }}
              >
                −
              </button>
              <span
                className="font-extrabold text-2xl w-8 text-center"
                style={{ color: theme.colors.text, fontFamily: "'Quicksand', sans-serif" }}
              >
                {guestCount}
              </span>
              <button
                type="button"
                onClick={() => setGuestCount((n) => Math.min(20, n + 1))}
                className="w-10 h-10 rounded-full text-xl font-bold border-2 flex items-center justify-center active:scale-95 transition-all"
                style={{ borderColor: theme.colors.primary, color: theme.colors.primary }}
              >
                +
              </button>
            </div>
          </div>
        )}

        {/* Message */}
        <div>
          <label
            className="block text-xs font-bold mb-1.5 uppercase tracking-wider"
            style={{ color: theme.colors.text + 'aa', fontFamily: "'Quicksand', sans-serif" }}
          >
            Note for {childName} (optional)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Say something nice! 🎉"
            rows={3}
            className="w-full rounded-xl border-2 px-4 py-3 text-base outline-none transition-colors resize-none"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = theme.colors.primary)}
            onBlur={(e) => (e.target.style.borderColor = theme.colors.primary + '55')}
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm text-center font-semibold">{error}</p>
        )}

        {/* Submit — pill button */}
        <button
          type="button"
          onClick={submit}
          disabled={submitting}
          className="w-full rounded-full py-4 font-extrabold text-base text-white transition-all active:scale-95 disabled:opacity-60 shadow-md"
          style={{
            backgroundColor: theme.colors.primary,
            fontFamily: "'Quicksand', sans-serif",
            boxShadow: `0 4px 14px ${theme.colors.primary}55`,
          }}
        >
          {submitting ? 'Sending... ✨' : `${theme.emoji} Send My RSVP!`}
        </button>
      </div>
    </div>
  )
}
