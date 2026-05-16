// Character SVG illustrations for each theme
// All characters are original designs — not licensed IP

import {
  PrincessCharacter, PawPatrolCharacter, MermaidCharacter, MickeyMouseCharacter,
  SafariCharacter, PokemonCharacter, ConstructionCharacter, PuppyCharacter,
  FarmCharacter, CarnivalCharacter, WoodlandCharacter, GlowPartyCharacter,
  RacingCharacter, NinjaCharacter, TropicalCharacter, OceanCharacter,
  FairyForestCharacter, ScienceCharacter, GamingCharacter, SportsCharacter,
} from './extended'

export function DinoCharacter() {
  // T-Rex silhouette: massive roaring jaw, tiny useless arms, thick legs, long tail
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Long tail — sweeps right from body */}
      <path d="M98,118 Q124,122 134,108 Q140,96 128,90 Q118,86 110,96" fill="#4CAF50"/>
      <path d="M98,118 Q122,120 130,108 Q136,98 126,93" stroke="#388E3C" strokeWidth="1" fill="none" opacity="0.5"/>

      {/* Thick body */}
      <ellipse cx="72" cy="112" rx="30" ry="34" fill="#4CAF50"/>
      {/* Belly */}
      <ellipse cx="70" cy="118" rx="19" ry="24" fill="#A5D6A7"/>

      {/* Back spikes along top */}
      <polygon points="52,82 46,66 56,80" fill="#F9A825"/>
      <polygon points="62,76 58,60 66,74" fill="#F9A825"/>
      <polygon points="73,74 71,58 77,73" fill="#F9A825"/>

      {/* Neck — thick, connects body to big head */}
      <path d="M48,84 Q46,70 52,58 Q62,50 76,54 Q84,58 80,80 Q74,86 58,88 Z" fill="#4CAF50"/>

      {/* MASSIVE HEAD — takes up top-left half of image */}
      {/* Upper jaw */}
      <ellipse cx="56" cy="46" rx="36" ry="24" fill="#4CAF50"/>
      {/* Party hat on head */}
      <polygon points="78,22 62,44 94,44" fill="#E91E63"/>
      <polygon points="78,22 62,44 94,44" fill="url(#dinoHatStripe)" opacity="0.5"/>
      <ellipse cx="78" cy="44" rx="16" ry="4" fill="#C2185B"/>
      <circle cx="78" cy="22" r="4" fill="#FFD700"/>
      {/* Lower jaw — drops open for ROAR */}
      <path d="M22,48 Q20,64 26,72 Q36,80 54,76 Q68,74 74,68 Q80,60 76,50" fill="#45A049"/>
      {/* Teeth — upper row */}
      <polygon points="28,54 24,66 32,54" fill="white"/>
      <polygon points="38,52 36,66 44,52" fill="white"/>
      <polygon points="48,50 48,66 54,50" fill="white"/>
      <polygon points="58,50 60,64 64,50" fill="white"/>
      {/* Teeth — lower row */}
      <polygon points="30,72 26,62 34,72" fill="white"/>
      <polygon points="42,74 38,62 46,74" fill="white"/>
      <polygon points="54,74 52,62 58,74" fill="white"/>
      {/* Tongue */}
      <ellipse cx="46" cy="70" rx="12" ry="6" fill="#E91E63" transform="rotate(-5 46 70)"/>
      <path d="M34,70 Q46,76 58,70" stroke="#C2185B" strokeWidth="1" fill="none"/>

      {/* Eye — big, fierce */}
      <circle cx="44" cy="38" r="10" fill="white"/>
      <circle cx="44" cy="38" r="6" fill="#F57F17"/>
      <circle cx="44" cy="38" r="3.5" fill="#1a1a1a"/>
      <circle cx="46" cy="36" r="1.5" fill="white"/>
      {/* Brow ridge — angry */}
      <path d="M34,30 Q44,26 54,30" stroke="#388E3C" strokeWidth="4" fill="none" strokeLinecap="round"/>
      {/* Nostril */}
      <circle cx="25" cy="46" r="3" fill="#388E3C" opacity="0.7"/>

      {/* TINY T-Rex arms — signature feature */}
      <ellipse cx="96" cy="86" rx="9" ry="6" fill="#4CAF50" transform="rotate(30 96 86)"/>
      <ellipse cx="102" cy="82" rx="6" ry="4" fill="#388E3C" transform="rotate(30 102 82)"/>
      {/* Three claws */}
      <line x1="104" y1="79" x2="108" y2="75" stroke="#388E3C" strokeWidth="2" strokeLinecap="round"/>
      <line x1="106" y1="81" x2="111" y2="78" stroke="#388E3C" strokeWidth="2" strokeLinecap="round"/>
      <line x1="103" y1="84" x2="108" y2="83" stroke="#388E3C" strokeWidth="2" strokeLinecap="round"/>

      {/* Thick powerful hind legs */}
      <rect x="50" y="138" width="22" height="20" rx="8" fill="#4CAF50"/>
      <rect x="80" y="138" width="22" height="20" rx="8" fill="#4CAF50"/>
      {/* Feet with claws */}
      <ellipse cx="61" cy="158" rx="14" ry="6" fill="#388E3C"/>
      <ellipse cx="91" cy="158" rx="14" ry="6" fill="#388E3C"/>
      <line x1="52" y1="157" x2="48" y2="163" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="58" y1="158" x2="56" y2="165" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="82" y1="157" x2="78" y2="163" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="88" y1="158" x2="86" y2="165" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round"/>

      <defs>
        <pattern id="dinoHatStripe" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="3" height="6" fill="white"/>
        </pattern>
      </defs>
    </svg>
  )
}

export function PinkPigCharacter() {
  // Original pink pig character (NOT Peppa Pig)
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="70,4 52,36 88,36" fill="#FFD700"/>
      <ellipse cx="70" cy="36" rx="18" ry="4.5" fill="#FFC107"/>
      <circle cx="70" cy="4" r="4" fill="#FF6B6B"/>
      {/* Stars on hat */}
      <text x="63" y="28" fontSize="10" fill="white" opacity="0.8">★</text>

      {/* Dress body */}
      <ellipse cx="70" cy="118" rx="30" ry="34" fill="#FF6B9D"/>
      {/* Dress detail */}
      <ellipse cx="70" cy="118" rx="18" ry="22" fill="#FF8FAB"/>
      {/* Dress collar */}
      <ellipse cx="70" cy="88" rx="16" ry="6" fill="#FF6B9D"/>

      {/* Neck */}
      <rect x="58" y="68" width="24" height="22" rx="8" fill="#FFB6C8"/>

      {/* Head — round pig head */}
      <circle cx="70" cy="52" r="28" fill="#FFB6C8"/>

      {/* Ears */}
      <ellipse cx="44" cy="36" rx="12" ry="14" fill="#FFB6C8" transform="rotate(-15 44 36)"/>
      <ellipse cx="44" cy="36" rx="7" ry="9" fill="#FF8FAB" transform="rotate(-15 44 36)"/>
      <ellipse cx="96" cy="36" rx="12" ry="14" fill="#FFB6C8" transform="rotate(15 96 36)"/>
      <ellipse cx="96" cy="36" rx="7" ry="9" fill="#FF8FAB" transform="rotate(15 96 36)"/>

      {/* Eyes */}
      <circle cx="58" cy="48" r="8" fill="white"/>
      <circle cx="58" cy="48" r="4.5" fill="#1a1a1a"/>
      <circle cx="60" cy="46" r="1.8" fill="white"/>
      <circle cx="82" cy="48" r="8" fill="white"/>
      <circle cx="82" cy="48" r="4.5" fill="#1a1a1a"/>
      <circle cx="84" cy="46" r="1.8" fill="white"/>

      {/* Rosy cheeks */}
      <circle cx="48" cy="57" r="8" fill="#FF8FAB" opacity="0.5"/>
      <circle cx="92" cy="57" r="8" fill="#FF8FAB" opacity="0.5"/>

      {/* Snout */}
      <ellipse cx="70" cy="62" rx="12" ry="9" fill="#FF8FAB"/>
      <circle cx="66" cy="62" r="2.5" fill="#FF6B9D"/>
      <circle cx="74" cy="62" r="2.5" fill="#FF6B9D"/>

      {/* Smile */}
      <path d="M62,68 Q70,75 78,68" stroke="#FF6B9D" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

      {/* Arms */}
      <ellipse cx="40" cy="100" rx="10" ry="7" fill="#FFB6C8" transform="rotate(-30 40 100)"/>
      <ellipse cx="100" cy="100" rx="10" ry="7" fill="#FFB6C8" transform="rotate(30 100 100)"/>

      {/* Mud boots */}
      <rect x="50" y="142" width="18" height="14" rx="7" fill="#8B6914"/>
      <rect x="72" y="142" width="18" height="14" rx="7" fill="#8B6914"/>

      {/* Mud splashes */}
      <circle cx="48" cy="148" r="3" fill="#6B4F10" opacity="0.6"/>
      <circle cx="92" cy="147" r="2.5" fill="#6B4F10" opacity="0.6"/>

      {/* Tail (curly) */}
      <path d="M100,110 Q115,105 112,118 Q109,130 100,126" stroke="#FFB6C8" strokeWidth="5" fill="none" strokeLinecap="round"/>
    </svg>
  )
}

export function UnicornCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Rainbow mane flowing behind */}
      <path d="M90,40 Q115,35 118,60 Q120,80 108,95" stroke="#FF6B9D" strokeWidth="8" fill="none" strokeLinecap="round"/>
      <path d="M90,40 Q118,32 122,58 Q125,80 110,97" stroke="#FF9F43" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M90,40 Q120,30 126,58 Q130,82 112,100" stroke="#FFD700" strokeWidth="3" fill="none" strokeLinecap="round"/>

      {/* Body */}
      <ellipse cx="70" cy="115" rx="36" ry="38" fill="white"/>
      <ellipse cx="70" cy="115" rx="24" ry="26" fill="#FFF0FF"/>

      {/* Neck */}
      <rect x="55" y="68" width="28" height="32" rx="10" fill="white"/>

      {/* Head */}
      <ellipse cx="70" cy="52" rx="30" ry="26" fill="white"/>

      {/* Horn */}
      <polygon points="70,4 62,34 78,34" fill="url(#hornGradient)"/>
      {/* Horn rings */}
      <line x1="64" y1="26" x2="76" y2="22" stroke="white" strokeWidth="2" opacity="0.6"/>
      <line x1="63" y1="20" x2="77" y2="16" stroke="white" strokeWidth="2" opacity="0.6"/>

      {/* Mane on head */}
      <path d="M44,38 Q48,28 55,32 Q50,22 60,26 Q58,18 68,22" fill="#FF6B9D"/>
      <path d="M44,38 Q50,30 56,34 Q52,24 62,28 Q60,20 70,24" fill="#FF9F43" opacity="0.7"/>

      {/* Ears */}
      <polygon points="44,36 38,20 52,30" fill="white"/>
      <polygon points="44,36 40,24 50,30" fill="#FFB6C8"/>
      <polygon points="96,36 90,30 102,20" fill="white"/>
      <polygon points="96,36 90,30 100,24" fill="#FFB6C8"/>

      {/* Eyes — big and sparkly */}
      <ellipse cx="57" cy="50" rx="9" ry="10" fill="#6B2FA0"/>
      <ellipse cx="57" cy="50" rx="6" ry="7" fill="#9B59B6"/>
      <circle cx="57" cy="50" r="3" fill="#1a1a1a"/>
      <circle cx="59" cy="47" r="2" fill="white"/>
      <circle cx="56" cy="52" r="1" fill="white"/>

      <ellipse cx="83" cy="50" rx="9" ry="10" fill="#6B2FA0"/>
      <ellipse cx="83" cy="50" rx="6" ry="7" fill="#9B59B6"/>
      <circle cx="83" cy="50" r="3" fill="#1a1a1a"/>
      <circle cx="85" cy="47" r="2" fill="white"/>
      <circle cx="82" cy="52" r="1" fill="white"/>

      {/* Rosy cheeks */}
      <circle cx="46" cy="59" r="8" fill="#FFB6C8" opacity="0.5"/>
      <circle cx="94" cy="59" r="8" fill="#FFB6C8" opacity="0.5"/>

      {/* Smile */}
      <path d="M60,66 Q70,73 80,66" stroke="#B44FD4" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

      {/* Nostrils */}
      <circle cx="65" cy="65" r="2" fill="#E8B4F8" opacity="0.8"/>
      <circle cx="75" cy="65" r="2" fill="#E8B4F8" opacity="0.8"/>

      {/* Tail */}
      <path d="M106,120 Q128,118 125,135 Q122,150 108,145" fill="#FF6B9D"/>
      <path d="M106,120 Q130,116 128,133 Q126,148 112,143" fill="#FF9F43" opacity="0.7"/>
      <path d="M106,120 Q132,114 131,132 Q130,148 115,142" fill="#FFD700" opacity="0.5"/>

      {/* Legs */}
      <rect x="46" y="142" width="16" height="16" rx="7" fill="white"/>
      <rect x="78" y="142" width="16" height="16" rx="7" fill="white"/>
      {/* Hooves */}
      <rect x="46" y="152" width="16" height="6" rx="3" fill="#DDA0DD"/>
      <rect x="78" y="152" width="16" height="6" rx="3" fill="#DDA0DD"/>

      {/* Sparkles around body */}
      <text x="20" y="90" fontSize="14" fill="#FFD700">✦</text>
      <text x="108" y="75" fontSize="10" fill="#FF6B9D">✦</text>
      <text x="26" y="115" fontSize="8" fill="#B44FD4">✦</text>

      <defs>
        <linearGradient id="hornGradient" x1="70" y1="4" x2="70" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD700"/>
          <stop offset="50%" stopColor="#FF9F43"/>
          <stop offset="100%" stopColor="#B44FD4"/>
        </linearGradient>
      </defs>
    </svg>
  )
}

export function AstronautCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Stars floating around */}
      <text x="15" y="30" fontSize="12" fill="#FFD700" opacity="0.8">★</text>
      <text x="112" y="45" fontSize="10" fill="#4FC3F7" opacity="0.8">★</text>
      <text x="20" y="130" fontSize="8" fill="#FFD700" opacity="0.6">★</text>
      <text x="115" y="120" fontSize="12" fill="white" opacity="0.6">★</text>

      {/* Body suit */}
      <ellipse cx="70" cy="115" rx="34" ry="38" fill="white"/>
      {/* Suit detail lines */}
      <path d="M46,108 Q70,115 94,108" stroke="#C8D6E5" strokeWidth="2" fill="none"/>
      <path d="M48,120 Q70,128 92,120" stroke="#C8D6E5" strokeWidth="2" fill="none"/>

      {/* Chest panel */}
      <rect x="55" y="98" width="30" height="20" rx="4" fill="#4FC3F7" opacity="0.4"/>
      <rect x="59" y="102" width="8" height="5" rx="2" fill="#FFD700"/>
      <rect x="70" y="102" width="8" height="5" rx="2" fill="#4FC3F7"/>
      <circle cx="67" cy="112" r="2" fill="#FF6B6B"/>
      <circle cx="73" cy="112" r="2" fill="#5DBB5A"/>

      {/* Neck ring */}
      <rect x="54" y="76" width="32" height="10" rx="4" fill="#C8D6E5"/>

      {/* Helmet */}
      <ellipse cx="70" cy="56" rx="34" ry="34" fill="#E8F4FD"/>
      {/* Helmet tint/visor */}
      <ellipse cx="70" cy="56" rx="26" ry="26" fill="#87CEEB" opacity="0.4"/>
      {/* Visor reflection */}
      <ellipse cx="62" cy="46" rx="10" ry="7" fill="white" opacity="0.25"/>

      {/* Face inside helmet */}
      {/* Eyes */}
      <circle cx="60" cy="54" r="7" fill="white"/>
      <circle cx="60" cy="54" r="4" fill="#1a1a1a"/>
      <circle cx="62" cy="52" r="1.5" fill="white"/>
      <circle cx="80" cy="54" r="7" fill="white"/>
      <circle cx="80" cy="54" r="4" fill="#1a1a1a"/>
      <circle cx="82" cy="52" r="1.5" fill="white"/>

      {/* Smile */}
      <path d="M62,64 Q70,70 78,64" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round"/>

      {/* Helmet details */}
      <path d="M36,44 Q34,56 36,68" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
      {/* NASA-style stripe */}
      <path d="M40,26 Q70,20 100,26" stroke="#CC0000" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M36,32 Q70,25 104,32" stroke="#1A1AFF" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

      {/* Gloves */}
      <ellipse cx="36" cy="108" rx="10" ry="8" fill="white"/>
      <ellipse cx="104" cy="108" rx="10" ry="8" fill="white"/>
      {/* Glove rings */}
      <rect x="32" y="100" width="8" height="5" rx="2" fill="#C8D6E5"/>
      <rect x="100" y="100" width="8" height="5" rx="2" fill="#C8D6E5"/>

      {/* Boots */}
      <rect x="46" y="142" width="20" height="16" rx="6" fill="white"/>
      <rect x="74" y="142" width="20" height="16" rx="6" fill="white"/>
      <rect x="46" y="152" width="20" height="6" rx="3" fill="#C8D6E5"/>
      <rect x="74" y="152" width="20" height="6" rx="3" fill="#C8D6E5"/>

      {/* Jetpack */}
      <rect x="90" y="90" width="18" height="28" rx="5" fill="#7B7B7B"/>
      <circle cx="99" cy="96" r="4" fill="#FF6600" opacity="0.8"/>
      <path d="M96,118 Q99,130 102,118" fill="#FF9900" opacity="0.7"/>
    </svg>
  )
}

export function PirateCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Coat */}
      <rect x="38" y="90" width="64" height="60" rx="8" fill="#8B0000"/>
      {/* Coat lapels */}
      <polygon points="70,90 54,110 70,105" fill="#1a1a1a"/>
      <polygon points="70,90 86,110 70,105" fill="#1a1a1a"/>
      {/* Gold buttons */}
      <circle cx="70" cy="112" r="3" fill="#FFD700"/>
      <circle cx="70" cy="124" r="3" fill="#FFD700"/>
      <circle cx="70" cy="136" r="3" fill="#FFD700"/>

      {/* Belt */}
      <rect x="38" y="118" width="64" height="8" rx="2" fill="#5C3D0A"/>
      <rect x="62" y="116" width="16" height="12" rx="2" fill="#FFD700"/>
      <rect x="65" y="119" width="10" height="6" rx="1" fill="#8B6914"/>

      {/* Shirt */}
      <rect x="54" y="80" width="32" height="18" rx="4" fill="white"/>

      {/* Neck */}
      <rect x="58" y="68" width="24" height="18" rx="6" fill="#D4A574"/>

      {/* Head */}
      <ellipse cx="70" cy="52" rx="28" ry="26" fill="#D4A574"/>

      {/* Pirate hat */}
      <ellipse cx="70" cy="30" rx="30" ry="8" fill="#1a1a1a"/>
      <rect x="46" y="14" width="48" height="18" rx="4" fill="#1a1a1a"/>
      {/* Skull and crossbones */}
      <circle cx="70" cy="22" r="8" fill="white"/>
      <circle cx="67" cy="20" r="2" fill="#1a1a1a"/>
      <circle cx="73" cy="20" r="2" fill="#1a1a1a"/>
      <path d="M65,25 Q70,28 75,25" stroke="#1a1a1a" strokeWidth="1.5" fill="none"/>
      <line x1="63" y1="28" x2="64" y2="30" stroke="white" strokeWidth="2"/>
      <line x1="70" y1="28" x2="70" y2="30" stroke="white" strokeWidth="2"/>
      <line x1="77" y1="28" x2="76" y2="30" stroke="white" strokeWidth="2"/>
      {/* Hat brim detail */}
      <path d="M46,30 Q70,38 94,30" stroke="#FFD700" strokeWidth="2" fill="none"/>

      {/* Eye patch */}
      <ellipse cx="60" cy="48" rx="10" ry="8" fill="#1a1a1a"/>
      <line x1="50" y1="44" x2="42" y2="40" stroke="#1a1a1a" strokeWidth="2"/>
      <line x1="70" y1="44" x2="74" y2="40" stroke="#1a1a1a" strokeWidth="2"/>
      <line x1="60" y1="40" x2="60" y2="36" stroke="#1a1a1a" strokeWidth="2"/>

      {/* Good eye */}
      <circle cx="82" cy="48" r="7" fill="white"/>
      <circle cx="82" cy="48" r="4" fill="#2d5a8e"/>
      <circle cx="84" cy="46" r="1.5" fill="white"/>

      {/* Scar */}
      <path d="M76,44 L80,56" stroke="#8B0000" strokeWidth="1.5" strokeLinecap="round"/>

      {/* Smile (gap tooth) */}
      <path d="M63,62 Q70,68 77,62" stroke="#8B6914" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <rect x="68" y="63" width="4" height="0" fill="#D4A574"/>

      {/* Beard */}
      <path d="M50,62 Q55,75 70,76 Q85,75 90,62" fill="#3d2b1f"/>
      <path d="M58,70 Q70,80 82,70" fill="#2a1e15"/>

      {/* Hook hand */}
      <ellipse cx="36" cy="106" rx="9" ry="7" fill="#8B0000"/>
      <path d="M36,113 Q28,118 30,126 Q33,130 38,126" stroke="#C0C0C0" strokeWidth="4" fill="none" strokeLinecap="round"/>

      {/* Normal hand */}
      <ellipse cx="104" cy="106" rx="9" ry="7" fill="#D4A574"/>

      {/* Boots */}
      <rect x="46" y="140" width="20" height="18" rx="5" fill="#1a1a1a"/>
      <rect x="74" y="140" width="20" height="18" rx="5" fill="#1a1a1a"/>
      <rect x="44" y="154" width="24" height="4" rx="2" fill="#333"/>
      <rect x="72" y="154" width="24" height="4" rx="2" fill="#333"/>

      {/* Parrot hint */}
      <ellipse cx="108" cy="88" rx="8" ry="10" fill="#FF6B6B"/>
      <circle cx="108" cy="82" r="6" fill="#FF6B6B"/>
      <circle cx="108" cy="80" r="3" fill="#FFD700"/>
      <circle cx="106" cy="79" r="1.5" fill="#1a1a1a"/>
    </svg>
  )
}

export function RainbowCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Rainbow arch */}
      <path d="M10,100 Q10,30 70,30 Q130,30 130,100" stroke="#FF6B6B" strokeWidth="10" fill="none" strokeLinecap="round"/>
      <path d="M18,100 Q18,42 70,42 Q122,42 122,100" stroke="#FF9F43" strokeWidth="10" fill="none" strokeLinecap="round"/>
      <path d="M26,100 Q26,52 70,52 Q114,52 114,100" stroke="#FFE66D" strokeWidth="10" fill="none" strokeLinecap="round"/>
      <path d="M34,100 Q34,62 70,62 Q106,62 106,100" stroke="#6BCB77" strokeWidth="10" fill="none" strokeLinecap="round"/>
      <path d="M42,100 Q42,70 70,70 Q98,70 98,100" stroke="#4FC3F7" strokeWidth="10" fill="none" strokeLinecap="round"/>
      <path d="M50,100 Q50,78 70,78 Q90,78 90,100" stroke="#A29BFE" strokeWidth="10" fill="none" strokeLinecap="round"/>

      {/* Cloud left */}
      <ellipse cx="22" cy="104" rx="20" ry="14" fill="white"/>
      <ellipse cx="10" cy="104" rx="14" ry="12" fill="white"/>
      <ellipse cx="34" cy="104" rx="14" ry="12" fill="white"/>
      <ellipse cx="22" cy="96" rx="16" ry="12" fill="white"/>

      {/* Cloud right */}
      <ellipse cx="118" cy="104" rx="20" ry="14" fill="white"/>
      <ellipse cx="106" cy="104" rx="14" ry="12" fill="white"/>
      <ellipse cx="130" cy="104" rx="14" ry="12" fill="white"/>
      <ellipse cx="118" cy="96" rx="16" ry="12" fill="white"/>

      {/* Sun character in middle */}
      <circle cx="70" cy="120" r="26" fill="#FFD700"/>
      {/* Sun rays */}
      {[0,45,90,135,180,225,270,315].map((angle, i) => (
        <line key={i}
          x1={70 + 28*Math.cos(angle*Math.PI/180)}
          y1={120 + 28*Math.sin(angle*Math.PI/180)}
          x2={70 + 36*Math.cos(angle*Math.PI/180)}
          y2={120 + 36*Math.sin(angle*Math.PI/180)}
          stroke="#FFD700" strokeWidth="4" strokeLinecap="round"
        />
      ))}
      {/* Sun face */}
      <circle cx="62" cy="116" r="4.5" fill="white"/>
      <circle cx="62" cy="116" r="2.5" fill="#1a1a1a"/>
      <circle cx="78" cy="116" r="4.5" fill="white"/>
      <circle cx="78" cy="116" r="2.5" fill="#1a1a1a"/>
      {/* Sun rosy cheeks */}
      <circle cx="55" cy="122" r="5" fill="#FF9F43" opacity="0.5"/>
      <circle cx="85" cy="122" r="5" fill="#FF9F43" opacity="0.5"/>
      {/* Big smile */}
      <path d="M59,126 Q70,135 81,126" stroke="#FF9F43" strokeWidth="3" fill="none" strokeLinecap="round"/>

      {/* Stars */}
      <text x="5" y="60" fontSize="14" fill="#FFE66D">✦</text>
      <text x="118" y="55" fontSize="12" fill="#FF6B6B">✦</text>
      <text x="60" y="16" fontSize="12" fill="#A29BFE">✦</text>
    </svg>
  )
}

export function FirstBirthdayCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Cake base tier */}
      <rect x="20" y="120" width="100" height="36" rx="8" fill="#FF8FAB"/>
      {/* Cake middle tier */}
      <rect x="30" y="92" width="80" height="32" rx="8" fill="#FFB3C6"/>
      {/* Cake top tier */}
      <rect x="44" y="70" width="52" height="26" rx="8" fill="#FFC8D5"/>

      {/* Frosting drips - bottom */}
      {[28, 42, 56, 70, 84, 98, 108].map((x, i) => (
        <ellipse key={i} cx={x} cy={120} rx="5" ry="7" fill="white" opacity="0.9"/>
      ))}
      {/* Frosting drips - middle */}
      {[36, 50, 64, 78, 92, 102].map((x, i) => (
        <ellipse key={i} cx={x} cy={92} rx="4" ry="6" fill="white" opacity="0.9"/>
      ))}

      {/* Sprinkles on bottom tier */}
      <rect x="32" y="130" width="8" height="3" rx="1.5" fill="#FFD700" transform="rotate(-30 32 130)"/>
      <rect x="55" y="138" width="8" height="3" rx="1.5" fill="#4FC3F7" transform="rotate(20 55 138)"/>
      <rect x="78" y="132" width="8" height="3" rx="1.5" fill="#A29BFE" transform="rotate(-15 78 132)"/>
      <rect x="98" y="140" width="8" height="3" rx="1.5" fill="#FF6B6B" transform="rotate(35 98 140)"/>
      <rect x="45" y="126" width="8" height="3" rx="1.5" fill="#6BCB77" transform="rotate(10 45 126)"/>

      {/* Big "1" on cake front */}
      <text x="58" y="148" fontSize="32" fontWeight="900" fill="white" fontFamily="Arial, sans-serif" opacity="0.9">1</text>

      {/* Candle */}
      <rect x="65" y="46" width="10" height="28" rx="4" fill="#FFD700"/>
      {/* Candle stripes */}
      <rect x="65" y="54" width="10" height="3" rx="1" fill="#FF9F43" opacity="0.5"/>
      <rect x="65" y="62" width="10" height="3" rx="1" fill="#FF9F43" opacity="0.5"/>

      {/* Flame */}
      <ellipse cx="70" cy="42" rx="6" ry="9" fill="#FF9F43"/>
      <ellipse cx="70" cy="38" rx="3.5" ry="7" fill="#FFD700"/>
      <ellipse cx="70" cy="36" rx="2" ry="5" fill="white" opacity="0.6"/>

      {/* Balloons */}
      <ellipse cx="28" cy="50" rx="18" ry="22" fill="#FF6B6B"/>
      <path d="M28,72 Q30,82 28,90" stroke="#FF6B6B" strokeWidth="1.5" fill="none"/>
      <ellipse cx="26" cy="36" rx="5" ry="4" fill="white" opacity="0.3"/>

      <ellipse cx="112" cy="44" rx="18" ry="22" fill="#A29BFE"/>
      <path d="M112,66 Q114,76 112,85" stroke="#A29BFE" strokeWidth="1.5" fill="none"/>
      <ellipse cx="110" cy="30" rx="5" ry="4" fill="white" opacity="0.3"/>

      <ellipse cx="20" cy="25" rx="14" ry="17" fill="#FFD700"/>
      <path d="M20,42 Q22,50 20,58" stroke="#FFD700" strokeWidth="1.5" fill="none"/>

      <ellipse cx="120" cy="22" rx="14" ry="17" fill="#6BCB77"/>
      <path d="M120,39 Q122,47 120,55" stroke="#6BCB77" strokeWidth="1.5" fill="none"/>

      {/* Stars and sparkles */}
      <text x="42" y="20" fontSize="14" fill="#FFD700">★</text>
      <text x="88" y="15" fontSize="12" fill="#FF6B6B">★</text>
      <text x="6" y="75" fontSize="10" fill="#A29BFE">✦</text>
      <text x="124" y="72" fontSize="10" fill="#FFD700">✦</text>
    </svg>
  )
}

export function SuperheroCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Cape */}
      <path d="M46,85 Q30,120 36,155 Q70,140 104,155 Q110,120 94,85" fill="#C41E1E"/>
      <path d="M70,85 Q70,120 70,155" stroke="#8B0000" strokeWidth="2" fill="none" opacity="0.5"/>

      {/* Body suit */}
      <ellipse cx="70" cy="108" rx="26" ry="32" fill="#1A1AFF"/>
      {/* Chest symbol */}
      <circle cx="70" cy="102" r="14" fill="#C41E1E"/>
      <text x="63" y="108" fontSize="16" fontWeight="900" fill="#FFE040">S</text>

      {/* Belt */}
      <rect x="44" y="128" width="52" height="8" rx="3" fill="#FFE040"/>
      <rect x="62" y="126" width="16" height="12" rx="2" fill="#FFE040"/>
      <rect x="65" y="128" width="10" height="8" rx="1" fill="#8B6914"/>

      {/* Neck */}
      <rect x="58" y="72" width="24" height="18" rx="6" fill="#D4A574"/>

      {/* Head */}
      <ellipse cx="70" cy="54" rx="28" ry="26" fill="#D4A574"/>

      {/* Mask */}
      <path d="M42,46 Q70,38 98,46 Q98,60 84,58 Q70,56 56,58 Q42,60 42,46Z" fill="#1A1AFF"/>
      {/* Mask eye holes */}
      <ellipse cx="58" cy="52" rx="8" ry="6" fill="#D4A574"/>
      <ellipse cx="82" cy="52" rx="8" ry="6" fill="#D4A574"/>

      {/* Eyes */}
      <circle cx="58" cy="52" r="4" fill="#1a1a1a"/>
      <circle cx="59.5" cy="50.5" r="1.5" fill="white"/>
      <circle cx="82" cy="52" r="4" fill="#1a1a1a"/>
      <circle cx="83.5" cy="50.5" r="1.5" fill="white"/>

      {/* Strong jaw / chin */}
      <path d="M56,66 Q70,74 84,66" stroke="#C4956A" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M62,70 Q70,75 78,70" stroke="#C4956A" strokeWidth="1.5" fill="none" strokeLinecap="round"/>

      {/* Ears with mask */}
      <ellipse cx="42" cy="52" rx="8" ry="10" fill="#D4A574"/>
      <ellipse cx="98" cy="52" rx="8" ry="10" fill="#D4A574"/>
      <ellipse cx="42" cy="52" rx="4" ry="5" fill="#C4956A"/>
      <ellipse cx="98" cy="52" rx="4" ry="5" fill="#C4956A"/>

      {/* Arms in hero pose */}
      <ellipse cx="36" cy="96" rx="12" ry="8" fill="#1A1AFF" transform="rotate(-45 36 96)"/>
      <ellipse cx="104" cy="96" rx="12" ry="8" fill="#1A1AFF" transform="rotate(45 104 96)"/>
      {/* Fists */}
      <ellipse cx="26" cy="86" rx="9" ry="8" fill="#D4A574"/>
      <ellipse cx="114" cy="86" rx="9" ry="8" fill="#D4A574"/>

      {/* Boots */}
      <rect x="48" y="136" width="20" height="20" rx="6" fill="#C41E1E"/>
      <rect x="72" y="136" width="20" height="20" rx="6" fill="#C41E1E"/>
      {/* Boot tops */}
      <rect x="48" y="132" width="20" height="8" rx="3" fill="#8B0000"/>
      <rect x="72" y="132" width="20" height="8" rx="3" fill="#8B0000"/>

      {/* Lightning bolts effect */}
      <text x="10" y="70" fontSize="20" fill="#FFE040">⚡</text>
      <text x="112" y="65" fontSize="18" fill="#FFE040">⚡</text>
    </svg>
  )
}

export function BlueDogCharacter() {
  // Original blue dog character (NOT Bluey)
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="70,4 52,34 88,34" fill="#F4821F"/>
      <ellipse cx="70" cy="34" rx="18" ry="4.5" fill="#e06b10"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <line x1="52" y1="34" x2="44" y2="50" stroke="#F4821F" strokeWidth="1.5" strokeDasharray="3,2"/>

      {/* Body */}
      <ellipse cx="70" cy="112" rx="32" ry="38" fill="#1B6CA8"/>
      {/* Belly */}
      <ellipse cx="70" cy="118" rx="20" ry="26" fill="#7FB8D4"/>

      {/* Neck */}
      <rect x="56" y="68" width="28" height="22" rx="10" fill="#1B6CA8"/>

      {/* Head */}
      <ellipse cx="70" cy="52" rx="32" ry="28" fill="#1B6CA8"/>

      {/* Ears - floppy dog ears */}
      <ellipse cx="40" cy="40" rx="14" ry="20" fill="#1B6CA8" transform="rotate(15 40 40)"/>
      <ellipse cx="40" cy="40" rx="9" ry="14" fill="#1560a0" transform="rotate(15 40 40)"/>
      <ellipse cx="100" cy="40" rx="14" ry="20" fill="#1B6CA8" transform="rotate(-15 100 40)"/>
      <ellipse cx="100" cy="40" rx="9" ry="14" fill="#1560a0" transform="rotate(-15 100 40)"/>

      {/* Snout */}
      <ellipse cx="70" cy="62" rx="14" ry="10" fill="#7FB8D4"/>
      {/* Nose */}
      <ellipse cx="70" cy="57" rx="6" ry="4" fill="#1a1a1a"/>
      <ellipse cx="68" cy="56" rx="2" ry="1.5" fill="white" opacity="0.5"/>

      {/* Eyes */}
      <circle cx="57" cy="48" r="8" fill="white"/>
      <circle cx="57" cy="48" r="5" fill="#1a1a1a"/>
      <circle cx="59" cy="46" r="2" fill="white"/>
      <circle cx="83" cy="48" r="8" fill="white"/>
      <circle cx="83" cy="48" r="5" fill="#1a1a1a"/>
      <circle cx="85" cy="46" r="2" fill="white"/>

      {/* Eyebrows — expressive */}
      <path d="M50,42 Q57,38 64,42" stroke="#1560a0" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M76,42 Q83,38 90,42" stroke="#1560a0" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

      {/* Tongue out — playful */}
      <path d="M62,66 Q70,72 78,66" stroke="#1a1a1a" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <ellipse cx="70" cy="70" rx="8" ry="6" fill="#FF8FAB"/>
      <path d="M62,70 Q70,76 78,70" stroke="#FF6B9D" strokeWidth="1" fill="none"/>

      {/* Paws up (playful pose) */}
      <ellipse cx="38" cy="96" rx="10" ry="8" fill="#1B6CA8" transform="rotate(-30 38 96)"/>
      <ellipse cx="102" cy="96" rx="10" ry="8" fill="#1B6CA8" transform="rotate(30 102 96)"/>
      {/* Paw pads */}
      <ellipse cx="30" cy="90" rx="8" ry="7" fill="#7FB8D4"/>
      <circle cx="26" cy="87" r="2" fill="#1560a0"/>
      <circle cx="30" cy="85" r="2" fill="#1560a0"/>
      <circle cx="34" cy="87" r="2" fill="#1560a0"/>

      <ellipse cx="110" cy="90" rx="8" ry="7" fill="#7FB8D4"/>
      <circle cx="106" cy="87" r="2" fill="#1560a0"/>
      <circle cx="110" cy="85" r="2" fill="#1560a0"/>
      <circle cx="114" cy="87" r="2" fill="#1560a0"/>

      {/* Feet */}
      <ellipse cx="54" cy="146" rx="14" ry="10" fill="#1B6CA8"/>
      <ellipse cx="86" cy="146" rx="14" ry="10" fill="#1B6CA8"/>
      {/* Toe pads */}
      <circle cx="48" cy="148" r="3" fill="#1560a0"/>
      <circle cx="54" cy="150" r="3" fill="#1560a0"/>
      <circle cx="60" cy="148" r="3" fill="#1560a0"/>

      {/* Tail (wagging) */}
      <path d="M102,128 Q122,118 118,108 Q114,100 108,108" stroke="#1B6CA8" strokeWidth="10" fill="none" strokeLinecap="round"/>
    </svg>
  )
}

// Lookup map: themeId → character component
const CHARACTER_MAP: Record<string, React.ComponentType> = {
  dinosaur: DinoCharacter,
  'peppa-pig': PinkPigCharacter,
  unicorn: UnicornCharacter,
  space: AstronautCharacter,
  pirate: PirateCharacter,
  rainbow: RainbowCharacter,
  'first-birthday': FirstBirthdayCharacter,
  superhero: SuperheroCharacter,
  bluey: BlueDogCharacter,
  princess: PrincessCharacter,
  'paw-patrol': PawPatrolCharacter,
  mermaid: MermaidCharacter,
  mickey: MickeyMouseCharacter,
  safari: SafariCharacter,
  pokemon: PokemonCharacter,
  construction: ConstructionCharacter,
  puppy: PuppyCharacter,
  farm: FarmCharacter,
  carnival: CarnivalCharacter,
  woodland: WoodlandCharacter,
  'glow-party': GlowPartyCharacter,
  racing: RacingCharacter,
  ninja: NinjaCharacter,
  tropical: TropicalCharacter,
  ocean: OceanCharacter,
  'fairy-forest': FairyForestCharacter,
  science: ScienceCharacter,
  gaming: GamingCharacter,
  sports: SportsCharacter,
}

export function getCharacter(themeId: string): React.ComponentType | null {
  return CHARACTER_MAP[themeId] || null
}
