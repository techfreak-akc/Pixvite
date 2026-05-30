'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { THEMES } from '@/lib/themeConfig'
import { cn } from '@/lib/utils'
import type { ThemeConfig, PlanType } from '@/types'
import { FREE_THEMES } from '@/types'
import { Check, Lock } from 'lucide-react'
import { UpgradeModal } from '@/components/ui/UpgradeModal'
import { ThemeSelectedBurst } from './ThemeSelectedBurst'

interface Props {
  value: string
  onChange: (themeId: string) => void
  plan: PlanType
}

const CATEGORIES: { id: ThemeConfig['category'] | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fantasy', label: 'Fantasy' },
  { id: 'heroes', label: 'Heroes' },
  { id: 'animals', label: 'Animals' },
  { id: 'action', label: 'Action' },
  { id: 'classic', label: 'Classic' },
]

export function ThemePicker({ value, onChange, plan }: Props) {
  const [filter, setFilter] = useState<ThemeConfig['category'] | 'all'>('all')
  const [query, setQuery] = useState('')
  const [upgradeModal, setUpgradeModal] = useState<{ open: boolean; themeName?: string }>({ open: false })
  const [celebrating, setCelebrating] = useState<{ id: string; emoji: string; name: string } | null>(null)

  const isFree = plan === 'free'

  const filtered = useMemo(() => {
    return THEMES.filter((t) => {
      if (filter !== 'all' && t.category !== filter) return false
      if (query && !t.name.toLowerCase().includes(query.toLowerCase())) return false
      return true
    })
  }, [filter, query])

  function handleClick(t: ThemeConfig) {
    const locked = isFree && !FREE_THEMES.includes(t.id)
    if (locked) {
      setUpgradeModal({ open: true, themeName: t.name })
      return
    }
    onChange(t.id)
    setCelebrating({ id: t.id, emoji: t.emoji, name: t.name })
    setTimeout(() => setCelebrating(null), 1800)
  }

  return (
    <div className="space-y-4">
      {isFree && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800">
          🎉 10 animated themes are free. <span className="font-semibold">Upgrade to Party</span> to unlock all {THEMES.length} themes + photo uploads.
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          placeholder="Search themes…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 min-w-[180px] h-10 px-4 rounded-full border border-stone-200 text-sm text-[#1A1827] focus:border-orange-700 focus:ring-2 focus:ring-orange-100 outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setFilter(c.id as ThemeConfig['category'] | 'all')}
            className={cn(
              'h-9 px-4 rounded-full text-sm font-semibold border transition-colors',
              filter === c.id
                ? 'bg-orange-700 text-white border-orange-700'
                : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {filtered.map((t) => {
          const selected = t.id === value
          const locked = isFree && !FREE_THEMES.includes(t.id)
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleClick(t)}
              className={cn(
                'relative rounded-2xl p-4 text-center transition-all border-2',
                selected ? 'border-orange-700 ring-4 ring-orange-100' : 'border-transparent hover:border-stone-200',
                locked && 'opacity-60'
              )}
              style={{ backgroundColor: t.colors.cardBg }}
              title={locked ? 'Upgrade to Party plan to unlock' : undefined}
            >
              {selected && !locked && (
                <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-orange-700 text-white grid place-items-center">
                  <Check className="w-4 h-4" />
                </span>
              )}
              {locked && (
                <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-slate-700/80 text-white grid place-items-center">
                  <Lock className="w-3 h-3" />
                </span>
              )}
              {t.popular && !selected && !locked && (
                <span className="absolute top-2 right-2 text-[10px] uppercase tracking-wider font-bold bg-amber-400 text-amber-900 px-1.5 py-0.5 rounded-full">
                  Popular
                </span>
              )}
              <div className="text-4xl mb-1.5">{t.emoji}</div>
              <div className="font-bold text-sm leading-tight" style={{ color: t.colors.text }}>
                {t.name}
              </div>
              <div className="text-[11px] opacity-70 mt-0.5" style={{ color: t.colors.text }}>
                Ages {t.targetAge}
              </div>
            </button>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-stone-500 py-8">No themes match. Try clearing the search.</p>
      )}

      <UpgradeModal
        open={upgradeModal.open}
        onClose={() => setUpgradeModal({ open: false })}
        reason={upgradeModal.themeName ? `${upgradeModal.themeName} theme` : undefined}
      />

      <AnimatePresence>
        {celebrating && (
          <ThemeSelectedBurst
            key="theme-burst"
            themeId={celebrating.id}
            emoji={celebrating.emoji}
            name={celebrating.name}
            onDone={() => setCelebrating(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
