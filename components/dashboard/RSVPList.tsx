'use client'

import { Users } from 'lucide-react'
import type { RSVP } from '@/types'

export function RSVPList({ rsvps }: { rsvps: RSVP[] }) {
  if (rsvps.length === 0) {
    return (
      <div
        className="rounded-3xl p-10 text-center"
        style={{
          background: '#fff',
          border: '3px solid rgba(200,90,8,0.12)',
          boxShadow: 'inset -3px -3px 10px rgba(0,0,0,0.05), 0 8px 28px rgba(200,90,8,0.06)',
        }}
      >
        <div className="text-5xl mb-3">👋</div>
        <p className="font-bold text-[#2A2530] mb-1" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.1rem' }}>
          No RSVPs yet
        </p>
        <p className="text-[rgba(42,37,48,0.40)] text-sm font-semibold">Share your invite and guests will appear here!</p>
      </div>
    )
  }

  const attending = rsvps.filter((r) => r.attending)
  const notAttending = rsvps.filter((r) => !r.attending)

  return (
    <div
      className="rounded-3xl overflow-hidden"
      style={{
        background: '#fff',
        border: '3px solid rgba(200,90,8,0.12)',
        boxShadow: 'inset -3px -3px 10px rgba(0,0,0,0.05), inset 1px 1px 6px rgba(255,255,255,0.9), 0 8px 28px rgba(200,90,8,0.08)',
      }}
    >
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '2px solid rgba(200,90,8,0.10)' }}>
        <h2 className="font-bold text-xl text-[#1A1827]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Guest List
        </h2>
        <div className="flex gap-3 text-sm">
          <span
            className="px-3 py-1 rounded-full font-bold"
            style={{ background: '#f0fdf4', color: '#16a34a', border: '2px solid rgba(134,239,172,0.4)' }}
          >
            ✅ {attending.length} yes
          </span>
          <span
            className="px-3 py-1 rounded-full font-bold"
            style={{ background: '#fff5f5', color: '#dc2626', border: '2px solid rgba(252,165,165,0.4)' }}
          >
            ❌ {notAttending.length} no
          </span>
        </div>
      </div>

      {/* RSVP rows */}
      <div>
        {rsvps.map((rsvp, index) => (
          <div
            key={rsvp.id}
            className="px-6 py-4 flex items-center gap-4"
            style={{
              borderBottom: index < rsvps.length - 1 ? '1.5px solid rgba(200,90,8,0.08)' : 'none',
              background: index % 2 === 0 ? '#fff' : '#FFF8F4',
            }}
          >
            {/* Avatar */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
              style={
                rsvp.attending
                  ? {
                      background: 'linear-gradient(135deg, #FFF8F4, #FDEEE4)',
                      border: '2.5px solid rgba(200,90,8,0.25)',
                      color: '#db2777',
                      fontFamily: "'DM Sans', sans-serif",
                    }
                  : {
                      background: '#f1f5f9',
                      border: '2.5px solid rgba(0,0,0,0.06)',
                      color: '#94a3b8',
                      fontFamily: "'DM Sans', sans-serif",
                    }
              }
            >
              {rsvp.guest_name.charAt(0).toUpperCase()}
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-[#1A1827]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {rsvp.guest_name}
                </span>
                {rsvp.attending && rsvp.guest_count > 1 && (
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ background: '#FFF8F4', color: '#db2777' }}
                  >
                    +{rsvp.guest_count - 1} guest{rsvp.guest_count - 1 === 1 ? '' : 's'}
                  </span>
                )}
              </div>
              {rsvp.message && (
                <p className="text-sm text-[rgba(42,37,48,0.55)] mt-0.5 italic font-semibold">"{rsvp.message}"</p>
              )}
              <p className="text-xs text-[rgba(42,37,48,0.40)] mt-0.5 font-semibold">
                {new Date(rsvp.created_at).toLocaleDateString('en-US', {
                  month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                })}
              </p>
            </div>

            {/* Guest count badge */}
            {rsvp.attending && (
              <div
                className="w-10 h-10 rounded-2xl flex flex-col items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #FFF8F4, #FDEEE4)',
                  border: '2px solid rgba(200,90,8,0.20)',
                }}
              >
                <span className="font-bold text-sm text-orange-700" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {rsvp.guest_count}
                </span>
                <span className="text-[0.5rem] text-orange-600 font-bold uppercase tracking-wide">
                  {rsvp.guest_count === 1 ? 'guest' : 'guests'}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer headcount */}
      {attending.length > 0 && (
        <div
          className="px-6 py-3 flex items-center gap-2"
          style={{
            background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
            borderTop: '2px solid rgba(134,239,172,0.3)',
          }}
        >
          <span className="text-base">🎉</span>
          <span className="text-sm font-bold text-emerald-700" style={{ fontFamily: "'Nunito', sans-serif" }}>
            Total headcount: {attending.reduce((sum, r) => sum + r.guest_count, 0)} people coming!
          </span>
        </div>
      )}
    </div>
  )
}
