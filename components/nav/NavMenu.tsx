'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { PartyPopper, PlusCircle, HelpCircle, LogOut } from 'lucide-react'

interface Props {
  userEmail: string
}

const menuItems = [
  {
    group: 'account',
    items: [
      { label: 'My parties', href: '/my-parties', icon: PartyPopper },
      { label: 'Create new invite', href: '/create', icon: PlusCircle },
    ],
  },
  {
    group: 'support',
    items: [
      { label: 'Help & FAQ', href: '/coming-soon', icon: HelpCircle },
    ],
  },
]

export function NavMenu({ userEmail }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const supabase = createClient()

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  async function handleSignOut() {
    setOpen(false)
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  // Short display name from email
  const displayEmail = userEmail.length > 22 ? userEmail.slice(0, 22) + '…' : userEmail
  const initials = userEmail.slice(0, 2).toUpperCase()

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {/* Trigger button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open menu"
        aria-expanded={open}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '7px 14px 7px 10px',
          borderRadius: 9999,
          background: open ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.62)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          border: '1px solid rgba(255,255,255,0.90)',
          boxShadow: open
            ? 'inset 0 1px 0 rgba(255,255,255,0.95), 0 4px 20px rgba(0,0,0,0.12)'
            : 'inset 0 1px 0 rgba(255,255,255,0.80), 0 2px 8px rgba(0,0,0,0.07)',
          cursor: 'pointer',
          transition: 'all 150ms ease',
        }}
      >
        {/* Avatar circle */}
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #C85A08, #a84706)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.65rem',
            fontWeight: 700,
            color: '#fff',
            flexShrink: 0,
            letterSpacing: '0.03em',
          }}
        >
          {initials}
        </div>

        {/* Hamburger lines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '2px 0' }}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: 'block',
                width: i === 1 ? 14 : 18,
                height: 1.5,
                borderRadius: 2,
                background: '#2A2530',
                transition: 'width 200ms ease',
              }}
            />
          ))}
        </div>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            right: 0,
            width: 230,
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(32px) saturate(180%)',
            WebkitBackdropFilter: 'blur(32px) saturate(180%)',
            border: '1px solid rgba(255,255,255,0.95)',
            borderRadius: 16,
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,1), 0 16px 48px rgba(0,0,0,0.14), 0 4px 12px rgba(0,0,0,0.08)',
            overflow: 'hidden',
            zIndex: 100,
            animation: 'fadeInDown 150ms ease',
          }}
        >
          {/* User info */}
          <div
            style={{
              padding: '14px 16px 12px',
              borderBottom: '1px solid rgba(0,0,0,0.06)',
            }}
          >
            <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'rgba(42,37,48,0.45)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 3 }}>
              Signed in as
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#1A1827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {displayEmail}
            </div>
          </div>

          {/* Menu groups */}
          {menuItems.map((group, gi) => (
            <div key={group.group} style={{ borderBottom: gi < menuItems.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none' }}>
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 16px',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: '#1A1827',
                      textDecoration: 'none',
                      transition: 'background 120ms',
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(200,90,8,0.06)' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                  >
                    <Icon size={15} strokeWidth={1.8} style={{ color: 'rgba(42,37,48,0.55)', flexShrink: 0 }} />
                    {item.label}
                  </Link>
                )
              })}
            </div>
          ))}

          {/* Sign out */}
          <div style={{ padding: '6px 8px 8px' }}>
            <button
              onClick={handleSignOut}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 10px',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#dc2626',
                background: 'none',
                border: 'none',
                borderRadius: 10,
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'background 120ms',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(220,38,38,0.06)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
            >
              <LogOut size={15} strokeWidth={1.8} style={{ color: '#dc2626', flexShrink: 0 }} />
              Sign out
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-6px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1); }
        }
      `}</style>
    </div>
  )
}
