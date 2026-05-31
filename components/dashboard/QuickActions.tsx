'use client'

import { Copy, CheckCheck } from 'lucide-react'
import { useState } from 'react'
import { wallUrl, inviteUrl } from '@/lib/utils'

interface QuickActionsProps {
  partyId: string
  childName: string
  appUrl: string
  plan: string
}

export function QuickActions({ partyId, childName, appUrl, plan }: QuickActionsProps) {
  const [copied, setCopied] = useState(false)

  const shareUrl = `${appUrl}/party/${partyId}`
  const photosUrl = `${appUrl}/party/${partyId}/photos`
  const tvUrl = `${appUrl}/party/${partyId}/wall`
  const whatsappText = `Hey! 🎉 You're invited to ${childName}'s Birthday Party!\n\nTap to RSVP 👇\n${shareUrl}`

  function copyLink() {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function shareWhatsApp() {
    window.open(`https://wa.me/?text=${encodeURIComponent(whatsappText)}`, '_blank')
  }

  function openWall() {
    window.open(tvUrl, '_blank', 'noopener')
  }

  function openInvite() {
    window.open(shareUrl, '_blank', 'noopener')
  }

  return (
    <div
      className="p-6 rounded-3xl"
      style={{
        background: '#fff',
        border: '3px solid rgba(200,90,8,0.12)',
        boxShadow: 'inset -3px -3px 10px rgba(0,0,0,0.05), inset 1px 1px 6px rgba(255,255,255,0.9), 0 8px 28px rgba(200,90,8,0.08)',
      }}
    >
      <h2
        className="font-bold text-xl mb-4"
        style={{ fontFamily: "'DM Sans', sans-serif", color: '#1e293b' }}
      >
        Quick Actions
      </h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {/* WhatsApp — primary clay button */}
        <button
          onClick={shareWhatsApp}
          className="flex items-center gap-3 rounded-2xl p-4 text-left transition-all active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #25d366, #1da851)',
            border: '3px solid rgba(255,255,255,0.3)',
            boxShadow: 'inset -2px -3px 8px rgba(0,0,0,0.1), 0 6px 18px rgba(37,211,102,0.35)',
          }}
        >
          <span className="text-2xl">💬</span>
          <div>
            <div className="font-bold text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>Share on WhatsApp</div>
            <div className="text-xs text-green-100 font-semibold">Send invite to guests</div>
          </div>
        </button>

        {/* Copy link */}
        <button
          onClick={copyLink}
          className="flex items-center gap-3 rounded-2xl p-4 text-left transition-all active:scale-95"
          style={{
            background: copied ? 'linear-gradient(135deg, #f0fdf4, #dcfce7)' : '#fff',
            border: `3px solid ${copied ? 'rgba(134,239,172,0.5)' : 'rgba(200,90,8,0.12)'}`,
            boxShadow: 'inset -1px -2px 6px rgba(0,0,0,0.03), 0 4px 14px rgba(200,90,8,0.06)',
          }}
        >
          <span className="text-2xl">{copied ? '✅' : '🔗'}</span>
          <div>
            <div className="font-bold text-slate-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>{copied ? 'Copied!' : 'Copy Link'}</div>
            <div className="text-xs text-slate-500 font-semibold">Share the invite URL</div>
          </div>
        </button>

        {/* Preview invite */}
        <button
          onClick={openInvite}
          className="flex items-center gap-3 rounded-2xl p-4 text-left transition-all active:scale-95"
          style={{
            background: '#fff',
            border: '3px solid rgba(200,90,8,0.12)',
            boxShadow: 'inset -1px -2px 6px rgba(0,0,0,0.03), 0 4px 14px rgba(200,90,8,0.06)',
          }}
        >
          <span className="text-2xl">👀</span>
          <div>
            <div className="font-bold text-slate-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>Preview Invite</div>
            <div className="text-xs text-slate-500 font-semibold">See what guests see</div>
          </div>
        </button>

        {/* Photos — copy link for paid, upgrade prompt for free */}
        {plan === 'free' ? (
          <a
            href={`${appUrl}/dashboard/${partyId}#upgrade`}
            className="flex items-center gap-3 rounded-2xl p-4 text-left transition-all hover:scale-[1.02]"
            style={{
              background: 'linear-gradient(135deg, rgba(200,90,8,0.08), rgba(200,90,8,0.04))',
              border: '2px solid rgba(200,90,8,0.25)',
              boxShadow: '0 2px 12px rgba(200,90,8,0.08)',
              textDecoration: 'none',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #C85A08, #a84706)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <div>
              <div className="font-bold" style={{ fontFamily: "'DM Sans', sans-serif", color: '#C85A08' }}>Unlock Photo Uploads</div>
              <div className="text-xs font-semibold" style={{ color: 'rgba(200,90,8,0.65)' }}>Upgrade to Party — $9.99</div>
            </div>
          </a>
        ) : (
          <button
            onClick={() => {
              navigator.clipboard.writeText(photosUrl).then(() => {
                setCopied(true)
                setTimeout(() => setCopied(false), 2000)
              })
            }}
            className="flex items-center gap-3 rounded-2xl p-4 text-left transition-all hover:scale-[1.02]"
            style={{
              background: '#fafafa',
              border: '3px solid rgba(0,0,0,0.06)',
              boxShadow: 'inset -1px -2px 6px rgba(0,0,0,0.03)',
              cursor: 'pointer',
            }}
          >
            <span className="text-2xl">📸</span>
            <div>
              <div className="font-bold text-slate-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>Copy Photos Link</div>
              <div className="text-xs text-slate-500 font-semibold">Share with guests after the party</div>
            </div>
          </button>
        )}

        {/* TV Wall — coming soon */}
        <button
          disabled
          className="flex items-center gap-3 rounded-2xl p-4 text-left opacity-60 cursor-not-allowed"
          style={{
            background: '#fafafa',
            border: '3px solid rgba(0,0,0,0.06)',
            boxShadow: 'inset -1px -2px 6px rgba(0,0,0,0.03)',
          }}
        >
          <span className="text-2xl">📺</span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-slate-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>Live TV Wall</span>
              <span
                className="text-[0.55rem] font-bold tracking-wider px-2 py-0.5 rounded-full"
                style={{ background: '#F5F3FF', color: '#7C3AED', border: '1px solid #DDD6FE' }}
              >
                COMING SOON
              </span>
            </div>
            <div className="text-xs text-slate-500 font-semibold">Show photos on your TV</div>
          </div>
        </button>
      </div>
    </div>
  )
}
