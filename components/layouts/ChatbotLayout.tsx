'use client'

import { useState, useEffect, useRef } from 'react'
import type { Party, ThemeConfig } from '@/types'
import { SuccessScreen } from '@/components/invite/SuccessScreen'

interface ChatbotLayoutProps {
  party: Party
  theme: ThemeConfig
}

type Message = {
  from: 'character' | 'user'
  text: string
}

type Stage =
  | 'greeting'
  | 'ask-name'
  | 'got-name'
  | 'ask-attending'
  | 'attending-yes'
  | 'ask-count'
  | 'ask-message'
  | 'submitting'
  | 'done'

export function ChatbotLayout({ party, theme }: ChatbotLayoutProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [stage, setStage] = useState<Stage>('greeting')
  const [input, setInput] = useState('')
  const [guestName, setGuestName] = useState('')
  const [attending, setAttending] = useState(false)
  const [guestCount, setGuestCount] = useState(1)
  const [guestMessage, setGuestMessage] = useState('')
  const [rsvpDone, setRsvpDone] = useState(false)
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  function addChar(text: string, delay = 600) {
    setTyping(true)
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'character', text }])
      setTyping(false)
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50)
    }, delay)
  }

  function addUser(text: string) {
    setMessages((m) => [...m, { from: 'user', text }])
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50)
  }

  // Kick off greeting sequence
  useEffect(() => {
    const greeting = theme.copy.chatGreeting
    const question = theme.copy.chatQuestion
      .replace('{childName}', party.child_name)

    addChar(greeting, 800)
    setTimeout(() => {
      addChar(`${party.child_name} is turning ${party.age} and we're having a PARTY! 🎉`, 1600)
    }, 1600)
    setTimeout(() => {
      addChar(question, 2600)
      setStage('ask-attending')
    }, 2600)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleYesNo(ans: boolean) {
    if (stage !== 'ask-attending') return
    addUser(ans ? theme.copy.yesButton : theme.copy.noButton)
    setAttending(ans)

    if (ans) {
      setStage('attending-yes')
      addChar("AMAZING! 🎊 What's your name so I can tell the host?", 800)
      setStage('ask-name')
    } else {
      setStage('ask-name')
      addChar("That's okay 💛 What's your name so I can pass on the message?", 800)
    }
    setTimeout(() => inputRef.current?.focus(), 900)
  }

  function handleSend() {
    const val = input.trim()
    if (!val || typing) return
    setInput('')

    if (stage === 'ask-name') {
      addUser(val)
      setGuestName(val)
      if (attending) {
        addChar(`Yay ${val}! 🥳 How many guests are coming with you? (just type a number)`, 700)
        setStage('ask-count')
      } else {
        addChar(`Thanks ${val}! Any message for ${party.child_name}?`, 700)
        setStage('ask-message')
      }
    } else if (stage === 'ask-count') {
      const n = parseInt(val)
      const count = isNaN(n) ? 1 : Math.min(20, Math.max(1, n))
      addUser(String(count))
      setGuestCount(count)
      addChar(`${count} guest${count === 1 ? '' : 's'} — perfect! Any message for ${party.child_name}? (or type "skip")`, 700)
      setStage('ask-message')
    } else if (stage === 'ask-message') {
      const msg = val.toLowerCase() === 'skip' ? '' : val
      addUser(val)
      setGuestMessage(msg)
      submitRSVP(msg)
    }
  }

  async function submitRSVP(msg: string) {
    setStage('submitting')
    addChar('One sec, submitting your RSVP... ⏳', 400)

    try {
      await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          partyId: party.id,
          guestName,
          attending,
          guestCount,
          message: msg,
        }),
      })
    } catch {
      // ignore — still show success
    }

    addChar(
      attending
        ? `${theme.copy.successTitle} See you at the party, ${guestName}! 🎂`
        : `Got it ${guestName}! We'll miss you 💛`,
      1000
    )
    setStage('done')
    setTimeout(() => setRsvpDone(true), 2500)
  }

  if (rsvpDone) {
    return (
      <SuccessScreen
        theme={theme}
        guestName={guestName}
        childName={party.child_name}
        attending={attending}
      />
    )
  }

  const isInputStage = ['ask-name', 'ask-count', 'ask-message'].includes(stage)

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: theme.colors.background }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-5 py-4 shadow-md"
        style={{ backgroundColor: theme.colors.primary }}
      >
        <div className="text-4xl animate-wiggle">{theme.emoji}</div>
        <div>
          <div className="font-display font-bold text-white text-lg leading-none">
            {party.child_name}'s Birthday Party
          </div>
          <div className="text-xs text-white opacity-80">
            {theme.copy.tagline}
          </div>
        </div>
      </div>

      {/* Chat window */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
          >
            {msg.from === 'character' && (
              <span className="text-2xl mr-2 self-end">{theme.emoji}</span>
            )}
            <div
              className="max-w-[75%] rounded-2xl px-4 py-3 text-sm font-medium shadow-sm"
              style={
                msg.from === 'character'
                  ? { backgroundColor: theme.colors.cardBg, color: theme.colors.text }
                  : { backgroundColor: theme.colors.primary, color: '#fff' }
              }
            >
              {msg.text}
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex items-end gap-2">
            <span className="text-2xl">{theme.emoji}</span>
            <div
              className="rounded-2xl px-4 py-3 text-sm shadow-sm"
              style={{ backgroundColor: theme.colors.cardBg }}
            >
              <span className="inline-flex gap-1">
                <span className="w-2 h-2 rounded-full animate-bounce bg-slate-400" style={{ animationDelay: '0s' }} />
                <span className="w-2 h-2 rounded-full animate-bounce bg-slate-400" style={{ animationDelay: '0.15s' }} />
                <span className="w-2 h-2 rounded-full animate-bounce bg-slate-400" style={{ animationDelay: '0.3s' }} />
              </span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div
        className="border-t-2 px-4 py-4 safe-area-inset-bottom"
        style={{ borderColor: theme.colors.primary + '33', backgroundColor: theme.colors.cardBg }}
      >
        {stage === 'ask-attending' && !typing && (
          <div className="grid grid-cols-2 gap-3 mb-2">
            <button
              onClick={() => handleYesNo(true)}
              className="rounded-2xl py-4 font-bold text-white shadow-md active:scale-95"
              style={{ backgroundColor: theme.colors.primary }}
            >
              {theme.copy.yesButton}
            </button>
            <button
              onClick={() => handleYesNo(false)}
              className="rounded-2xl py-4 font-bold text-white shadow-md active:scale-95 bg-slate-500"
            >
              {theme.copy.noButton}
            </button>
          </div>
        )}

        {isInputStage && (
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type={stage === 'ask-count' ? 'number' : 'text'}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={
                stage === 'ask-name'
                  ? 'Type your name...'
                  : stage === 'ask-count'
                  ? 'Number of guests...'
                  : 'Type a message or "skip"...'
              }
              className="flex-1 rounded-2xl border-2 px-4 py-3 text-base outline-none"
              style={{
                borderColor: theme.colors.primary + '66',
                color: theme.colors.text,
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="rounded-2xl px-5 py-3 font-bold text-white disabled:opacity-50"
              style={{ backgroundColor: theme.colors.primary }}
            >
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
