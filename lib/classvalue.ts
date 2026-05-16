// lib/classvalue.ts
// Type for the cn() helper. Kept tiny to avoid clsx dep.

export type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | Record<string, boolean | null | undefined>
  | ClassValue[]
