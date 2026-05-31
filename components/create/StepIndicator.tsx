'use client'
import { Check } from 'lucide-react'

interface Props {
  steps: string[]
  current: number
}

export function StepIndicator({ steps, current }: Props) {
  return (
    <div
      className="flex items-center w-full px-4 py-3 rounded-2xl"
      style={{
        background: 'rgba(255,255,255,0.55)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.5)',
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
      }}
    >
      {steps.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            {/* Circle */}
            <div className="flex flex-col items-center gap-1">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all"
                style={
                  done
                    ? {
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        color: '#fff',
                        border: '3px solid rgba(255,255,255,0.4)',
                        boxShadow: '0 4px 12px rgba(16,185,129,0.35)',
                        fontFamily: "'DM Sans', sans-serif",
                      }
                    : active
                    ? {
                        background: 'linear-gradient(135deg, #C85A08, #a84706)',
                        color: '#fff',
                        border: '3px solid rgba(255,255,255,0.4)',
                        boxShadow: '0 4px 14px rgba(200,90,8,0.4)',
                        fontFamily: "'DM Sans', sans-serif",
                      }
                    : {
                        background: 'rgba(0,0,0,0.07)',
                        color: 'rgba(42,37,48,0.40)',
                        border: '3px solid rgba(255,255,255,0.6)',
                        fontFamily: "'DM Sans', sans-serif",
                      }
                }
              >
                {done ? <Check className="w-4 h-4" strokeWidth={3} /> : i + 1}
              </div>
              <span
                className="text-[0.6rem] font-bold uppercase tracking-wide hidden md:block"
                style={{
                  color: active ? '#C85A08' : done ? '#059669' : 'rgba(42,37,48,0.40)',
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {label}
              </span>
            </div>

            {/* Connector */}
            {i < steps.length - 1 && (
              <div
                className="flex-1 h-1 mx-2 rounded-full transition-all"
                style={{
                  background: done
                    ? 'linear-gradient(90deg, #10b981, #34d399)'
                    : 'rgba(0,0,0,0.08)',
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
