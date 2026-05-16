// types/index.ts
// Shared TypeScript types for Pixvite

export type ThemeCategory =
  | 'tv-characters'
  | 'heroes'
  | 'fantasy'
  | 'animals'
  | 'action'
  | 'classic'

export type ThemeGender = 'all' | 'girls' | 'boys'

export type LayoutType = 'cinematic' | 'storybook' | 'chatbot'

export type PlanType = 'free' | 'party' | 'premium'

export interface ThemeConfig {
  id: string
  name: string
  emoji: string
  category: ThemeCategory
  targetAge: string
  gender: ThemeGender
  popular: boolean
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    text: string
    cardBg: string
  }
  fonts: {
    heading: string
    body: string
  }
  copy: {
    tagline: string
    yesButton: string
    noButton: string
    successTitle: string
    successMessage: string
    rsvpTitle: string
    chatGreeting: string
    chatQuestion: string
  }
  scene: {
    floatingEmojis: string[]
    confettiColors: string[]
    backgroundElements: string[]
  }
}

export interface Party {
  id: string
  child_name: string
  age: number
  theme: string
  layout: LayoutType
  date: string
  time: string
  location: string
  message?: string | null
  host_name: string
  host_email: string
  host_phone?: string | null
  plan: PlanType
  stripe_paid: boolean
  stripe_session?: string | null
  created_at: string
  party_date?: string | null
  dashboard_expires_at?: string | null
  rsvp_count: number
}

export interface RSVP {
  id: string
  party_id: string
  guest_name: string
  attending: boolean
  guest_count: number
  message?: string | null
  created_at: string
}

export interface Photo {
  id: string
  party_id: string
  uploader_name: string
  storage_path: string
  public_url: string
  created_at: string
}

export interface PlanInfo {
  name: string
  price: number
  priceId: string
  features: string[]
}

export const FREE_THEMES = ['dinosaur', 'rainbow', 'first-birthday']

export const PLANS: Record<PlanType, PlanInfo> = {
  free: {
    name: 'Free',
    price: 0,
    priceId: '',
    features: ['3 themes', 'Cinematic layout', '20 RSVPs', '7-day dashboard', 'Pixvite watermark'],
  },
  party: {
    name: 'Party',
    price: 9.99,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PARTY_PRICE_ID || '',
    features: ['All 30 themes', 'All 3 layouts', 'Unlimited RSVPs', 'Photo uploads & download', '30-day dashboard'],
  },
  premium: {
    name: 'Premium',
    price: 19.99,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PREMIUM_PRICE_ID || '',
    features: ['Everything in Party', 'Live TV wall', 'Unlimited photos', 'Dashboard forever'],
  },
}
