// components/share/SharePanel.tsx
'use client'

import { useState } from 'react'
import { Copy, MessageCircle, Share2, Check, Mail, MessageSquare } from 'lucide-react'
import { QRCode } from './QRCode'
import { Button } from '@/components/ui/Button'

interface Props {
  partyId: string
  childName: string
  theme: string
  appUrl: string
}

export function SharePanel({ partyId, childName, theme, appUrl }: Props) {
  const [copied, setCopied] = useState(false)
  const url = `${appUrl}/party/${partyId}`
  const message = `Hey! 🎉 You're invited to ${childName}'s Birthday Party!\n\nTap to RSVP 👇\n${url}`

  function copyLink() {
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function shareWhatsApp() {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  function shareEmail() {
    window.location.href = `mailto:?subject=${encodeURIComponent(
      `${childName}'s Birthday Party 🎉`
    )}&body=${encodeURIComponent(message)}`
  }

  function shareSMS() {
    // Works natively on iOS and Android — no API key needed
    const smsBody = encodeURIComponent(message)
    window.location.href = `sms:?&body=${smsBody}`
  }

  async function nativeShare() {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${childName}'s Birthday Party! 🎉`,
          text: `You're invited! Tap to RSVP 🎊`,
          url,
        })
      } catch {
        // User cancelled — no-op
      }
    } else {
      copyLink()
    }
  }

  return (
    <div className="space-y-5">
      {/* WhatsApp — primary action */}
      <Button
        size="lg"
        onClick={shareWhatsApp}
        className="w-full !bg-emerald-500 hover:!bg-emerald-600"
      >
        <MessageCircle className="w-5 h-5" />
        Share on WhatsApp
      </Button>

      {/* Secondary actions */}
      <div className="grid grid-cols-3 gap-3">
        <Button variant="ghost" onClick={copyLink} className="!bg-slate-100">
          {copied ? (
            <>
              <Check className="w-4 h-4" /> Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" /> Copy
            </>
          )}
        </Button>
        <Button variant="ghost" onClick={shareSMS} className="!bg-blue-50 !text-blue-600">
          <MessageSquare className="w-4 h-4" /> SMS
        </Button>
        <Button variant="ghost" onClick={shareEmail} className="!bg-slate-100">
          <Mail className="w-4 h-4" /> Email
        </Button>
      </div>

      {/* Native share (mobile only — falls back to copy) */}
      <button
        onClick={nativeShare}
        className="w-full text-sm text-slate-500 hover:text-slate-700 flex items-center justify-center gap-1"
      >
        <Share2 className="w-3.5 h-3.5" /> More share options
      </button>

      {/* Link preview */}
      <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
        <div className="text-xs text-slate-500 mb-1">Your invite URL</div>
        <div className="text-sm font-mono break-all">{url}</div>
      </div>

      {/* QR */}
      <div className="text-center pt-4 border-t border-slate-100">
        <div className="text-xs uppercase tracking-wide text-slate-500 mb-3">
          Or scan this QR code
        </div>
        <div className="flex justify-center">
          <QRCode value={url} size={160} />
        </div>
        <p className="text-xs text-slate-500 mt-3">
          Print on party invites, table cards, or display at the party so guests
          can upload photos.
        </p>
      </div>

      {/* Helper text */}
      <p className="text-xs text-center text-slate-400">
        Theme: {theme} · Same link works for invite, RSVPs, and party-day photo
        uploads.
      </p>
    </div>
  )
}
