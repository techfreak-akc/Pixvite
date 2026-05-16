'use client'

import { Users, Camera, Clock, CheckCircle, XCircle } from 'lucide-react'
import { daysUntil } from '@/lib/utils'

interface StatsBarProps {
  totalRsvps: number
  attending: number
  notAttending: number
  photoCount: number
  partyDate: string
}

export function StatsBar({ totalRsvps, attending, notAttending, photoCount, partyDate }: StatsBarProps) {
  const { label: countdown } = daysUntil(partyDate)

  const cards = [
    {
      icon: '✅',
      label: 'Attending',
      value: attending,
      sub: `of ${totalRsvps} RSVPs`,
      gradient: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
      border: 'rgba(134,239,172,0.5)',
      valueColor: '#16a34a',
      isText: false,
    },
    {
      icon: '❌',
      label: "Can't make it",
      value: notAttending,
      sub: 'declined',
      gradient: 'linear-gradient(135deg, #fff5f5 0%, #fee2e2 100%)',
      border: 'rgba(252,165,165,0.5)',
      valueColor: '#dc2626',
      isText: false,
    },
    {
      icon: '📸',
      label: 'Photos',
      value: photoCount,
      sub: 'uploaded',
      gradient: 'linear-gradient(135deg, #faf5ff 0%, #ede9fe 100%)',
      border: 'rgba(196,181,253,0.5)',
      valueColor: '#7c3aed',
      isText: false,
    },
    {
      icon: '🎂',
      label: 'Party',
      value: countdown,
      sub: partyDate,
      gradient: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
      border: 'rgba(252,211,77,0.5)',
      valueColor: '#b45309',
      isText: true,
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-3xl p-5"
          style={{
            background: card.gradient,
            border: `3px solid ${card.border}`,
            boxShadow: 'inset -2px -3px 8px rgba(0,0,0,0.04), 0 6px 20px rgba(0,0,0,0.06)',
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">{card.icon}</span>
            <span
              className="text-xs font-bold uppercase tracking-wide"
              style={{ color: card.valueColor, fontFamily: "'Nunito', sans-serif" }}
            >
              {card.label}
            </span>
          </div>
          <div
            className={`font-bold ${card.isText ? 'text-xl' : 'text-4xl'} leading-none mb-1`}
            style={{ color: card.valueColor, fontFamily: "'Fredoka', sans-serif" }}
          >
            {card.value}
          </div>
          <div
            className="text-xs font-semibold"
            style={{ color: card.valueColor + 'aa', fontFamily: "'Nunito', sans-serif" }}
          >
            {card.sub}
          </div>
        </div>
      ))}
    </div>
  )
}
