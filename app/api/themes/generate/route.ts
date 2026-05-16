// app/api/themes/generate/route.ts
//
// POST /api/themes/generate
// Body: { partyId: string, prompt: string }
// Generates a kids party theme config via Claude (premium plan only).

import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createServiceClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const SYSTEM_PROMPT =
  'You are a kids party theme designer. Return ONLY valid JSON, no markdown.'

const USER_PROMPT_TEMPLATE = (prompt: string) =>
  `Generate a kids birthday party invite theme config for: ${prompt}\nReturn ONLY valid JSON with these exact fields: { name, primary_colour, secondary_colour, background_colour, character_emoji, rsvp_btn_text, yes_btn_text, no_btn_text, success_message, sad_message, tap_quotes (array of 6 strings), tagline, background_elements (array of strings), sound_personality (one of: happy|magical|epic|cute) }`

export async function POST(req: Request) {
  let body: { partyId?: string; prompt?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON', code: 'bad_request' },
      { status: 400 },
    )
  }

  const partyId = (body.partyId || '').trim()
  const prompt = (body.prompt || '').trim()

  if (!partyId || !prompt) {
    return NextResponse.json(
      { error: 'partyId and prompt are required', code: 'bad_request' },
      { status: 400 },
    )
  }

  const supabase = createServiceClient()

  // Verify party exists and is on premium plan
  const { data: party, error: partyError } = await supabase
    .from('parties')
    .select('id, plan')
    .eq('id', partyId)
    .single()

  if (partyError || !party) {
    return NextResponse.json(
      { error: 'Party not found', code: 'not_found' },
      { status: 404 },
    )
  }

  if (party.plan !== 'premium') {
    return NextResponse.json(
      { error: 'Premium plan required', code: 'upgrade_required' },
      { status: 403 },
    )
  }

  // Generate theme with Claude
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

  let rawText: string
  try {
    const message = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: USER_PROMPT_TEMPLATE(prompt),
        },
      ],
    })

    const firstBlock = message.content[0]
    if (firstBlock.type !== 'text') {
      throw new Error('Unexpected response type from Claude')
    }
    rawText = firstBlock.text
  } catch (err) {
    console.error('[themes/generate] Claude API error:', err)
    return NextResponse.json(
      { error: 'AI request failed', code: 'ai_error' },
      { status: 500 },
    )
  }

  // Parse JSON response
  let parsedTheme: unknown
  try {
    parsedTheme = JSON.parse(rawText)
  } catch {
    console.error('[themes/generate] Failed to parse Claude response:', rawText)
    return NextResponse.json(
      { error: 'Failed to parse theme', code: 'ai_error' },
      { status: 500 },
    )
  }

  return NextResponse.json({ ok: true, theme: parsedTheme })
}
