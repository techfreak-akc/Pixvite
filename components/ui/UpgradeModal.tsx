'use client'

import { X } from 'lucide-react'
import { PLANS } from '@/types'

interface UpgradeModalProps {
  open: boolean
  onClose: () => void
  reason?: string // e.g. "Unicorn theme" or "Storybook layout"
}

export function UpgradeModal({ open, onClose, reason }: UpgradeModalProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="text-5xl mb-3">🔒</div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900">
            {reason ? `Unlock ${reason}` : 'Upgrade your plan'}
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            This feature is available on the Party plan.
          </p>
        </div>

        <div className="space-y-3">
          <PlanButton
            label="Party 🎉"
            price={PLANS.party.price}
            features={['All 10 animated themes', 'Unlimited RSVPs', 'Guest photo uploads', 'Photo ZIP download', 'Guest list export', '30-day dashboard']}
            color="pink"
            onClick={() => {
              localStorage.setItem('pixvite_upgrade_plan', 'party')
              onClose()
            }}
          />
        </div>

        <p className="text-center text-xs text-slate-400 mt-4">
          One-time payment · No subscriptions
        </p>
      </div>
    </div>
  )
}

function PlanButton({
  label,
  price,
  features,
  color,
  onClick,
}: {
  label: string
  price: number
  features: string[]
  color: 'pink' | 'violet'
  onClick: () => void
}) {
  const bg = color === 'pink' ? 'bg-orange-700 hover:bg-orange-800' : 'bg-orange-600 hover:bg-orange-700'
  return (
    <button
      onClick={onClick}
      className={`w-full ${bg} text-white rounded-2xl p-4 text-left transition-colors active:scale-95`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-bold text-lg">{label}</span>
        <span className="font-extrabold text-xl">${price.toFixed(2)}</span>
      </div>
      <ul className="text-sm opacity-90 space-y-0.5">
        {features.map((f) => <li key={f}>· {f}</li>)}
      </ul>
    </button>
  )
}
