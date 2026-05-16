// lib/generatePartyId.ts
// Generates a unique, human-readable party URL slug.
//
//   "mia-peppapig-abc123"
//   "jake-dinosaur-xyz789"

export function generatePartyId(childName: string, theme: string): string {
  const clean = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .substring(0, 10) || 'party'

  const name = clean(childName)
  const thm = clean(theme)
  const rand = Math.random().toString(36).substring(2, 8)

  return `${name}-${thm}-${rand}`
}
