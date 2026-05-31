'use client'

import { useState } from 'react'

interface Props {
  token: string
  appUrl: string
}

export function PersonalLinkCopy({ token, appUrl }: Props) {
  const [copied, setCopied] = useState(false)
  const link = `${appUrl}/access/${token}`

  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // fallback: select the input
      const el = document.getElementById('personal-link-input') as HTMLInputElement
      el?.select()
    }
  }

  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <input
        id="personal-link-input"
        readOnly
        value={link}
        style={{
          flex: 1,
          padding: '10px 14px',
          borderRadius: 10,
          border: '1.5px solid rgba(0,0,0,0.09)',
          background: 'rgba(255,255,255,0.80)',
          fontSize: '0.78rem',
          color: 'rgba(42,37,48,0.65)',
          fontFamily: 'monospace',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          outline: 'none',
          minWidth: 0,
        }}
        onFocus={(e) => e.target.select()}
      />
      <button
        onClick={copy}
        className="liquid-glass-btn liquid-glass-btn-sm"
        style={{
          flexShrink: 0,
          padding: '10px 18px',
          fontSize: '0.82rem',
          background: copied ? 'rgba(34,197,94,0.15)' : undefined,
          color: copied ? '#16a34a' : undefined,
          border: copied ? '1px solid rgba(34,197,94,0.25)' : undefined,
          transition: 'all 200ms',
        }}
        aria-label="Copy personal link"
      >
        {copied ? (
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
            Copied!
          </span>
        ) : (
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            Copy
          </span>
        )}
      </button>
    </div>
  )
}
