'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { LayoutType, PlanType } from '@/types'
import { Film, BookOpen, MessageCircleHeart, Lock } from 'lucide-react'
import { UpgradeModal } from '@/components/ui/UpgradeModal'

interface Props {
  value: LayoutType
  onChange: (layout: LayoutType) => void
  plan: PlanType
}

const OPTIONS: {
  id: LayoutType
  title: string
  body: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: 'cinematic', title: 'Cinematic', body: 'Full-screen, immersive single page. Best for big visual themes.', icon: Film },
  { id: 'storybook', title: 'Storybook', body: 'Scroll through chapters that reveal as guests read.', icon: BookOpen },
  { id: 'chatbot', title: 'Chatbot', body: 'The character chats with the guest to collect the RSVP.', icon: MessageCircleHeart },
]

export function LayoutPicker({ value, onChange, plan }: Props) {
  const [upgradeOpen, setUpgradeOpen] = useState(false)
  const isFree = plan === 'free'

  return (
    <div>
      {isFree && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800 mb-4">
          🔒 Free plan includes Cinematic layout only. <span className="font-semibold">Upgrade to Party</span> for Storybook and Chatbot.
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-3">
        {OPTIONS.map((o) => {
          const selected = o.id === value
          const locked = isFree && o.id !== 'cinematic'
          const Icon = o.icon
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => {
                if (locked) { setUpgradeOpen(true); return }
                onChange(o.id)
              }}
              className={cn(
                'rounded-2xl p-5 text-left border-2 transition-all relative',
                selected && !locked ? 'border-orange-700 bg-orange-50/40 ring-4 ring-orange-100' : 'border-slate-200 bg-white hover:border-slate-300',
                locked && 'opacity-60'
              )}
            >
              {locked && (
                <span className="absolute top-3 right-3 flex items-center gap-1 text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  <Lock className="w-3 h-3" /> Party
                </span>
              )}
              <Icon className={cn('w-7 h-7 mb-3', selected && !locked ? 'text-orange-700' : 'text-slate-500')} />
              <div className="font-bold">{o.title}</div>
              <div className="text-sm text-slate-600 mt-1">{o.body}</div>
            </button>
          )
        })}
      </div>

      <UpgradeModal
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        reason="Storybook & Chatbot layouts"
      />
    </div>
  )
}
