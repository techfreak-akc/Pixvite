/**
 * Theme Registry
 *
 * Maps every theme ID → its motion config + personality.
 * This is the only place where "dinosaur gets stomp physics" lives.
 * Components never make this decision — they consume it via useTheme().
 *
 * When adding a new theme:
 *   1. Add it to lib/themeConfig.ts (static visual config)
 *   2. Add a ThemeRegistryEntry here (motion + personality)
 *   3. Done — the runtime picks it up automatically.
 */

import type { ThemeRegistryEntry } from './types'

export const THEME_REGISTRY: Record<string, ThemeRegistryEntry> = {

  // ── DINOSAUR ───────────────────────────────────────────────────────────────
  // Heavy stomp physics. Impactful. Loud. Prehistoric.
  dinosaur: {
    motionConfig: {
      preset: 'stomp',
      particleColors: ['#2D5A27', '#E8A020', '#FFD060', '#8B4513', '#556B2F'],
      characterLoops: false,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'fierce',
      selectionExclamation: 'ROAAAAAR! 🦖',
      yesReaction: {
        headline: 'ROAAAAAR! YOU\'RE IN! 🦕',
        subline: 'The herd is gathering. Stomp your feet!',
        confirmLine: '🦖 Your RSVP is confirmed! Bring your prehistoric party spirit!',
      },
      noReaction: {
        headline: 'Even T-Rex is sad,',
        subline: 'The dinos will miss you at the party. See you next time!',
        confirmLine: '🦴 Your RSVP has been recorded. Stay prehistoric!',
      },
      vibeWord: 'prehistoric',
    },
  },

  // ── PEPPA PIG ─────────────────────────────────────────────────────────────
  // Squishy rubber-band physics. Bouncy. Chaotic. Pure cartoon energy.
  'peppa-pig': {
    motionConfig: {
      preset: 'squishy',
      particleColors: ['#F4547A', '#FFE040', '#FF8FAB', '#87CEEB', '#FF69B4'],
      characterLoops: false,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'playful',
      selectionExclamation: 'Oink Oink! YAY! 🐷',
      yesReaction: {
        headline: 'OINK OINK! WOO-HOO! 🐷',
        subline: 'Peppa can\'t wait to jump in muddy puddles with you!',
        confirmLine: '🐽 Your RSVP is confirmed! Get your muddy boots ready!',
      },
      noReaction: {
        headline: 'Oink... We\'ll miss you,',
        subline: 'Peppa Pig says she\'ll save you a muddy puddle for next time!',
        confirmLine: '🌸 Your RSVP has been recorded. Take care!',
      },
      vibeWord: 'oink-tastic',
    },
  },

  // ── BLUEY ─────────────────────────────────────────────────────────────────
  // Wild energetic physics. Unpredictable. Adventures everywhere.
  bluey: {
    motionConfig: {
      preset: 'wild',
      particleColors: ['#1B6CA8', '#F4821F', '#FFD95A', '#5BBF6A', '#87CEEB'],
      characterLoops: false,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'energetic',
      selectionExclamation: 'Wackadoo! Let\'s go! 🐕',
      yesReaction: {
        headline: 'WACKADOO! YOU\'RE COMING! 🐕',
        subline: 'Bluey is doing her happy dance right now!',
        confirmLine: '🐾 Your RSVP is confirmed! Ready to play?',
      },
      noReaction: {
        headline: 'Aww, chilli beans...',
        subline: 'Bluey will save a game of Keepy Uppy for next time!',
        confirmLine: '🦴 Your RSVP has been recorded. See you soon!',
      },
      vibeWord: 'wackadoo',
    },
  },

  // ── UNICORN ───────────────────────────────────────────────────────────────
  // Drift physics. Dreamy, weightless, magical. Sparkle particles float up.
  unicorn: {
    motionConfig: {
      preset: 'drift',
      particleColors: ['#C084FC', '#F472B6', '#818CF8', '#34D399', '#FBBF24'],
      characterLoops: true,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'dreamy',
      selectionExclamation: '✨ Pure Magic! ✨',
      yesReaction: {
        headline: '✨ MAGICAL! YOU SAID YES! ✨',
        subline: 'The unicorns are galloping with joy through the rainbow clouds!',
        confirmLine: '🦄 Your RSVP is confirmed! Prepare for pure magic!',
      },
      noReaction: {
        headline: 'The unicorns will miss you,',
        subline: 'They\'ll leave a trail of magic just for you. Until next time!',
        confirmLine: '✨ Your RSVP has been recorded. Stay magical!',
      },
      vibeWord: 'magical',
    },
  },

  // ── SUPERHERO ─────────────────────────────────────────────────────────────
  // Snappy physics. Lightning fast. Confident. No hesitation.
  superhero: {
    motionConfig: {
      preset: 'snappy',
      particleColors: ['#EF4444', '#3B82F6', '#F59E0B', '#10B981', '#8B5CF6'],
      characterLoops: false,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'powerful',
      selectionExclamation: '⚡ SUPERHERO ACTIVATED! ⚡',
      yesReaction: {
        headline: '⚡ HERO CONFIRMED! ⚡',
        subline: 'The city is safer now that you\'re on the team!',
        confirmLine: '🦸 Your RSVP is confirmed! Cape up and get ready!',
      },
      noReaction: {
        headline: 'Even heroes rest,',
        subline: 'The world needs you healthy. We\'ll save a mission for next time!',
        confirmLine: '🌟 Your RSVP has been recorded. Stay heroic!',
      },
      vibeWord: 'heroic',
    },
  },

  // ── PRINCESS ──────────────────────────────────────────────────────────────
  // Regal physics. Graceful, slow reveal. Heart particles float gently up.
  princess: {
    motionConfig: {
      preset: 'regal',
      particleColors: ['#EC4899', '#F9A8D4', '#A78BFA', '#FCD34D', '#FBCFE8'],
      characterLoops: true,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'graceful',
      selectionExclamation: '👑 Royal Choice, Your Highness! 👑',
      yesReaction: {
        headline: '👑 THE PRINCESS AWAITS! 👑',
        subline: 'The royal court is overjoyed by your presence!',
        confirmLine: '💖 Your RSVP is confirmed! Roll out the royal carpet!',
      },
      noReaction: {
        headline: 'The kingdom will miss you,',
        subline: 'Your grace will be missed at the royal ball. Until we meet again!',
        confirmLine: '🌸 Your RSVP has been recorded. Forever in our hearts!',
      },
      vibeWord: 'royal',
    },
  },

  // ── PAW PATROL ────────────────────────────────────────────────────────────
  // Wild energetic physics. Adventure. Rescue. Always on the move.
  'paw-patrol': {
    motionConfig: {
      preset: 'wild',
      particleColors: ['#E8251B', '#2371BB', '#F9A825', '#4CAF50', '#FF6B35'],
      characterLoops: false,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'energetic',
      selectionExclamation: 'PAW PATROL IS ON A ROLL! 🐾',
      yesReaction: {
        headline: 'PAW PATROL TO THE RESCUE! 🐾',
        subline: 'No job is too big, no pup is too small — and YOU said yes!',
        confirmLine: '🚒 Your RSVP is confirmed! Every pup counts!',
      },
      noReaction: {
        headline: 'Don\'t worry, we\'ve got it,',
        subline: 'Ryder says there\'s always next time for adventure!',
        confirmLine: '🐶 Your RSVP has been recorded. Stay safe out there!',
      },
      vibeWord: 'adventurous',
    },
  },

  // ── SPACE ─────────────────────────────────────────────────────────────────
  // Orbital physics. Low gravity, cinematic inertia. Stars spin slowly.
  space: {
    motionConfig: {
      preset: 'orbital',
      particleColors: ['#818CF8', '#C084FC', '#38BDF8', '#FBBF24', '#E879F9'],
      characterLoops: true,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'dreamy',
      selectionExclamation: '🚀 Launching into the cosmos! 🚀',
      yesReaction: {
        headline: '🚀 MISSION ACCEPTED! 🚀',
        subline: 'Houston, we have a party! T-minus can\'t wait!',
        confirmLine: '⭐ Your RSVP is confirmed! Prepare for launch!',
      },
      noReaction: {
        headline: 'Lost in space without you,',
        subline: 'The crew will miss you. Safe travels through the galaxy!',
        confirmLine: '🌌 Your RSVP has been recorded. Ad astra!',
      },
      vibeWord: 'intergalactic',
    },
  },

  // ── MERMAID ───────────────────────────────────────────────────────────────
  // Regal/drift blend → regal. Graceful ocean waves, slow float, heart scales.
  mermaid: {
    motionConfig: {
      preset: 'regal',
      particleColors: ['#06B6D4', '#0EA5E9', '#8B5CF6', '#10B981', '#34D399'],
      characterLoops: true,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'graceful',
      selectionExclamation: '🧜‍♀️ Under the sea we go! 🌊',
      yesReaction: {
        headline: '🌊 DIVE IN! YOU SAID YES! 🧜‍♀️',
        subline: 'The merfolk are singing songs of joy for you!',
        confirmLine: '🐚 Your RSVP is confirmed! See you under the sea!',
      },
      noReaction: {
        headline: 'The ocean misses you,',
        subline: 'The mermaids will leave a seashell just for you. Until next tide!',
        confirmLine: '🌊 Your RSVP has been recorded. Swim safe!',
      },
      vibeWord: 'oceanic',
    },
  },

  // ── MICKEY MOUSE ──────────────────────────────────────────────────────────
  // Sparkle physics. Pure Disney joy, celebratory, bright.
  mickey: {
    motionConfig: {
      preset: 'sparkle',
      particleColors: ['#EF4444', '#F59E0B', '#3B82F6', '#10B981', '#F9A8D4'],
      characterLoops: false,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'joyful',
      selectionExclamation: 'Oh boy! Oh boy! Oh boy! 🐭',
      yesReaction: {
        headline: 'OH BOY! YOU SAID YES! 🐭',
        subline: 'Mickey is doing his happy dance — and it\'s all because of YOU!',
        confirmLine: '🎉 Your RSVP is confirmed! Ha-ha!',
      },
      noReaction: {
        headline: 'Aw, shucks,',
        subline: 'Mickey will miss you! Minnie too. See you at the next magical moment!',
        confirmLine: '🌟 Your RSVP has been recorded. See ya real soon!',
      },
      vibeWord: 'magical',
    },
  },

  // ── FIRST BIRTHDAY ────────────────────────────────────────────────────────
  // Sparkle physics. Everything is new, everything is wonderful, celebrate big!
  'first-birthday': {
    motionConfig: {
      preset: 'sparkle',
      particleColors: ['#F97316', '#EC4899', '#8B5CF6', '#10B981', '#F59E0B'],
      characterLoops: false,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'joyful',
      selectionExclamation: '🎂 One year of pure joy! 🎉',
      yesReaction: {
        headline: '🎂 THE WHOLE CAKE IS FOR YOU! 🎂',
        subline: 'Baby\'s first birthday just got even more special!',
        confirmLine: '🥳 Your RSVP is confirmed! Time to celebrate ONE!',
      },
      noReaction: {
        headline: 'We\'ll blow a candle for you,',
        subline: 'You\'re missed! We\'ll save a slice of the smash cake!',
        confirmLine: '🎈 Your RSVP has been recorded. So loved!',
      },
      vibeWord: 'milestone',
    },
  },

  // ── SAFARI ────────────────────────────────────────────────────────────────
  // Wild physics. Unpredictable animals, energetic, alive.
  safari: {
    motionConfig: {
      preset: 'wild',
      particleColors: ['#92400E', '#D97706', '#65A30D', '#F59E0B', '#6B7280'],
      characterLoops: false,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'energetic',
      selectionExclamation: '🦁 The wild awaits! ROAR! 🐘',
      yesReaction: {
        headline: '🦒 THE SAFARI CREW SAYS YES! 🦁',
        subline: 'The animals are stampeding with excitement for you!',
        confirmLine: '🌿 Your RSVP is confirmed! Pack your binoculars!',
      },
      noReaction: {
        headline: 'The lions will miss you,',
        subline: 'Even the elephants are sad! Join the next safari adventure!',
        confirmLine: '🦒 Your RSVP has been recorded. Stay wild!',
      },
      vibeWord: 'wild',
    },
  },

  // ── POKEMON ───────────────────────────────────────────────────────────────
  // Snappy physics. Fast, strategic, confident. Gotta catch 'em all energy.
  pokemon: {
    motionConfig: {
      preset: 'snappy',
      particleColors: ['#EF4444', '#F59E0B', '#3B82F6', '#10B981', '#FBBF24'],
      characterLoops: false,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'energetic',
      selectionExclamation: 'GOTTA CATCH THIS PARTY! ⚡',
      yesReaction: {
        headline: 'PIKA PIKA! YOU\'RE IN! ⚡',
        subline: 'You just caught the best invite! Your Pokédex is complete!',
        confirmLine: '🎮 Your RSVP is confirmed! Gotta party \'em all!',
      },
      noReaction: {
        headline: 'A wild absence appeared...',
        subline: 'It\'s super effective at making us sad. Next time, use Master Ball!',
        confirmLine: '⚡ Your RSVP has been recorded. We choose you next time!',
      },
      vibeWord: 'legendary',
    },
  },

  // ── RAINBOW ───────────────────────────────────────────────────────────────
  // Sparkle physics. Every color, maximum joy, bubbly celebration.
  rainbow: {
    motionConfig: {
      preset: 'sparkle',
      particleColors: ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#3B82F6', '#8B5CF6', '#EC4899'],
      characterLoops: true,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'joyful',
      selectionExclamation: '🌈 Every color, all the joy! 🌈',
      yesReaction: {
        headline: '🌈 YES! ALL THE COLORS! 🌈',
        subline: 'You just made the rainbow even brighter!',
        confirmLine: '🎨 Your RSVP is confirmed! Bring your brightest self!',
      },
      noReaction: {
        headline: 'A rainbow needs all its colors,',
        subline: 'And you\'re our favorite color. Miss you — until the next rainbow!',
        confirmLine: '🌈 Your RSVP has been recorded. Stay colorful!',
      },
      vibeWord: 'colorful',
    },
  },

  // ── PIRATE ────────────────────────────────────────────────────────────────
  // Stomp physics. Heavy on the deck, dramatic, bold.
  pirate: {
    motionConfig: {
      preset: 'stomp',
      particleColors: ['#92400E', '#F59E0B', '#1C1917', '#EF4444', '#78350F'],
      characterLoops: false,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'fierce',
      selectionExclamation: 'ARRR! TREASURE FOUND! 🏴‍☠️',
      yesReaction: {
        headline: 'ARRR! THE CREW IS COMPLETE! 🏴‍☠️',
        subline: 'Weigh anchor! A true pirate always answers the call!',
        confirmLine: '⚓ Your RSVP is confirmed! Ahoy, matey!',
      },
      noReaction: {
        headline: 'Even Davy Jones is sad,',
        subline: 'Walk the plank of regret... nah, we\'ll miss you! Next voyage, for sure!',
        confirmLine: '🦜 Your RSVP has been recorded. Fair winds!',
      },
      vibeWord: 'swashbuckling',
    },
  },

  // ── CONSTRUCTION ──────────────────────────────────────────────────────────
  // Stomp physics. Heavy machinery, solid impact, hard-hat energy.
  construction: {
    motionConfig: {
      preset: 'stomp',
      particleColors: ['#F59E0B', '#EF4444', '#374151', '#D97706', '#92400E'],
      characterLoops: false,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'powerful',
      selectionExclamation: 'HARD HAT PARTY ZONE! 🚧',
      yesReaction: {
        headline: '🚧 CONSTRUCTION CREW ASSEMBLED! 🚧',
        subline: 'Grab your hard hat — this party is under construction!',
        confirmLine: '🔨 Your RSVP is confirmed! Ready to build memories!',
      },
      noReaction: {
        headline: 'Construction halted,',
        subline: 'Your skills are needed, but we understand. Next build site: your invite!',
        confirmLine: '🏗️ Your RSVP has been recorded. Stay safe on site!',
      },
      vibeWord: 'industrial',
    },
  },

  // ── PUPPY ─────────────────────────────────────────────────────────────────
  // Squishy physics. Wobbly, excited, rubber-band wag.
  puppy: {
    motionConfig: {
      preset: 'squishy',
      particleColors: ['#92400E', '#F59E0B', '#FCA5A5', '#FDE68A', '#D1FAE5'],
      characterLoops: false,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'playful',
      selectionExclamation: '🐶 TAIL WAGGING INTENSIFIES! 🐾',
      yesReaction: {
        headline: '🐶 GOOD BOY / GOOD GIRL YOU! 🐾',
        subline: 'The puppies are spinning in circles — that\'s how happy they are!',
        confirmLine: '🦴 Your RSVP is confirmed! Belly rubs all around!',
      },
      noReaction: {
        headline: 'The puppies have sad eyes,',
        subline: 'You know the look. They\'ll save you extra tail wags for next time!',
        confirmLine: '🐾 Your RSVP has been recorded. Good boy/girl anyway!',
      },
      vibeWord: 'pawsome',
    },
  },

  // ── FARM ──────────────────────────────────────────────────────────────────
  // Wild physics. Roosters, pigs, cows — chaotic barnyard energy.
  farm: {
    motionConfig: {
      preset: 'wild',
      particleColors: ['#65A30D', '#F59E0B', '#EF4444', '#78350F', '#D1FAE5'],
      characterLoops: false,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'playful',
      selectionExclamation: 'COCK-A-DOODLE-DOO! 🐓',
      yesReaction: {
        headline: 'MOO! BAA! OINK! YOU SAID YES! 🐄',
        subline: 'The whole barnyard is celebrating — even the cranky rooster!',
        confirmLine: '🌾 Your RSVP is confirmed! Down on the farm, we celebrate big!',
      },
      noReaction: {
        headline: 'Even Old MacDonald is sad,',
        subline: 'E-I-E-I... Oh. We\'ll miss you! Next harvest festival, for sure!',
        confirmLine: '🐄 Your RSVP has been recorded. Stay bountiful!',
      },
      vibeWord: 'barnyard',
    },
  },

  // ── CARNIVAL ──────────────────────────────────────────────────────────────
  // Sparkle physics. Lights, popcorn, ferris wheel, maximum celebration.
  carnival: {
    motionConfig: {
      preset: 'sparkle',
      particleColors: ['#EF4444', '#F59E0B', '#3B82F6', '#EC4899', '#10B981'],
      characterLoops: true,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'joyful',
      selectionExclamation: 'STEP RIGHT UP! 🎡 THE FUN BEGINS!',
      yesReaction: {
        headline: '🎡 STEP RIGHT UP! YOU\'RE IN! 🎪',
        subline: 'The carnival calls your name! Get your cotton candy ready!',
        confirmLine: '🎠 Your RSVP is confirmed! The show begins now!',
      },
      noReaction: {
        headline: 'The carousel stops for you,',
        subline: 'The clowns are sad (in a nice way). We\'ll save you a balloon animal!',
        confirmLine: '🎪 Your RSVP has been recorded. Come back soon!',
      },
      vibeWord: 'spectacular',
    },
  },

  // ── WOODLAND ──────────────────────────────────────────────────────────────
  // Drift physics. Slow, gentle, forest magic. Leaves drift up.
  woodland: {
    motionConfig: {
      preset: 'drift',
      particleColors: ['#65A30D', '#92400E', '#F59E0B', '#78350F', '#D1FAE5'],
      characterLoops: true,
      confettiCount: 'sparse',
    },
    personality: {
      temperament: 'dreamy',
      selectionExclamation: '🌿 Into the enchanted forest! 🦔',
      yesReaction: {
        headline: '🌿 THE FOREST WELCOMES YOU! 🦔',
        subline: 'The woodland creatures are lighting the fireflies just for you!',
        confirmLine: '🍄 Your RSVP is confirmed! Follow the fox to the party!',
      },
      noReaction: {
        headline: 'The forest misses you,',
        subline: 'The hedgehogs are curled up with sadness. Come to the next gathering!',
        confirmLine: '🌱 Your RSVP has been recorded. Stay enchanted!',
      },
      vibeWord: 'enchanted',
    },
  },

  // ── GLOW PARTY ────────────────────────────────────────────────────────────
  // Sparkle physics. UV neon, electric, radiant celebration.
  'glow-party': {
    motionConfig: {
      preset: 'sparkle',
      particleColors: ['#A855F7', '#06B6D4', '#10B981', '#F59E0B', '#EC4899'],
      characterLoops: true,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'energetic',
      selectionExclamation: '⚡ LIGHTS OUT — GLOW ON! ✨',
      yesReaction: {
        headline: '✨ YOU GLOW, GIRL / DUDE! ✨',
        subline: 'The party just got 1000% brighter because of you!',
        confirmLine: '🌟 Your RSVP is confirmed! Charge your glow sticks!',
      },
      noReaction: {
        headline: 'The glow dims a little,',
        subline: 'You\'re the brightest light we know. Shine on — we\'ll miss you!',
        confirmLine: '💜 Your RSVP has been recorded. Keep glowing!',
      },
      vibeWord: 'luminous',
    },
  },

  // ── RACING ────────────────────────────────────────────────────────────────
  // Tactical physics. Precise, swift, controlled speed. No wasted movement.
  racing: {
    motionConfig: {
      preset: 'tactical',
      particleColors: ['#EF4444', '#F59E0B', '#1C1917', '#3B82F6', '#6B7280'],
      characterLoops: false,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'precise',
      selectionExclamation: 'ENGINES REVVING! 🏎️ START YOUR RACE!',
      yesReaction: {
        headline: '🏎️ CHECKERED FLAG FOR YOU! 🏁',
        subline: 'You just qualified pole position at the party!',
        confirmLine: '🏁 Your RSVP is confirmed! Lap times will be legendary!',
      },
      noReaction: {
        headline: 'DNF this time,',
        subline: 'Every champion has a scratch race. We\'ll see you on the next grid!',
        confirmLine: '🏎️ Your RSVP has been recorded. Stay in the race!',
      },
      vibeWord: 'high-octane',
    },
  },

  // ── NINJA ─────────────────────────────────────────────────────────────────
  // Tactical physics. Precise, disciplined, silent but powerful.
  ninja: {
    motionConfig: {
      preset: 'tactical',
      particleColors: ['#1C1917', '#374151', '#EF4444', '#F59E0B', '#6B7280'],
      characterLoops: false,
      confettiCount: 'sparse',
    },
    personality: {
      temperament: 'precise',
      selectionExclamation: '🥷 SILENT BUT DEADLY... FUN! 🌟',
      yesReaction: {
        headline: '🥷 THE DOJO IS ASSEMBLED! 🥷',
        subline: 'A true ninja never misses — and neither did you!',
        confirmLine: '⚔️ Your RSVP is confirmed! Train hard, party harder!',
      },
      noReaction: {
        headline: 'A ninja disappears into the shadows,',
        subline: 'We respect your discipline. Return when you\'re ready, sensei!',
        confirmLine: '🌑 Your RSVP has been recorded. Until next time, warrior!',
      },
      vibeWord: 'stealthy',
    },
  },

  // ── TROPICAL ──────────────────────────────────────────────────────────────
  // Drift physics. Warm breeze, slow float, paradise energy.
  tropical: {
    motionConfig: {
      preset: 'drift',
      particleColors: ['#10B981', '#F59E0B', '#EF4444', '#EC4899', '#06B6D4'],
      characterLoops: true,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'dreamy',
      selectionExclamation: '🌴 PARADISE MODE ACTIVATED! 🌺',
      yesReaction: {
        headline: '🌺 ALOHA! YOU\'RE COMING! 🌴',
        subline: 'The coconuts are cracking open the celebration — just for you!',
        confirmLine: '🍍 Your RSVP is confirmed! Flip flops required!',
      },
      noReaction: {
        headline: 'The palm trees sway sadly,',
        subline: 'A tropical breeze carries our love to you. Next luau — for sure!',
        confirmLine: '🌺 Your RSVP has been recorded. Mahalo!',
      },
      vibeWord: 'paradise',
    },
  },

  // ── OCEAN ─────────────────────────────────────────────────────────────────
  // Drift physics. Deep, slow, endless — the ocean never rushes.
  ocean: {
    motionConfig: {
      preset: 'drift',
      particleColors: ['#0EA5E9', '#06B6D4', '#0284C7', '#38BDF8', '#BAE6FD'],
      characterLoops: true,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'dreamy',
      selectionExclamation: '🌊 DIVE INTO THE DEEP! 🐋',
      yesReaction: {
        headline: '🌊 THE TIDE IS HIGH AND SO ARE WE! 🐬',
        subline: 'The ocean is singing your name on every wave!',
        confirmLine: '🐚 Your RSVP is confirmed! Make a splash!',
      },
      noReaction: {
        headline: 'The ocean misses a wave,',
        subline: 'Every sea has its quiet days. We\'ll make waves together next time!',
        confirmLine: '🌊 Your RSVP has been recorded. Sail on!',
      },
      vibeWord: 'oceanic',
    },
  },

  // ── FAIRY FOREST ──────────────────────────────────────────────────────────
  // Drift physics. Ethereal, glowing, tinker-bell energy.
  'fairy-forest': {
    motionConfig: {
      preset: 'drift',
      particleColors: ['#A855F7', '#EC4899', '#34D399', '#FCD34D', '#C084FC'],
      characterLoops: true,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'dreamy',
      selectionExclamation: '🧚 THE FAIRIES HAVE CHOSEN! ✨',
      yesReaction: {
        headline: '🧚 THE FAIRIES ARE DANCING! ✨',
        subline: 'Toadstool tables are being set, pixie dust is everywhere!',
        confirmLine: '🌸 Your RSVP is confirmed! Follow the glowing mushrooms!',
      },
      noReaction: {
        headline: 'A fairy\'s light dims slightly,',
        subline: 'You can only see fairies if you believe — and we\'ll believe for you!',
        confirmLine: '✨ Your RSVP has been recorded. Stay magical!',
      },
      vibeWord: 'ethereal',
    },
  },

  // ── SCIENCE ───────────────────────────────────────────────────────────────
  // Tactical physics. Precise, methodical, controlled experiments.
  science: {
    motionConfig: {
      preset: 'tactical',
      particleColors: ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#06B6D4'],
      characterLoops: false,
      confettiCount: 'normal',
    },
    personality: {
      temperament: 'precise',
      selectionExclamation: '🔬 HYPOTHESIS CONFIRMED: FUN! ⚗️',
      yesReaction: {
        headline: '⚗️ EXPERIMENT: SUCCESS! 🔬',
        subline: 'The results are in — you said yes, and the data looks incredible!',
        confirmLine: '🧪 Your RSVP is confirmed! Bring your lab coat!',
      },
      noReaction: {
        headline: 'Hypothesis: we\'ll miss you,',
        subline: 'The control group of sadness is statistically significant. Next lab session!',
        confirmLine: '🔭 Your RSVP has been recorded. Keep experimenting!',
      },
      vibeWord: 'experimental',
    },
  },

  // ── GAMING ────────────────────────────────────────────────────────────────
  // Snappy physics. Fast respawn, confident, no lag.
  gaming: {
    motionConfig: {
      preset: 'snappy',
      particleColors: ['#8B5CF6', '#10B981', '#EF4444', '#F59E0B', '#3B82F6'],
      characterLoops: false,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'energetic',
      selectionExclamation: 'PRESS START! 🎮 PLAYER ONE READY!',
      yesReaction: {
        headline: '🎮 ACHIEVEMENT UNLOCKED: RSVP! 🏆',
        subline: '+100 party points! You just won the most epic invite quest!',
        confirmLine: '🕹️ Your RSVP is confirmed! Don\'t forget extra lives!',
      },
      noReaction: {
        headline: 'GAME OVER this time,',
        subline: 'But you still have extra lives! Insert coin for next party!',
        confirmLine: '🎮 Your RSVP has been recorded. GG, see you online!',
      },
      vibeWord: 'epic',
    },
  },

  // ── SPORTS ────────────────────────────────────────────────────────────────
  // Snappy/tactical blend → snappy. Fast, powerful, game-time decisions.
  sports: {
    motionConfig: {
      preset: 'snappy',
      particleColors: ['#EF4444', '#3B82F6', '#F59E0B', '#10B981', '#6B7280'],
      characterLoops: false,
      confettiCount: 'dense',
    },
    personality: {
      temperament: 'powerful',
      selectionExclamation: '🏆 GAME ON! LET\'S PLAY! ⚽',
      yesReaction: {
        headline: '🏆 MVP RIGHT HERE! THAT\'S YOU! ⭐',
        subline: 'The crowd goes wild — you just made the winning RSVP!',
        confirmLine: '🥇 Your RSVP is confirmed! Team jersey required!',
      },
      noReaction: {
        headline: 'Benched for today,',
        subline: 'Every champion needs a rest day. We\'ll save you a championship ring!',
        confirmLine: '🏅 Your RSVP has been recorded. Train hard, party harder!',
      },
      vibeWord: 'championship',
    },
  },
}

/**
 * Get a theme's registry entry, with a generic fallback for any unknown theme.
 * The fallback uses snappy physics and neutral personality — safe for any unknown theme.
 */
export function getThemeRegistryEntry(themeId: string): ThemeRegistryEntry {
  return THEME_REGISTRY[themeId] ?? THEME_REGISTRY_FALLBACK
}

const THEME_REGISTRY_FALLBACK: ThemeRegistryEntry = {
  motionConfig: {
    preset: 'sparkle',
    characterLoops: false,
    confettiCount: 'normal',
  },
  personality: {
    temperament: 'joyful',
    selectionExclamation: '🎉 Party time! 🎉',
    yesReaction: {
      headline: '🎉 YOU SAID YES! 🎉',
      subline: 'The party just got started!',
      confirmLine: '🎊 Your RSVP is confirmed! See you there!',
    },
    noReaction: {
      headline: 'We\'ll miss you,',
      subline: 'Thank you for letting us know. See you next time!',
      confirmLine: '💛 Your RSVP has been recorded. Take care!',
    },
    vibeWord: 'festive',
  },
}
