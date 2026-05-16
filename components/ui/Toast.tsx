// components/ui/Toast.tsx
'use client'

import { useEffect, useState, createContext, useContext, useCallback } from 'react'
import { CheckCircle, XCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

type Variant = 'success' | 'error' | 'info'

interface ToastItem {
  id: number
  message: string
  variant: Variant
}

interface ToastContextValue {
  push: (message: string, variant?: Variant) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])

  const push = useCallback((message: string, variant: Variant = 'info') => {
    const id = Date.now() + Math.random()
    setItems((prev) => [...prev, { id, message, variant }])
    setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id))
    }, 3500)
  }, [])

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 space-y-2 pointer-events-none">
        {items.map((t) => (
          <ToastView key={t.id} {...t} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function ToastView({ message, variant }: ToastItem) {
  const Icon =
    variant === 'success' ? CheckCircle : variant === 'error' ? XCircle : Info
  return (
    <div
      className={cn(
        'rounded-xl px-4 py-3 shadow-lg flex items-center gap-3 text-sm font-medium pointer-events-auto animate-slide-up',
        variant === 'success' && 'bg-emerald-500 text-white',
        variant === 'error' && 'bg-red-500 text-white',
        variant === 'info' && 'bg-slate-900 text-white'
      )}
    >
      <Icon className="w-5 h-5 shrink-0" />
      {message}
    </div>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    // Safe noop fallback so it doesn't crash if a component is rendered outside
    return { push: (m: string) => console.log('[toast]', m) }
  }
  return ctx
}
