// components/ui/Input.tsx
import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, className, id, ...props },
  ref
) {
  const inputId = id || props.name
  return (
    <label className="block">
      {label && (
        <span className="block text-sm font-semibold text-slate-700 mb-1.5">
          {label}
        </span>
      )}
      <input
        id={inputId}
        ref={ref}
        className={cn(
          'w-full h-12 px-4 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none transition-colors',
          error && 'border-red-400 focus:border-red-500 focus:ring-red-100',
          className
        )}
        {...props}
      />
      {hint && !error && (
        <span className="block text-xs text-slate-500 mt-1">{hint}</span>
      )}
      {error && (
        <span className="block text-xs text-red-600 mt-1">{error}</span>
      )}
    </label>
  )
})

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  hint?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, hint, error, className, ...props }, ref) {
    return (
      <label className="block">
        {label && (
          <span className="block text-sm font-semibold text-slate-700 mb-1.5">
            {label}
          </span>
        )}
        <textarea
          ref={ref}
          rows={3}
          className={cn(
            'w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none transition-colors resize-none',
            error && 'border-red-400 focus:border-red-500 focus:ring-red-100',
            className
          )}
          {...props}
        />
        {hint && !error && (
          <span className="block text-xs text-slate-500 mt-1">{hint}</span>
        )}
        {error && (
          <span className="block text-xs text-red-600 mt-1">{error}</span>
        )}
      </label>
    )
  }
)
