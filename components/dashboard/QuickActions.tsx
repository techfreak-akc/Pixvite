'use client'

import { Copy, CheckCheck } from 'lucide-react'
import { useState } from 'react'
import { wallUrl, inviteUrl } from '@/lib/utils'

interface QuickActionsProps {
  partyId: string
  childName: string
  appUrl: string
  planAllowsWall: boolean
}

export function QuickActions({ partyId, childName, appUrl, planAllowsWall }: QuickActionsProps) {
  const [copied, setCopied] = useState(false)

  const shareUrl = `${appUrl}/party/${partyId}`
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
        border: '3px solid rgba(244,114,182,0.18)',
        boxShadow: 'inset -3px -3px 10px rgba(0,0,0,0.05), inset 1px 1px 6px rgba(255,255,255,0.9), 0 8px 28px rgba(219,39,119,0.12)',
      }}
    >
      <h2
        className="font-bold text-xl mb-4"
        style={{ fontFamily: "'Fredoka', sans-serif", color: '#1e293b' }}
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
            <div className="font-bold text-white" style={{ fontFamily: "'Fredoka', sans-serif" }}>Share on WhatsApp</div>
            <div className="text-xs text-green-100 font-semibold">Send invite to guests</div>
          </div>
        </button>

        {/* Copy link */}
        <button
          onClick={copyLink}
          className="flex items-center gap-3 rounded-2xl p-4 text-left transition-all active:scale-95"
          style={{
            background: copied ? 'linear-gradient(135deg, #f0fdf4, #dcfce7)' : '#fff',
            border: `3px solid ${copied ? 'rgba(134,239,172,0.5)' : 'rgba(244,114,182,0.2)'}`,
            boxShadow: 'inset -1px -2px 6px rgba(0,0,0,0.03), 0 4px 14px rgba(219,39,119,0.06)',
          }}
        >
          <span className="text-2xl">{copied ? '✅' : '🔗'}</span>
          <div>
            <div className="font-bold text-slate-800" style={{ fontFamily: "'Fredoka', sans-serif" }}>{copied ? 'Copied!' : 'Copy Link'}</div>
            <div className="text-xs text-slate-500 font-semibold">Share the invite URL</div>
          </div>
        </button>

        {/* Preview invite */}
        <button
          onClick={openInvite}
          className="flex items-center gap-3 rounded-2xl p-4 text-left transition-all active:scale-95"
          style={{
            background: '#fff',
            border: '3px solid rgba(244,114,182,0.2)',
            boxShadow: 'inset -1px -2px 6px rgba(0,0,0,0.03), 0 4px 14px rgba(219,39,119,0.06)',
          }}
        >
          <span className="text-2xl">👀</span>
          <div>
            <div className="font-bold text-slate-800" style={{ fontFamily: "'Fredoka', sans-serif" }}>Preview Invite</div>
            <div className="text-xs text-slate-500 font-semibold">See what guests see</div>
          </div>
        </button>

        {/* TV Wall */}
        <button
          onClick={planAllowsWall ? openWall : undefined}
          disabled={!planAllowsWall}
          className="flex items-center gap-3 rounded-2xl p-4 text-left transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background: planAllowsWall ? 'linear-gradient(135deg, #faf5ff, #ede9fe)' : '#fafafa',
            border: `3px solid ${planAllowsWall ? 'rgba(196,181,253,0.5)' : 'rgba(0,0,0,0.06)'}`,
            boxShadow: 'inset -1px -2px 6px rgba(0,0,0,0.03), 0 4px 14px rgba(124,58,237,0.06)',
          }}
        >
          <span className="text-2xl">📺</span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-slate-800" style={{ fontFamily: "'Fredoka', sans-serif" }}>Live TV Wall</span>
              {!planAllowsWall && (
                <span
                  className="text-[0.55rem] font-bold tracking-wider px-2 py-0.5 rounded-full"
                  style={{ background: '#fef3c7', color: '#b45309' }}
                >
                  PREMIUM
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500 font-semibold">Show photos on your TV</div>
          </div>
        </button>
      </div>
    </div>
  )
}
