'use client'
import React from 'react'

// ─────────────────────────────────────────────────────────────────────────────
// Design principle: every character has a UNIQUE SILHOUETTE.
// Animals look like animals, not humans in costumes.
// If you remove all colour, you should still recognise each one instantly.
// ─────────────────────────────────────────────────────────────────────────────

// ── PRINCESS ─────────────────────────────────────────────────────────────────
// Massive ballgown is the silhouette — tiny torso, giant skirt triangle.
export function PrincessCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="70,4 54,32 86,32" fill="#CE93D8"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <line x1="54" y1="32" x2="46" y2="46" stroke="#CE93D8" strokeWidth="1.5" strokeDasharray="3,2"/>
      {/* Tiara */}
      <rect x="52" y="36" width="36" height="5" rx="2" fill="#FFD700"/>
      <polygon points="58,36 61,28 64,36" fill="#FFD700"/>
      <polygon points="68,36 70,25 72,36" fill="#FFD700"/>
      <polygon points="76,36 79,28 82,36" fill="#FFD700"/>
      <circle cx="70" cy="25" r="3" fill="#E91E63"/>
      {/* Blonde hair */}
      <ellipse cx="70" cy="40" rx="26" ry="8" fill="#FFD54F"/>
      <ellipse cx="46" cy="56" rx="10" ry="18" fill="#FFD54F"/>
      <ellipse cx="94" cy="56" rx="10" ry="18" fill="#FFD54F"/>
      {/* Head */}
      <ellipse cx="70" cy="54" rx="24" ry="22" fill="#FFD5B0"/>
      {/* Eyes */}
      <circle cx="60" cy="50" r="7" fill="white"/>
      <circle cx="60" cy="50" r="4" fill="#6A1B9A"/>
      <circle cx="62" cy="48" r="1.5" fill="white"/>
      <circle cx="80" cy="50" r="7" fill="white"/>
      <circle cx="80" cy="50" r="4" fill="#6A1B9A"/>
      <circle cx="82" cy="48" r="1.5" fill="white"/>
      {/* Lashes */}
      <line x1="57" y1="44" x2="55" y2="41" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="60" y1="43" x2="60" y2="40" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="63" y1="44" x2="65" y2="41" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="77" y1="44" x2="75" y2="41" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="80" y1="43" x2="80" y2="40" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="83" y1="44" x2="85" y2="41" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <ellipse cx="50" cy="57" rx="7" ry="5" fill="#FF80AB" opacity="0.4"/>
      <ellipse cx="90" cy="57" rx="7" ry="5" fill="#FF80AB" opacity="0.4"/>
      <path d="M62,62 Q70,68 78,62" stroke="#C2185B" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Neck */}
      <rect x="61" y="72" width="18" height="14" rx="6" fill="#FFD5B0"/>
      {/* GIANT ballgown — the defining shape */}
      <ellipse cx="70" cy="96" rx="20" ry="10" fill="#AB47BC"/>
      <polygon points="22,158 70,86 118,158" fill="#E1BEE7"/>
      <polygon points="30,158 70,92 110,158" fill="#CE93D8"/>
      <polygon points="38,158 70,98 102,158" fill="#AB47BC"/>
      {/* Dress stars */}
      <text x="50" y="128" fontSize="11" fill="#FFD700">★</text>
      <text x="82" y="122" fontSize="9" fill="#FFD700">★</text>
      <text x="64" y="148" fontSize="9" fill="#FFD700">★</text>
      {/* Arms */}
      <ellipse cx="44" cy="96" rx="9" ry="6" fill="#FFD5B0" transform="rotate(-35 44 96)"/>
      {/* Wand */}
      <ellipse cx="98" cy="88" rx="9" ry="6" fill="#FFD5B0" transform="rotate(40 98 88)"/>
      <line x1="106" y1="78" x2="120" y2="54" stroke="#AB47BC" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="120" cy="54" r="6" fill="#FFD700"/>
      <text x="116" y="57" fontSize="8" fill="white">★</text>
      <circle cx="114" cy="46" r="2" fill="#FFD700"/>
      <circle cx="124" cy="50" r="1.5" fill="#FF80AB"/>
    </svg>
  )
}

// ── PAW PATROL — original orange rescue pup ───────────────────────────────────
// Distinctive: floppy ears + paw badge dominate
export function PawPatrolCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="70,4 53,32 87,32" fill="#E53935"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <line x1="53" y1="32" x2="45" y2="46" stroke="#E53935" strokeWidth="1.5" strokeDasharray="3,2"/>
      {/* Huge floppy ears — defining shape */}
      <ellipse cx="40" cy="50" rx="16" ry="24" fill="#8D4E2A" transform="rotate(12 40 50)"/>
      <ellipse cx="40" cy="50" rx="10" ry="16" fill="#A0522D" transform="rotate(12 40 50)"/>
      <ellipse cx="100" cy="50" rx="16" ry="24" fill="#8D4E2A" transform="rotate(-12 100 50)"/>
      <ellipse cx="100" cy="50" rx="10" ry="16" fill="#A0522D" transform="rotate(-12 100 50)"/>
      {/* Head */}
      <ellipse cx="70" cy="54" rx="28" ry="24" fill="#CD853F"/>
      {/* Snout */}
      <ellipse cx="70" cy="66" rx="14" ry="10" fill="#DEB887"/>
      <ellipse cx="70" cy="60" rx="7" ry="5" fill="#2d2d2d"/>
      <ellipse cx="68" cy="59" rx="2" ry="1.5" fill="white" opacity="0.5"/>
      {/* Eyes */}
      <circle cx="57" cy="50" r="8" fill="white"/>
      <circle cx="57" cy="50" r="5" fill="#2d2d2d"/>
      <circle cx="59" cy="48" r="2" fill="white"/>
      <circle cx="83" cy="50" r="8" fill="white"/>
      <circle cx="83" cy="50" r="5" fill="#2d2d2d"/>
      <circle cx="85" cy="48" r="2" fill="white"/>
      <path d="M62,70 Q70,78 78,70" stroke="#8D4E2A" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <ellipse cx="70" cy="74" rx="6" ry="4" fill="#FF8FAB"/>
      {/* Collar */}
      <rect x="53" y="73" width="34" height="8" rx="4" fill="#1565C0"/>
      <circle cx="70" cy="77" r="3" fill="#FFD700"/>
      {/* Body */}
      <ellipse cx="70" cy="114" rx="30" ry="34" fill="#CD853F"/>
      <ellipse cx="70" cy="118" rx="18" ry="22" fill="#DEB887"/>
      {/* Big paw badge */}
      <circle cx="70" cy="105" r="16" fill="#E53935"/>
      <ellipse cx="70" cy="111" rx="8" ry="6" fill="#FFD5B0"/>
      <ellipse cx="62" cy="104" rx="4" ry="3" fill="#FFD5B0"/>
      <ellipse cx="70" cy="101" rx="4" ry="3" fill="#FFD5B0"/>
      <ellipse cx="78" cy="104" rx="4" ry="3" fill="#FFD5B0"/>
      {/* Arms */}
      <ellipse cx="38" cy="100" rx="12" ry="9" fill="#CD853F" transform="rotate(-20 38 100)"/>
      <ellipse cx="102" cy="100" rx="12" ry="9" fill="#CD853F" transform="rotate(20 102 100)"/>
      <ellipse cx="30" cy="107" rx="9" ry="8" fill="#DEB887"/>
      <ellipse cx="110" cy="107" rx="9" ry="8" fill="#DEB887"/>
      {/* Legs */}
      <ellipse cx="54" cy="146" rx="13" ry="10" fill="#CD853F"/>
      <ellipse cx="86" cy="146" rx="13" ry="10" fill="#CD853F"/>
      {/* Wagging tail */}
      <path d="M100,128 Q128,114 124,100 Q120,88 110,98" stroke="#CD853F" strokeWidth="11" fill="none" strokeLinecap="round"/>
    </svg>
  )
}

// ── MERMAID ───────────────────────────────────────────────────────────────────
// Distinctive: teal flowing hair + long iridescent tail
export function MermaidCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="70,4 54,30 86,30" fill="#0097A7"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <circle cx="62" cy="20" r="2" fill="#FFD700"/>
      <circle cx="75" cy="14" r="1.5" fill="#FFD700"/>
      {/* Long flowing hair — defining shape */}
      <path d="M44,36 Q24,55 26,90 Q28,110 38,118" fill="#00ACC1" stroke="none"/>
      <path d="M96,36 Q116,55 114,90 Q112,110 102,118" fill="#00ACC1"/>
      <path d="M46,36 Q28,58 30,92 Q32,108 40,116" fill="#26C6DA" opacity="0.6"/>
      <path d="M94,36 Q112,58 110,92 Q108,108 100,116" fill="#26C6DA" opacity="0.6"/>
      <ellipse cx="70" cy="32" rx="28" ry="10" fill="#00ACC1"/>
      {/* Head */}
      <ellipse cx="70" cy="50" rx="26" ry="24" fill="#FFD5B0"/>
      {/* Eyes */}
      <circle cx="59" cy="46" r="7" fill="white"/>
      <circle cx="59" cy="46" r="4" fill="#00838F"/>
      <circle cx="61" cy="44" r="1.5" fill="white"/>
      <circle cx="81" cy="46" r="7" fill="white"/>
      <circle cx="81" cy="46" r="4" fill="#00838F"/>
      <circle cx="83" cy="44" r="1.5" fill="white"/>
      <line x1="56" y1="40" x2="54" y2="37" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="59" y1="39" x2="59" y2="36" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="62" y1="40" x2="64" y2="37" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="78" y1="40" x2="76" y2="37" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="81" y1="39" x2="81" y2="36" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="84" y1="40" x2="86" y2="37" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round"/>
      <ellipse cx="49" cy="54" rx="7" ry="5" fill="#FF80AB" opacity="0.4"/>
      <ellipse cx="91" cy="54" rx="7" ry="5" fill="#FF80AB" opacity="0.4"/>
      <path d="M62,58 Q70,65 78,58" stroke="#C2185B" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Shell bra */}
      <ellipse cx="63" cy="78" rx="10" ry="7" fill="#FF7043"/>
      <ellipse cx="77" cy="78" rx="10" ry="7" fill="#FF7043"/>
      <line x1="58" y1="72" x2="68" y2="84" stroke="#BF360C" strokeWidth="1"/>
      <line x1="63" y1="71" x2="63" y2="85" stroke="#BF360C" strokeWidth="1"/>
      <line x1="68" y1="72" x2="58" y2="84" stroke="#BF360C" strokeWidth="1"/>
      <line x1="72" y1="72" x2="82" y2="84" stroke="#BF360C" strokeWidth="1"/>
      <line x1="77" y1="71" x2="77" y2="85" stroke="#BF360C" strokeWidth="1"/>
      <line x1="82" y1="72" x2="72" y2="84" stroke="#BF360C" strokeWidth="1"/>
      {/* Torso */}
      <ellipse cx="70" cy="92" rx="22" ry="12" fill="#FFD5B0"/>
      {/* Arms */}
      <ellipse cx="42" cy="84" rx="11" ry="7" fill="#FFD5B0" transform="rotate(-30 42 84)"/>
      <ellipse cx="98" cy="84" rx="11" ry="7" fill="#FFD5B0" transform="rotate(30 98 84)"/>
      {/* LONG IRIDESCENT TAIL — defining shape */}
      <path d="M48,100 Q40,128 42,148 Q55,162 70,155 Q85,162 98,148 Q100,128 92,100 Z" fill="#00BCD4"/>
      <path d="M50,102 Q44,128 46,146 Q58,158 70,152 Q82,158 94,146 Q96,128 90,102 Z" fill="#26C6DA"/>
      {/* Scale pattern */}
      <ellipse cx="58" cy="112" rx="8" ry="5" fill="#0097A7" opacity="0.5"/>
      <ellipse cx="74" cy="112" rx="8" ry="5" fill="#0097A7" opacity="0.5"/>
      <ellipse cx="66" cy="122" rx="8" ry="5" fill="#0097A7" opacity="0.5"/>
      <ellipse cx="52" cy="130" rx="7" ry="4" fill="#0097A7" opacity="0.4"/>
      <ellipse cx="78" cy="130" rx="7" ry="4" fill="#0097A7" opacity="0.4"/>
      {/* Fin */}
      <path d="M42,148 Q28,160 38,165 Q55,165 70,155" fill="#00838F"/>
      <path d="M98,148 Q112,160 102,165 Q85,165 70,155" fill="#00838F"/>
      <ellipse cx="70" cy="155" rx="10" ry="6" fill="#00ACC1"/>
    </svg>
  )
}

// ── MICKEY MOUSE CHARACTER — original round-ear mouse ───────────────────────
// Distinctive: TWO HUGE black circles for ears dominate the silhouette
export function MickeyMouseCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* HUGE round ears — the most distinctive shape */}
      <circle cx="34" cy="36" r="28" fill="#1a1a1a"/>
      <circle cx="106" cy="36" r="28" fill="#1a1a1a"/>
      {/* Party hat — sits between ears */}
      <polygon points="70,4 58,26 82,26" fill="#E53935"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <circle cx="63" cy="18" r="2" fill="#FFD700"/>
      <circle cx="74" cy="13" r="1.5" fill="white"/>
      {/* Head */}
      <circle cx="70" cy="66" r="36" fill="#1a1a1a"/>
      <circle cx="70" cy="70" r="30" fill="#E8C49A"/>
      {/* Eyes */}
      <circle cx="56" cy="64" r="10" fill="white"/>
      <circle cx="56" cy="66" r="6" fill="#1a1a1a"/>
      <circle cx="58" cy="63" r="2.5" fill="white"/>
      <circle cx="84" cy="64" r="10" fill="white"/>
      <circle cx="84" cy="66" r="6" fill="#1a1a1a"/>
      <circle cx="86" cy="63" r="2.5" fill="white"/>
      {/* Nose + smile */}
      <ellipse cx="70" cy="78" rx="10" ry="7" fill="#E8C49A" opacity="0.7"/>
      <ellipse cx="70" cy="76" rx="5" ry="4" fill="#1a1a1a"/>
      <path d="M60,84 Q70,92 80,84" stroke="#1a1a1a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Red polka-dot bow tie */}
      <ellipse cx="58" cy="100" rx="12" ry="8" fill="#E53935" transform="rotate(-20 58 100)"/>
      <ellipse cx="82" cy="100" rx="12" ry="8" fill="#E53935" transform="rotate(20 82 100)"/>
      <circle cx="70" cy="100" r="5" fill="#C62828"/>
      <circle cx="56" cy="96" r="2" fill="white" opacity="0.6"/>
      <circle cx="84" cy="96" r="2" fill="white" opacity="0.6"/>
      {/* Body */}
      <ellipse cx="70" cy="128" rx="28" ry="26" fill="#1a1a1a"/>
      <ellipse cx="70" cy="132" rx="18" ry="18" fill="#E53935"/>
      {/* White glove arms */}
      <ellipse cx="32" cy="118" rx="14" ry="10" fill="white" transform="rotate(-25 32 118)"/>
      <ellipse cx="108" cy="118" rx="14" ry="10" fill="white" transform="rotate(25 108 118)"/>
      <ellipse cx="22" cy="126" rx="11" ry="10" fill="white"/>
      <ellipse cx="118" cy="126" rx="11" ry="10" fill="white"/>
      {/* Legs */}
      <ellipse cx="56" cy="152" rx="12" ry="10" fill="#1a1a1a"/>
      <ellipse cx="84" cy="152" rx="12" ry="10" fill="#1a1a1a"/>
      <ellipse cx="52" cy="158" rx="16" ry="7" fill="#F5C542"/>
      <ellipse cx="88" cy="158" rx="16" ry="7" fill="#F5C542"/>
    </svg>
  )
}

// ── GIRAFFE (Safari) ──────────────────────────────────────────────────────────
// Distinctive: VERY LONG NECK takes up 60% of height, small head at top, spots
export function SafariCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat — perched on tiny head */}
      <polygon points="76,4 64,26 88,26" fill="#FF7043"/>
      <circle cx="76" cy="4" r="4" fill="#FFD700"/>
      {/* Ossicones (little horns) */}
      <rect x="64" y="24" width="5" height="12" rx="2" fill="#8D6E63"/>
      <circle cx="66" cy="24" r="4" fill="#A1887F"/>
      <rect x="78" y="22" width="5" height="12" rx="2" fill="#8D6E63"/>
      <circle cx="80" cy="22" r="4" fill="#A1887F"/>
      {/* Small head */}
      <ellipse cx="74" cy="38" rx="18" ry="16" fill="#F5C842"/>
      {/* Eyes on small head */}
      <circle cx="66" cy="35" r="5" fill="white"/>
      <circle cx="66" cy="36" r="3" fill="#4E342E"/>
      <circle cx="67" cy="34" r="1.2" fill="white"/>
      <circle cx="82" cy="35" r="5" fill="white"/>
      <circle cx="82" cy="36" r="3" fill="#4E342E"/>
      <circle cx="83" cy="34" r="1.2" fill="white"/>
      {/* Nostils + smile on snout */}
      <ellipse cx="74" cy="46" rx="9" ry="6" fill="#F9A825"/>
      <circle cx="71" cy="46" r="1.5" fill="#8D6E63"/>
      <circle cx="77" cy="46" r="1.5" fill="#8D6E63"/>
      <path d="M68,50 Q74,54 80,50" stroke="#8D6E63" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* LONG NECK — the defining feature */}
      <path d="M62,52 Q58,72 56,100 L84,100 Q86,72 86,52 Z" fill="#F5C842"/>
      {/* Neck spots */}
      <ellipse cx="64" cy="62" rx="5" ry="7" fill="#8D6E63" opacity="0.7"/>
      <ellipse cx="78" cy="70" rx="5" ry="7" fill="#8D6E63" opacity="0.7"/>
      <ellipse cx="62" cy="82" rx="4" ry="6" fill="#8D6E63" opacity="0.7"/>
      <ellipse cx="80" cy="88" rx="5" ry="6" fill="#8D6E63" opacity="0.7"/>
      {/* Body */}
      <ellipse cx="68" cy="128" rx="38" ry="26" fill="#F5C842"/>
      {/* Body spots */}
      <ellipse cx="50" cy="120" rx="9" ry="10" fill="#8D6E63" opacity="0.7"/>
      <ellipse cx="82" cy="116" rx="8" ry="9" fill="#8D6E63" opacity="0.7"/>
      <ellipse cx="56" cy="136" rx="7" ry="8" fill="#8D6E63" opacity="0.6"/>
      <ellipse cx="80" cy="134" rx="8" ry="7" fill="#8D6E63" opacity="0.6"/>
      {/* Legs */}
      <rect x="40" y="148" width="12" height="14" rx="5" fill="#F9A825"/>
      <rect x="57" y="150" width="12" height="12" rx="5" fill="#F9A825"/>
      <rect x="75" y="150" width="12" height="12" rx="5" fill="#F9A825"/>
      <rect x="92" y="148" width="12" height="14" rx="5" fill="#F9A825"/>
      {/* Tail */}
      <path d="M104,130 Q118,122 114,112" stroke="#F9A825" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <ellipse cx="114" cy="110" rx="5" ry="6" fill="#8D6E63"/>
    </svg>
  )
}

// ── POKEMON-INSPIRED — round yellow electric creature ────────────────────────
// Distinctive: round yellow body, PINK electric cheeks, pointed ears
export function PokemonCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="70,4 54,30 86,30" fill="#FF7043"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <circle cx="62" cy="18" r="2" fill="#FFD700"/>
      {/* Pointed ears */}
      <polygon points="44,26 36,52 60,52" fill="#F5C542"/>
      <polygon points="48,30 40,50 58,50" fill="#E65100" opacity="0.6"/>
      <polygon points="96,26 80,52 104,52" fill="#F5C542"/>
      <polygon points="92,30 82,50 100,50" fill="#E65100" opacity="0.6"/>
      {/* Large round head — VERY round */}
      <circle cx="70" cy="62" r="36" fill="#F5C542"/>
      {/* PINK electric cheeks — signature */}
      <circle cx="46" cy="72" r="12" fill="#FF8FAB" opacity="0.9"/>
      <circle cx="94" cy="72" r="12" fill="#FF8FAB" opacity="0.9"/>
      {/* Eyes */}
      <circle cx="57" cy="56" r="9" fill="#1a1a1a"/>
      <circle cx="59" cy="54" r="3" fill="white"/>
      <circle cx="83" cy="56" r="9" fill="#1a1a1a"/>
      <circle cx="85" cy="54" r="3" fill="white"/>
      {/* Nose */}
      <circle cx="70" cy="68" r="2" fill="#C8961E"/>
      {/* Smile */}
      <path d="M60,74 Q70,84 80,74" stroke="#C8961E" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Small red patches */}
      <ellipse cx="52" cy="68" rx="4" ry="3" fill="#FF5722" opacity="0.5"/>
      <ellipse cx="88" cy="68" rx="4" ry="3" fill="#FF5722" opacity="0.5"/>
      {/* Round body */}
      <ellipse cx="70" cy="126" rx="32" ry="28" fill="#F5C542"/>
      {/* Belly stripe */}
      <ellipse cx="70" cy="120" rx="20" ry="14" fill="#8D6E13" opacity="0.3"/>
      {/* Arms */}
      <ellipse cx="34" cy="114" rx="12" ry="10" fill="#F5C542" transform="rotate(-20 34 114)"/>
      <ellipse cx="106" cy="114" rx="12" ry="10" fill="#F5C542" transform="rotate(20 106 114)"/>
      {/* Lightning tail in background */}
      <polygon points="108,88 120,108 112,106 124,130 108,108 116,110 108,88" fill="#F5C542" stroke="#FBC02D" strokeWidth="1.5"/>
      {/* Legs */}
      <ellipse cx="56" cy="150" rx="14" ry="10" fill="#F5C542"/>
      <ellipse cx="84" cy="150" rx="14" ry="10" fill="#F5C542"/>
    </svg>
  )
}

// ── CONSTRUCTION WORKER ───────────────────────────────────────────────────────
// Distinctive: GIANT yellow hard hat + orange safety vest
export function ConstructionCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* GIANT HARD HAT — the dominant shape */}
      <ellipse cx="70" cy="40" rx="46" ry="12" fill="#F9A825"/>
      <path d="M24,40 Q24,18 70,14 Q116,18 116,40 Z" fill="#F9A825"/>
      <ellipse cx="70" cy="14" rx="28" ry="10" fill="#FFC107"/>
      {/* Party hat spike on top of hard hat */}
      <polygon points="70,4 62,18 78,18" fill="#FF5722"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      {/* Hard hat brim shadow */}
      <ellipse cx="70" cy="40" rx="46" ry="8" fill="#E65100" opacity="0.25"/>
      {/* Face under hard hat */}
      <ellipse cx="70" cy="62" rx="26" ry="24" fill="#FFD5B0"/>
      {/* Eyes */}
      <circle cx="59" cy="58" r="7" fill="white"/>
      <circle cx="59" cy="58" r="4" fill="#5D4037"/>
      <circle cx="61" cy="56" r="1.5" fill="white"/>
      <circle cx="81" cy="58" r="7" fill="white"/>
      <circle cx="81" cy="58" r="4" fill="#5D4037"/>
      <circle cx="83" cy="56" r="1.5" fill="white"/>
      <ellipse cx="50" cy="65" rx="6" ry="4" fill="#FF8A65" opacity="0.4"/>
      <ellipse cx="90" cy="65" rx="6" ry="4" fill="#FF8A65" opacity="0.4"/>
      <path d="M62,70 Q70,76 78,70" stroke="#8D4E2A" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Neck */}
      <rect x="62" y="82" width="16" height="12" rx="5" fill="#FFD5B0"/>
      {/* Orange safety vest */}
      <ellipse cx="70" cy="108" rx="32" ry="34" fill="#FF6F00"/>
      <ellipse cx="70" cy="112" rx="20" ry="26" fill="#FF8F00"/>
      {/* Reflective stripes */}
      <rect x="38" y="102" width="64" height="5" rx="2" fill="#FFD700" opacity="0.8"/>
      <rect x="38" y="116" width="64" height="5" rx="2" fill="#FFD700" opacity="0.8"/>
      {/* Pocket */}
      <rect x="60" y="108" width="20" height="14" rx="3" fill="#E65100"/>
      {/* Tools on belt */}
      <rect x="38" y="128" width="64" height="8" rx="3" fill="#5D4037"/>
      <rect x="46" y="124" width="8" height="12" rx="2" fill="#9E9E9E"/>
      <rect x="86" y="124" width="8" height="12" rx="2" fill="#FFD700"/>
      {/* Wrench in hand */}
      <ellipse cx="108" cy="100" rx="10" ry="8" fill="#FFD5B0" transform="rotate(30 108 100)"/>
      <line x1="114" y1="92" x2="130" y2="72" stroke="#9E9E9E" strokeWidth="5" strokeLinecap="round"/>
      <ellipse cx="130" cy="70" rx="6" ry="5" fill="#757575"/>
      <ellipse cx="130" cy="74" rx="6" ry="5" fill="#757575"/>
      {/* Other arm */}
      <ellipse cx="32" cy="100" rx="10" ry="8" fill="#FFD5B0" transform="rotate(-30 32 100)"/>
      {/* Boots */}
      <ellipse cx="56" cy="152" rx="16" ry="10" fill="#5D4037"/>
      <ellipse cx="84" cy="152" rx="16" ry="10" fill="#5D4037"/>
      <ellipse cx="50" cy="157" rx="18" ry="7" fill="#4E342E"/>
      <ellipse cx="90" cy="157" rx="18" ry="7" fill="#4E342E"/>
    </svg>
  )
}

// ── PUPPY ─────────────────────────────────────────────────────────────────────
// Distinctive: HUGE floppy ears hang below head, excited pose
export function PuppyCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="70,4 54,32 86,32" fill="#FF8FAB"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <circle cx="62" cy="20" r="2" fill="#FFD700"/>
      <circle cx="75" cy="13" r="1.5" fill="#FFD700"/>
      {/* HUGE floppy ears hanging down — defining feature */}
      <ellipse cx="36" cy="68" rx="18" ry="32" fill="#A0522D" transform="rotate(8 36 68)"/>
      <ellipse cx="36" cy="68" rx="12" ry="24" fill="#8B6352" transform="rotate(8 36 68)"/>
      <ellipse cx="104" cy="68" rx="18" ry="32" fill="#A0522D" transform="rotate(-8 104 68)"/>
      <ellipse cx="104" cy="68" rx="12" ry="24" fill="#8B6352" transform="rotate(-8 104 68)"/>
      {/* Head */}
      <ellipse cx="70" cy="52" rx="28" ry="26" fill="#CD853F"/>
      {/* Big snout */}
      <ellipse cx="70" cy="66" rx="18" ry="14" fill="#DEB887"/>
      {/* Nose */}
      <ellipse cx="70" cy="58" rx="8" ry="6" fill="#2d2d2d"/>
      <ellipse cx="67" cy="57" rx="2.5" ry="2" fill="white" opacity="0.5"/>
      {/* Eyes — big and expressive */}
      <circle cx="55" cy="48" r="10" fill="white"/>
      <circle cx="55" cy="50" r="6" fill="#5D4037"/>
      <circle cx="57" cy="47" r="2.5" fill="white"/>
      <circle cx="85" cy="48" r="10" fill="white"/>
      <circle cx="85" cy="50" r="6" fill="#5D4037"/>
      <circle cx="87" cy="47" r="2.5" fill="white"/>
      {/* Mouth + tongue */}
      <path d="M60,70 Q70,80 80,70" stroke="#A0522D" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <ellipse cx="70" cy="77" rx="8" ry="7" fill="#FF8FAB"/>
      <ellipse cx="70" cy="80" rx="5" ry="5" fill="#FF69B4"/>
      {/* Spots on head */}
      <ellipse cx="52" cy="44" rx="7" ry="6" fill="#8B6352" opacity="0.5"/>
      {/* Body */}
      <ellipse cx="70" cy="120" rx="30" ry="30" fill="#CD853F"/>
      <ellipse cx="70" cy="124" rx="18" ry="20" fill="#DEB887"/>
      {/* Body spots */}
      <ellipse cx="88" cy="112" rx="9" ry="10" fill="#8B6352" opacity="0.5"/>
      {/* Arms / paws */}
      <ellipse cx="36" cy="110" rx="12" ry="10" fill="#CD853F" transform="rotate(-15 36 110)"/>
      <ellipse cx="104" cy="110" rx="12" ry="10" fill="#CD853F" transform="rotate(15 104 110)"/>
      <ellipse cx="26" cy="118" rx="11" ry="10" fill="#DEB887"/>
      <ellipse cx="114" cy="118" rx="11" ry="10" fill="#DEB887"/>
      {/* Paw toes */}
      <circle cx="22" cy="115" r="3" fill="#CD853F"/>
      <circle cx="26" cy="112" r="3" fill="#CD853F"/>
      <circle cx="30" cy="115" r="3" fill="#CD853F"/>
      {/* Legs */}
      <ellipse cx="54" cy="148" rx="14" ry="11" fill="#CD853F"/>
      <ellipse cx="86" cy="148" rx="14" ry="11" fill="#CD853F"/>
      {/* Wagging tail */}
      <path d="M98,132 Q128,116 122,98 Q116,84 106,96" stroke="#CD853F" strokeWidth="12" fill="none" strokeLinecap="round"/>
      <path d="M98,132 Q128,116 122,98 Q116,84 106,96" stroke="#DEB887" strokeWidth="6" fill="none" strokeLinecap="round"/>
    </svg>
  )
}

// ── COW (Farm) ────────────────────────────────────────────────────────────────
// Distinctive: big round spotted body, large MUZZLE/snout, prominent horns
export function FarmCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="70,4 54,30 86,30" fill="#FF5252"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <circle cx="62" cy="18" r="2" fill="#FFD700"/>
      {/* Horns */}
      <path d="M48,36 Q38,20 44,14 Q50,22 52,36" fill="#A1887F"/>
      <path d="M92,36 Q102,20 96,14 Q90,22 88,36" fill="#A1887F"/>
      {/* Ears */}
      <ellipse cx="36" cy="48" rx="14" ry="12" fill="#ffccbc"/>
      <ellipse cx="36" cy="48" rx="9" ry="8" fill="#FF8A80"/>
      <ellipse cx="104" cy="48" rx="14" ry="12" fill="#ffccbc"/>
      <ellipse cx="104" cy="48" rx="9" ry="8" fill="#FF8A80"/>
      {/* Big round head */}
      <ellipse cx="70" cy="56" rx="32" ry="28" fill="white"/>
      {/* Black patch over eye */}
      <ellipse cx="56" cy="48" rx="18" ry="16" fill="#1a1a1a"/>
      {/* Eyes */}
      <circle cx="56" cy="50" r="9" fill="white"/>
      <circle cx="56" cy="50" r="5" fill="#2d2d2d"/>
      <circle cx="58" cy="48" r="2" fill="white"/>
      <circle cx="84" cy="50" r="9" fill="white"/>
      <circle cx="84" cy="50" r="5" fill="#2d2d2d"/>
      <circle cx="86" cy="48" r="2" fill="white"/>
      {/* BIG PINK MUZZLE — distinctive cow feature */}
      <ellipse cx="70" cy="70" rx="22" ry="18" fill="#FFCCBC"/>
      <circle cx="63" cy="68" r="5" fill="#FFAB91"/>
      <circle cx="77" cy="68" r="5" fill="#FFAB91"/>
      <path d="M60,77 Q70,83 80,77" stroke="#FF7043" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Cowbell */}
      <rect x="60" y="82" width="20" height="12" rx="4" fill="#FFD700"/>
      <ellipse cx="70" cy="94" rx="5" ry="4" fill="#F9A825"/>
      <circle cx="70" cy="97" r="3" fill="#FBC02D"/>
      {/* LARGE ROUND BODY with spots */}
      <ellipse cx="70" cy="128" rx="40" ry="32" fill="white"/>
      {/* Black spots — irregular blobs */}
      <ellipse cx="48" cy="116" rx="14" ry="12" fill="#1a1a1a" transform="rotate(20 48 116)"/>
      <ellipse cx="90" cy="112" rx="12" ry="10" fill="#1a1a1a" transform="rotate(-15 90 112)"/>
      <ellipse cx="80" cy="138" rx="10" ry="9" fill="#1a1a1a" transform="rotate(10 80 138)"/>
      <ellipse cx="52" cy="136" rx="8" ry="9" fill="#1a1a1a" transform="rotate(-20 52 136)"/>
      {/* Pink udder */}
      <ellipse cx="70" cy="156" rx="22" ry="10" fill="#FF8A80"/>
      <circle cx="60" cy="160" r="4" fill="#FF7474"/>
      <circle cx="70" cy="162" r="4" fill="#FF7474"/>
      <circle cx="80" cy="160" r="4" fill="#FF7474"/>
      {/* Legs */}
      <rect x="44" y="148" width="14" height="14" rx="6" fill="white"/>
      <rect x="82" y="148" width="14" height="14" rx="6" fill="white"/>
      {/* Hooves */}
      <rect x="43" y="158" width="16" height="6" rx="3" fill="#4E342E"/>
      <rect x="81" y="158" width="16" height="6" rx="3" fill="#4E342E"/>
    </svg>
  )
}

// ── CLOWN (Carnival) ──────────────────────────────────────────────────────────
// Distinctive: HUGE rainbow pom-pom hair, massive ruffle collar, red nose
export function CarnivalCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* MASSIVE rainbow hair — pom-poms exploding out to sides */}
      <circle cx="18" cy="48" r="18" fill="#E53935"/>
      <circle cx="36" cy="28" r="16" fill="#FF9800"/>
      <circle cx="60" cy="18" r="14" fill="#FFEB3B"/>
      <circle cx="80" cy="18" r="14" fill="#4CAF50"/>
      <circle cx="104" cy="28" r="16" fill="#2196F3"/>
      <circle cx="122" cy="48" r="18" fill="#9C27B0"/>
      {/* Party hat on top */}
      <polygon points="70,4 58,26 82,26" fill="#E91E63"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <circle cx="63" cy="17" r="2" fill="#FFD700"/>
      <circle cx="74" cy="11" r="1.5" fill="white"/>
      {/* White face */}
      <ellipse cx="70" cy="58" rx="28" ry="26" fill="white"/>
      {/* Big painted eyes */}
      <ellipse cx="56" cy="52" rx="12" ry="10" fill="#2196F3" opacity="0.4"/>
      <ellipse cx="84" cy="52" rx="12" ry="10" fill="#2196F3" opacity="0.4"/>
      <circle cx="56" cy="52" r="7" fill="white"/>
      <circle cx="56" cy="52" r="4" fill="#1565C0"/>
      <circle cx="58" cy="50" r="1.5" fill="white"/>
      <circle cx="84" cy="52" r="7" fill="white"/>
      <circle cx="84" cy="52" r="4" fill="#1565C0"/>
      <circle cx="86" cy="50" r="1.5" fill="white"/>
      {/* Painted eyebrows */}
      <path d="M48,44 Q56,40 64,44" stroke="#1565C0" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M76,44 Q84,40 92,44" stroke="#1565C0" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* BIG RED NOSE — signature clown feature */}
      <circle cx="70" cy="66" r="9" fill="#E53935"/>
      <circle cx="67" cy="63" r="3" fill="#EF9A9A" opacity="0.6"/>
      {/* Wide painted smile */}
      <path d="M50,74 Q70,92 90,74" stroke="#E53935" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M50,74 Q70,92 90,74" stroke="#E53935" strokeWidth="1" fill="#FFCDD2" opacity="0.6"/>
      {/* HUGE ruffle collar */}
      <ellipse cx="70" cy="96" rx="48" ry="14" fill="#E53935"/>
      <ellipse cx="40" cy="92" rx="16" ry="12" fill="#FF9800"/>
      <ellipse cx="70" cy="88" rx="16" ry="12" fill="#FFEB3B"/>
      <ellipse cx="100" cy="92" rx="16" ry="12" fill="#4CAF50"/>
      <ellipse cx="55" cy="98" rx="14" ry="11" fill="#9C27B0"/>
      <ellipse cx="85" cy="98" rx="14" ry="11" fill="#2196F3"/>
      {/* Striped body underneath */}
      <ellipse cx="70" cy="128" rx="28" ry="26" fill="#FFD7E8"/>
      <rect x="42" y="108" width="8" height="46" rx="2" fill="#E53935" opacity="0.3"/>
      <rect x="58" y="108" width="8" height="46" rx="2" fill="#FF9800" opacity="0.3"/>
      <rect x="74" y="108" width="8" height="46" rx="2" fill="#4CAF50" opacity="0.3"/>
      <rect x="90" y="108" width="8" height="46" rx="2" fill="#2196F3" opacity="0.3"/>
      {/* Arms */}
      <ellipse cx="30" cy="114" rx="14" ry="10" fill="#FFD5B0" transform="rotate(-20 30 114)"/>
      <ellipse cx="110" cy="114" rx="14" ry="10" fill="#FFD5B0" transform="rotate(20 110 114)"/>
      {/* Big shoes */}
      <ellipse cx="50" cy="158" rx="22" ry="9" fill="#E53935"/>
      <ellipse cx="90" cy="158" rx="22" ry="9" fill="#4CAF50"/>
    </svg>
  )
}

// ── FOX (Woodland) ────────────────────────────────────────────────────────────
// Distinctive: LARGE pointed ears + massive bushy tail filling right side
export function WoodlandCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* HUGE BUSHY TAIL — fills the right half, defining silhouette */}
      <path d="M88,140 Q138,118 132,72 Q128,48 112,56 Q122,72 118,98 Q114,124 88,140 Z" fill="#FF7043"/>
      <path d="M90,138 Q132,118 126,76 Q123,56 114,62 Q120,76 116,100 Q112,124 90,138 Z" fill="#FFAB91"/>
      {/* Party hat between ears */}
      <polygon points="70,4 58,28 82,28" fill="#9C27B0"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <circle cx="63" cy="17" r="2" fill="#FFD700"/>
      {/* LARGE POINTED EARS */}
      <polygon points="42,42 26,6 66,38" fill="#FF7043"/>
      <polygon points="45,40 32,12 62,38" fill="#FF8A65"/>
      <polygon points="98,42 114,6 74,38" fill="#FF7043"/>
      <polygon points="95,40 108,12 78,38" fill="#FF8A65"/>
      {/* Head — triangular/pointed face */}
      <ellipse cx="70" cy="58" rx="28" ry="24" fill="#FF7043"/>
      {/* White cheeks/muzzle */}
      <ellipse cx="70" cy="68" rx="20" ry="16" fill="#FFCCBC"/>
      {/* Eyes — green fox eyes */}
      <circle cx="56" cy="54" r="8" fill="white"/>
      <circle cx="56" cy="54" r="5" fill="#2E7D32"/>
      <circle cx="58" cy="52" r="2" fill="white"/>
      <ellipse cx="56" cy="54" rx="2" ry="5" fill="#1B5E20"/>
      <circle cx="84" cy="54" r="8" fill="white"/>
      <circle cx="84" cy="54" r="5" fill="#2E7D32"/>
      <circle cx="86" cy="52" r="2" fill="white"/>
      <ellipse cx="84" cy="54" rx="2" ry="5" fill="#1B5E20"/>
      {/* Nose */}
      <ellipse cx="70" cy="64" rx="5" ry="4" fill="#4E342E"/>
      {/* Smile */}
      <path d="M62,70 Q70,76 78,70" stroke="#BF360C" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* White chest patch */}
      <ellipse cx="66" cy="100" rx="18" ry="24" fill="#FFCCBC"/>
      {/* Body */}
      <ellipse cx="66" cy="114" rx="28" ry="30" fill="#FF7043"/>
      {/* Front paws */}
      <ellipse cx="36" cy="108" rx="12" ry="9" fill="#FF7043" transform="rotate(-15 36 108)"/>
      <ellipse cx="26" cy="116" rx="10" ry="9" fill="#FF8A65"/>
      {/* Leaf in paw */}
      <ellipse cx="22" cy="112" rx="6" ry="9" fill="#66BB6A" transform="rotate(-30 22 112)"/>
      <line x1="22" y1="103" x2="22" y2="121" stroke="#388E3C" strokeWidth="1.5"/>
      {/* Legs */}
      <ellipse cx="52" cy="150" rx="14" ry="10" fill="#FF7043"/>
      <ellipse cx="78" cy="150" rx="14" ry="10" fill="#FF7043"/>
    </svg>
  )
}

// ── GLOW PARTY — neon creature (NOT humanoid) ────────────────────────────────
// Distinctive: star/spiky shape, neon gradient body, glowing eyes, antennas
export function GlowPartyCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="glowBody" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#CE93D8"/>
          <stop offset="100%" stopColor="#7B1FA2"/>
        </radialGradient>
        <radialGradient id="glowEye" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#18FFFF"/>
          <stop offset="100%" stopColor="#00BCD4"/>
        </radialGradient>
      </defs>
      {/* Antennas */}
      <line x1="55" y1="40" x2="42" y2="10" stroke="#E040FB" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="42" cy="10" r="6" fill="#E040FB"/>
      <circle cx="42" cy="10" r="3" fill="#F8BBD0"/>
      <line x1="85" y1="40" x2="98" y2="10" stroke="#40C4FF" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="98" cy="10" r="6" fill="#40C4FF"/>
      <circle cx="98" cy="10" r="3" fill="#E3F2FD"/>
      {/* Party hat */}
      <polygon points="70,14 60,36 80,36" fill="#E040FB"/>
      <circle cx="70" cy="14" r="4" fill="#FFD700"/>
      {/* STAR-SHAPED SPIKY HEAD — not round, not human */}
      <polygon points="70,36 80,54 100,50 86,66 94,86 70,76 46,86 54,66 40,50 60,54" fill="url(#glowBody)"/>
      {/* Glow rings */}
      <circle cx="70" cy="60" r="28" fill="none" stroke="#E040FB" strokeWidth="3" opacity="0.4"/>
      <circle cx="70" cy="60" r="22" fill="none" stroke="#40C4FF" strokeWidth="2" opacity="0.3"/>
      {/* GLOWING EYES — the most distinctive feature */}
      <circle cx="58" cy="56" r="12" fill="url(#glowEye)" opacity="0.9"/>
      <circle cx="58" cy="56" r="7" fill="#E3F2FD"/>
      <circle cx="58" cy="56" r="4" fill="#0097A7"/>
      <circle cx="60" cy="54" r="2" fill="white"/>
      <circle cx="58" cy="56" r="12" fill="none" stroke="#18FFFF" strokeWidth="2" opacity="0.6"/>
      <circle cx="82" cy="56" r="12" fill="url(#glowEye)" opacity="0.9"/>
      <circle cx="82" cy="56" r="7" fill="#E3F2FD"/>
      <circle cx="82" cy="56" r="4" fill="#0097A7"/>
      <circle cx="84" cy="54" r="2" fill="white"/>
      <circle cx="82" cy="56" r="12" fill="none" stroke="#18FFFF" strokeWidth="2" opacity="0.6"/>
      {/* Smile — neon */}
      <path d="M58,70 Q70,80 82,70" stroke="#18FFFF" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Body — star/blob shape */}
      <polygon points="70,84 84,100 104,98 92,114 100,132 70,122 40,132 48,114 36,98 56,100" fill="url(#glowBody)"/>
      {/* Sparkles all over */}
      <text x="22" y="100" fontSize="12" fill="#FFD700">✦</text>
      <text x="108" y="94" fontSize="10" fill="#40C4FF">✦</text>
      <text x="30" y="130" fontSize="8" fill="#E040FB">✦</text>
      <text x="112" y="126" fontSize="10" fill="#FFD700">✦</text>
      <text x="62" y="148" fontSize="8" fill="#40C4FF">✦</text>
      {/* Arms */}
      <ellipse cx="28" cy="112" rx="12" ry="8" fill="#AB47BC" transform="rotate(-20 28 112)"/>
      <ellipse cx="112" cy="112" rx="12" ry="8" fill="#AB47BC" transform="rotate(20 112 112)"/>
      {/* Bottom points of star-body as legs */}
      <ellipse cx="55" cy="150" rx="10" ry="8" fill="#7B1FA2"/>
      <ellipse cx="85" cy="150" rx="10" ry="8" fill="#7B1FA2"/>
    </svg>
  )
}

// ── RACING DRIVER ─────────────────────────────────────────────────────────────
// Distinctive: ENORMOUS helmet (takes up 55% of height), tiny body below
export function RacingCharacter() {
  // ACTUAL RACE CAR — front-facing view, Cars movie style
  // Headlight eyes, grill smile, party hat on roof, number on hood, big wheels
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat on roof */}
      <polygon points="70,4 58,26 82,26" fill="#FFD700"/>
      <polygon points="70,4 58,26 82,26" fill="url(#carHatStripe)" opacity="0.5"/>
      <circle cx="70" cy="4" r="4" fill="#E53935"/>
      <ellipse cx="70" cy="26" rx="12" ry="3" fill="#FFC107"/>

      {/* Rear spoiler — wide wing across top */}
      <rect x="14" y="30" width="112" height="8" rx="4" fill="#B71C1C"/>
      <rect x="22" y="30" width="8" height="18" rx="2" fill="#B71C1C"/>
      <rect x="110" y="30" width="8" height="18" rx="2" fill="#B71C1C"/>

      {/* Car roof — curved top */}
      <path d="M30,48 Q40,34 70,32 Q100,34 110,48 Z" fill="#E53935"/>

      {/* WINDSHIELD — big blue-tinted */}
      <path d="M32,50 Q42,40 70,38 Q98,40 108,50 L104,68 Q70,72 36,68 Z" fill="#64B5F6" opacity="0.85"/>
      {/* Windshield reflection */}
      <path d="M38,52 Q70,46 102,52" stroke="white" strokeWidth="2" fill="none" opacity="0.4" strokeLinecap="round"/>

      {/* Main car body */}
      <rect x="10" y="68" width="120" height="56" rx="12" fill="#E53935"/>

      {/* Racing stripes down the hood */}
      <rect x="60" y="68" width="8" height="56" rx="2" fill="#FFD700" opacity="0.9"/>
      <rect x="72" y="68" width="8" height="56" rx="2" fill="#FFD700" opacity="0.9"/>

      {/* Racing number on hood */}
      <circle cx="70" cy="90" r="16" fill="#1a1a1a" opacity="0.15"/>
      <text x="63" y="97" fontSize="20" fontWeight="900" fill="white" fontFamily="Arial Black, sans-serif">1</text>

      {/* HEADLIGHT EYES — round, bright, Cars-style */}
      <ellipse cx="36" cy="80" rx="16" ry="14" fill="#FFF9C4"/>
      <ellipse cx="36" cy="80" rx="12" ry="10" fill="#FFEE58"/>
      <ellipse cx="36" cy="80" rx="7" ry="7" fill="#F9A825"/>
      <circle cx="36" cy="80" r="4" fill="#1a1a1a"/>
      <circle cx="34" cy="78" r="1.5" fill="white"/>
      {/* Headlight frame */}
      <ellipse cx="36" cy="80" rx="16" ry="14" fill="none" stroke="#B71C1C" strokeWidth="3"/>

      <ellipse cx="104" cy="80" rx="16" ry="14" fill="#FFF9C4"/>
      <ellipse cx="104" cy="80" rx="12" ry="10" fill="#FFEE58"/>
      <ellipse cx="104" cy="80" rx="7" ry="7" fill="#F9A825"/>
      <circle cx="104" cy="80" r="4" fill="#1a1a1a"/>
      <circle cx="102" cy="78" r="1.5" fill="white"/>
      <ellipse cx="104" cy="80" rx="16" ry="14" fill="none" stroke="#B71C1C" strokeWidth="3"/>

      {/* GRILL SMILE — toothy grin */}
      <path d="M28,108 Q70,120 112,108" stroke="#1a1a1a" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* Grill teeth */}
      <line x1="40" y1="109" x2="40" y2="116" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="52" y1="112" x2="52" y2="118" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="64" y1="114" x2="64" y2="120" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="76" y1="114" x2="76" y2="120" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="88" y1="112" x2="88" y2="118" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="109" x2="100" y2="116" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round"/>

      {/* Front bumper */}
      <rect x="14" y="118" width="112" height="10" rx="5" fill="#B71C1C"/>

      {/* BIG WHEELS — corner circles, defining car silhouette */}
      <circle cx="32" cy="138" r="20" fill="#1a1a1a"/>
      <circle cx="32" cy="138" r="14" fill="#424242"/>
      <circle cx="32" cy="138" r="7" fill="#9E9E9E"/>
      {/* Wheel spokes */}
      <line x1="32" y1="124" x2="32" y2="152" stroke="#616161" strokeWidth="3"/>
      <line x1="18" y1="138" x2="46" y2="138" stroke="#616161" strokeWidth="3"/>
      <line x1="22" y1="128" x2="42" y2="148" stroke="#616161" strokeWidth="2"/>
      <line x1="42" y1="128" x2="22" y2="148" stroke="#616161" strokeWidth="2"/>

      <circle cx="108" cy="138" r="20" fill="#1a1a1a"/>
      <circle cx="108" cy="138" r="14" fill="#424242"/>
      <circle cx="108" cy="138" r="7" fill="#9E9E9E"/>
      <line x1="108" y1="124" x2="108" y2="152" stroke="#616161" strokeWidth="3"/>
      <line x1="94" y1="138" x2="122" y2="138" stroke="#616161" strokeWidth="3"/>
      <line x1="98" y1="128" x2="118" y2="148" stroke="#616161" strokeWidth="2"/>
      <line x1="118" y1="128" x2="98" y2="148" stroke="#616161" strokeWidth="2"/>

      {/* Ground shadow */}
      <ellipse cx="70" cy="158" rx="58" ry="5" fill="#1a1a1a" opacity="0.12"/>

      <defs>
        <pattern id="carHatStripe" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="3" height="6" fill="white"/>
        </pattern>
      </defs>
    </svg>
  )
}

// ── NINJA ─────────────────────────────────────────────────────────────────────
// Distinctive: slim dark silhouette, WIDE stance, only eyes visible, weapons
export function NinjaCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat — small, blends into dark */}
      <polygon points="70,4 60,24 80,24" fill="#7B1FA2"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      {/* Headband */}
      <rect x="42" y="38" width="56" height="10" rx="5" fill="#1a1a1a"/>
      <circle cx="70" cy="43" r="7" fill="#E53935"/>
      <line x1="70" y1="36" x2="70" y2="50" stroke="#C62828" strokeWidth="1.5"/>
      <line x1="63" y1="43" x2="77" y2="43" stroke="#C62828" strokeWidth="1.5"/>
      {/* Head — masked, only eye strip visible */}
      <ellipse cx="70" cy="58" rx="28" ry="26" fill="#212121"/>
      {/* EYE STRIP — only visible feature */}
      <rect x="44" y="50" width="52" height="16" rx="4" fill="#37474F"/>
      {/* Eyes in strip — narrow, intense */}
      <ellipse cx="58" cy="58" rx="8" ry="6" fill="white"/>
      <ellipse cx="58" cy="58" rx="5" ry="4" fill="#1a1a1a"/>
      <circle cx="60" cy="57" r="1.5" fill="white"/>
      <ellipse cx="82" cy="58" rx="8" ry="6" fill="white"/>
      <ellipse cx="82" cy="58" rx="5" ry="4" fill="#1a1a1a"/>
      <circle cx="84" cy="57" r="1.5" fill="white"/>
      {/* Mouth wrap wrinkle */}
      <path d="M50,68 Q70,72 90,68" stroke="#2d2d2d" strokeWidth="2" fill="none"/>
      {/* Ninja gi — slim vertical body */}
      <rect x="52" y="82" width="36" height="54" rx="8" fill="#212121"/>
      {/* Belt — white */}
      <rect x="50" y="106" width="40" height="8" rx="3" fill="white"/>
      {/* Gi lapels */}
      <polygon points="70,82 58,96 66,96" fill="#2d2d2d"/>
      <polygon points="70,82 82,96 74,96" fill="#2d2d2d"/>
      {/* WIDE ARMS — combat stance */}
      <rect x="18" y="86" width="36" height="12" rx="6" fill="#212121" transform="rotate(15 18 86)"/>
      <rect x="86" y="86" width="36" height="12" rx="6" fill="#212121" transform="rotate(-15 86 86)"/>
      {/* Throwing star in one hand */}
      <polygon points="16,112 20,104 24,112 32,108 24,116 20,124 16,116 8,112" fill="#9E9E9E"/>
      {/* Katana in other hand */}
      <rect x="102" y="80" width="5" height="48" rx="2" fill="#9E9E9E"/>
      <rect x="100" y="80" width="9" height="8" rx="2" fill="#5D4037"/>
      <rect x="102" y="76" width="5" height="10" rx="1" fill="#FFD700"/>
      {/* WIDE LEGS — stance */}
      <rect x="36" y="134" width="20" height="30" rx="8" fill="#212121" transform="rotate(-8 36 134)"/>
      <rect x="84" y="134" width="20" height="30" rx="8" fill="#212121" transform="rotate(8 84 134)"/>
      {/* Tabi boots (split toe) */}
      <ellipse cx="40" cy="158" rx="14" ry="7" fill="#1a1a1a"/>
      <ellipse cx="100" cy="158" rx="14" ry="7" fill="#1a1a1a"/>
    </svg>
  )
}

// ── FLAMINGO (Tropical) ───────────────────────────────────────────────────────
// Distinctive: S-SHAPED LONG NECK, tiny head, large body, stick legs — pure bird silhouette
export function TropicalCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat — tiny on tiny head */}
      <polygon points="38,4 28,24 48,24" fill="#FF4081"/>
      <circle cx="38" cy="4" r="4" fill="#FFD700"/>
      <circle cx="31" cy="16" r="2" fill="#FFD700"/>
      {/* TINY HEAD — sits at top left */}
      <ellipse cx="38" cy="34" rx="14" ry="13" fill="#FF80AB"/>
      {/* Eye */}
      <circle cx="32" cy="31" r="4" fill="#1a1a1a"/>
      <circle cx="31" cy="30" r="1.5" fill="white"/>
      {/* DISTINCTIVE HOOKED BEAK */}
      <path d="M26,36 Q16,38 18,44 Q26,46 34,40" fill="#FF8C00"/>
      <path d="M18,44 Q16,48 20,50 Q26,48 34,42" fill="#E65100"/>
      {/* LONG S-SHAPED NECK — the defining silhouette */}
      <path d="M38,46 Q44,65 58,78 Q72,90 80,108" stroke="#FF80AB" strokeWidth="22" fill="none" strokeLinecap="round"/>
      <path d="M38,46 Q44,65 58,78 Q72,90 80,108" stroke="#FFCDD2" strokeWidth="12" fill="none" strokeLinecap="round"/>
      {/* LARGE ROUND FLUFFY BODY */}
      <ellipse cx="82" cy="128" rx="38" ry="30" fill="#FF80AB"/>
      <ellipse cx="82" cy="124" rx="28" ry="22" fill="#FFB3C6"/>
      {/* Feather texture */}
      <ellipse cx="64" cy="120" rx="12" ry="8" fill="#FF80AB" transform="rotate(-20 64 120)"/>
      <ellipse cx="80" cy="112" rx="12" ry="8" fill="#FF80AB" transform="rotate(10 80 112)"/>
      <ellipse cx="98" cy="118" rx="12" ry="8" fill="#FF80AB" transform="rotate(25 98 118)"/>
      <ellipse cx="70" cy="136" rx="14" ry="8" fill="#FF80AB" transform="rotate(-10 70 136)"/>
      <ellipse cx="96" cy="134" rx="12" ry="8" fill="#FF80AB" transform="rotate(15 96 134)"/>
      {/* Wing detail */}
      <path d="M56,120 Q45,108 50,96 Q60,100 62,118" fill="#FF4081" opacity="0.6"/>
      {/* STICK LEGS — one straight, one raised/bent */}
      <line x1="74" y1="156" x2="70" y2="158" stroke="#FF8C00" strokeWidth="5" strokeLinecap="round"/>
      <line x1="70" y1="158" x2="62" y2="157" stroke="#FF8C00" strokeWidth="5" strokeLinecap="round"/>
      {/* Raised leg */}
      <line x1="90" y1="156" x2="102" y2="146" stroke="#FF8C00" strokeWidth="5" strokeLinecap="round"/>
      <line x1="102" y1="146" x2="112" y2="150" stroke="#FF8C00" strokeWidth="5" strokeLinecap="round"/>
      {/* Tropical leaves */}
      <path d="M108,128 Q128,110 132,90 Q116,96 108,128" fill="#66BB6A"/>
      <path d="M112,132 Q136,122 136,100 Q120,110 112,132" fill="#388E3C" opacity="0.7"/>
    </svg>
  )
}

// ── OCTOPUS (Ocean) ───────────────────────────────────────────────────────────
// Distinctive: DOME HEAD, TENTACLES RADIATING DOWNWARD — clearly not humanoid
export function OceanCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat on dome */}
      <polygon points="70,4 58,28 82,28" fill="#FF7043"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <circle cx="62" cy="17" r="2" fill="#FFD700"/>
      <circle cx="76" cy="11" r="1.5" fill="#FFD700"/>
      {/* LARGE DOME HEAD — takes up top 45% */}
      <ellipse cx="70" cy="58" rx="44" ry="42" fill="#26C6DA"/>
      <ellipse cx="70" cy="52" rx="38" ry="34" fill="#4DD0E1"/>
      {/* BIG EXPRESSIVE EYES on dome */}
      <circle cx="52" cy="50" r="14" fill="white"/>
      <circle cx="52" cy="50" r="9" fill="#0097A7"/>
      <circle cx="52" cy="50" r="5" fill="#004D40"/>
      <circle cx="55" cy="47" r="2.5" fill="white"/>
      <circle cx="88" cy="50" r="14" fill="white"/>
      <circle cx="88" cy="50" r="9" fill="#0097A7"/>
      <circle cx="88" cy="50" r="5" fill="#004D40"/>
      <circle cx="91" cy="47" r="2.5" fill="white"/>
      {/* Smile on dome */}
      <path d="M55,66 Q70,76 85,66" stroke="#00838F" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* Rosy cheeks */}
      <ellipse cx="38" cy="60" rx="9" ry="7" fill="#FF8FAB" opacity="0.5"/>
      <ellipse cx="102" cy="60" rx="9" ry="7" fill="#FF8FAB" opacity="0.5"/>
      {/* TENTACLES — curling outward and downward, the main body feature */}
      {/* Left outer tentacle */}
      <path d="M30,88 Q10,110 14,138 Q20,152 28,148 Q32,130 28,108 Q32,96 38,90" fill="#26C6DA" stroke="#0097A7" strokeWidth="1"/>
      {/* Left inner tentacle */}
      <path d="M46,94 Q34,118 38,148 Q44,160 52,156 Q54,136 50,112 Q50,100 54,96" fill="#26C6DA" stroke="#0097A7" strokeWidth="1"/>
      {/* Center-left tentacle */}
      <path d="M60,96 Q56,122 60,150 Q64,162 70,160 Q74,148 72,122 Q70,106 68,96" fill="#4DD0E1" stroke="#0097A7" strokeWidth="1"/>
      {/* Center-right tentacle */}
      <path d="M80,96 Q82,122 80,150 Q76,162 70,160 Q66,148 68,122 Q70,106 72,96" fill="#4DD0E1" stroke="#0097A7" strokeWidth="1"/>
      {/* Right inner tentacle */}
      <path d="M94,94 Q106,118 102,148 Q96,160 88,156 Q86,136 90,112 Q90,100 86,96" fill="#26C6DA" stroke="#0097A7" strokeWidth="1"/>
      {/* Right outer tentacle */}
      <path d="M110,88 Q130,110 126,138 Q120,152 112,148 Q108,130 112,108 Q108,96 102,90" fill="#26C6DA" stroke="#0097A7" strokeWidth="1"/>
      {/* Suction cups on tentacles */}
      <circle cx="14" cy="126" r="3" fill="#80DEEA"/>
      <circle cx="18" cy="140" r="2.5" fill="#80DEEA"/>
      <circle cx="38" cy="128" r="3" fill="#80DEEA"/>
      <circle cx="42" cy="144" r="2.5" fill="#80DEEA"/>
      <circle cx="60" cy="130" r="3" fill="#80DEEA"/>
      <circle cx="62" cy="148" r="2.5" fill="#80DEEA"/>
      <circle cx="80" cy="130" r="3" fill="#80DEEA"/>
      <circle cx="78" cy="148" r="2.5" fill="#80DEEA"/>
      <circle cx="100" cy="128" r="3" fill="#80DEEA"/>
      <circle cx="96" cy="144" r="2.5" fill="#80DEEA"/>
      <circle cx="122" cy="126" r="3" fill="#80DEEA"/>
      <circle cx="118" cy="140" r="2.5" fill="#80DEEA"/>
      {/* Treasure chest near tentacle */}
      <rect x="100" y="148" width="30" height="18" rx="3" fill="#8D6E63"/>
      <rect x="100" y="148" width="30" height="9" rx="3" fill="#5D4037"/>
      <rect x="112" y="150" width="8" height="14" rx="2" fill="#FFD700"/>
      <circle cx="116" cy="156" r="2.5" fill="#F57F17"/>
    </svg>
  )
}

// ── FAIRY (Fairy Forest) ──────────────────────────────────────────────────────
// Distinctive: LARGE GOSSAMER WINGS spread wide, tiny delicate body at center
export function FairyForestCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* LARGE WINGS — the dominant silhouette feature */}
      {/* Upper left wing */}
      <ellipse cx="32" cy="68" rx="28" ry="20" fill="#A5D6A7" opacity="0.7" transform="rotate(-35 32 68)"/>
      <ellipse cx="32" cy="68" rx="24" ry="16" fill="#E8F5E9" opacity="0.5" transform="rotate(-35 32 68)"/>
      {/* Wing vein */}
      <path d="M54,82 Q36,70 16,56" stroke="#81C784" strokeWidth="1" fill="none" opacity="0.8"/>
      <path d="M54,82 Q30,75 18,70" stroke="#81C784" strokeWidth="0.8" fill="none" opacity="0.6"/>
      {/* Lower left wing */}
      <ellipse cx="36" cy="100" rx="22" ry="14" fill="#C8E6C9" opacity="0.7" transform="rotate(20 36 100)"/>
      <ellipse cx="36" cy="100" rx="18" ry="10" fill="#F1F8E9" opacity="0.5" transform="rotate(20 36 100)"/>
      {/* Upper right wing */}
      <ellipse cx="108" cy="68" rx="28" ry="20" fill="#A5D6A7" opacity="0.7" transform="rotate(35 108 68)"/>
      <ellipse cx="108" cy="68" rx="24" ry="16" fill="#E8F5E9" opacity="0.5" transform="rotate(35 108 68)"/>
      {/* Wing vein */}
      <path d="M86,82 Q104,70 124,56" stroke="#81C784" strokeWidth="1" fill="none" opacity="0.8"/>
      {/* Lower right wing */}
      <ellipse cx="104" cy="100" rx="22" ry="14" fill="#C8E6C9" opacity="0.7" transform="rotate(-20 104 100)"/>
      {/* Party hat */}
      <polygon points="70,10 60,32 80,32" fill="#E91E63"/>
      <circle cx="70" cy="10" r="4" fill="#FFD700"/>
      <circle cx="63" cy="22" r="2" fill="#FFD700"/>
      {/* Flower crown */}
      <circle cx="54" cy="40" r="6" fill="#FF80AB"/>
      <circle cx="60" cy="36" r="6" fill="#FFCA28"/>
      <circle cx="66" cy="34" r="6" fill="#FF80AB"/>
      <circle cx="72" cy="34" r="6" fill="#FFE0B2"/>
      <circle cx="78" cy="36" r="6" fill="#80DEEA"/>
      <circle cx="84" cy="40" r="6" fill="#FF80AB"/>
      {/* TINY HEAD */}
      <ellipse cx="70" cy="52" rx="18" ry="16" fill="#FFE0CC"/>
      {/* Pointy elf ears */}
      <polygon points="50,48 44,40 52,56" fill="#FFD5B0"/>
      <polygon points="90,48 96,40 88,56" fill="#FFD5B0"/>
      {/* Eyes */}
      <circle cx="63" cy="50" r="5" fill="white"/>
      <circle cx="63" cy="50" r="3" fill="#2E7D32"/>
      <circle cx="64" cy="49" r="1.2" fill="white"/>
      <circle cx="77" cy="50" r="5" fill="white"/>
      <circle cx="77" cy="50" r="3" fill="#2E7D32"/>
      <circle cx="78" cy="49" r="1.2" fill="white"/>
      <line x1="61" y1="46" x2="59" y2="44" stroke="#1a1a1a" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="63" y1="45" x2="63" y2="43" stroke="#1a1a1a" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="65" y1="46" x2="67" y2="44" stroke="#1a1a1a" strokeWidth="1.2" strokeLinecap="round"/>
      <ellipse cx="58" cy="54" rx="5" ry="4" fill="#FF8FAB" opacity="0.4"/>
      <ellipse cx="82" cy="54" rx="5" ry="4" fill="#FF8FAB" opacity="0.4"/>
      <path d="M63,57 Q70,62 77,57" stroke="#C2185B" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* TINY body — green dress */}
      <ellipse cx="70" cy="78" rx="16" ry="20" fill="#388E3C"/>
      {/* Dress details */}
      <ellipse cx="70" cy="90" rx="12" ry="8" fill="#2E7D32"/>
      <ellipse cx="70" cy="72" rx="10" ry="5" fill="#43A047"/>
      {/* TINY arms */}
      <ellipse cx="50" cy="76" rx="8" ry="5" fill="#FFD5B0" transform="rotate(-30 50 76)"/>
      <ellipse cx="90" cy="76" rx="8" ry="5" fill="#FFD5B0" transform="rotate(30 90 76)"/>
      {/* Wand */}
      <line x1="94" y1="70" x2="116" y2="46" stroke="#9C27B0" strokeWidth="2.5" strokeLinecap="round"/>
      <polygon points="116,40 119,48 127,48 121,53 123,61 116,56 109,61 111,53 105,48 113,48" fill="#FFD700"/>
      <circle cx="116" cy="46" r="4" fill="#E040FB" opacity="0.7"/>
      {/* Bare tiny feet */}
      <ellipse cx="62" cy="96" rx="7" ry="5" fill="#FFD5B0"/>
      <ellipse cx="78" cy="96" rx="7" ry="5" fill="#FFD5B0"/>
      {/* Sparkle trail */}
      <circle cx="120" cy="56" r="2" fill="#FFD700"/>
      <circle cx="114" cy="64" r="1.5" fill="#E040FB"/>
      <circle cx="122" cy="66" r="1" fill="#FFD700"/>
    </svg>
  )
}

// ── SCIENTIST ─────────────────────────────────────────────────────────────────
// Distinctive: HUGE safety goggles frame + wild hair, lab coat, glowing beaker
export function ScienceCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="70,4 54,30 86,30" fill="#1565C0"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <circle cx="62" cy="17" r="2" fill="#FFD700"/>
      <circle cx="76" cy="11" r="1.5" fill="#FFD700"/>
      {/* WILD MESSY HAIR — sticking out in all directions */}
      <ellipse cx="38" cy="40" rx="14" ry="10" fill="#FF7043" transform="rotate(-30 38 40)"/>
      <ellipse cx="25" cy="52" rx="10" ry="14" fill="#FF7043" transform="rotate(-15 25 52)"/>
      <ellipse cx="102" cy="40" rx="14" ry="10" fill="#FF7043" transform="rotate(30 102 40)"/>
      <ellipse cx="115" cy="52" rx="10" ry="14" fill="#FF7043" transform="rotate(15 115 52)"/>
      <ellipse cx="70" cy="34" rx="26" ry="10" fill="#FF7043"/>
      {/* Head */}
      <ellipse cx="70" cy="56" rx="28" ry="26" fill="#FFD5B0"/>
      {/* HUGE SAFETY GOGGLES — the key feature */}
      <rect x="36" y="44" width="68" height="24" rx="4" fill="#1a1a1a"/>
      <circle cx="56" cy="56" r="16" fill="#37474F"/>
      <circle cx="84" cy="56" r="16" fill="#37474F"/>
      {/* Bridge */}
      <rect x="68" y="52" width="4" height="8" rx="2" fill="#1a1a1a"/>
      {/* Lens */}
      <circle cx="56" cy="56" r="12" fill="#B3E5FC" opacity="0.8"/>
      <circle cx="84" cy="56" r="12" fill="#B3E5FC" opacity="0.8"/>
      {/* Eyes through goggles */}
      <circle cx="56" cy="56" r="7" fill="white"/>
      <circle cx="56" cy="56" r="4" fill="#1565C0"/>
      <circle cx="58" cy="54" r="1.5" fill="white"/>
      <circle cx="84" cy="56" r="7" fill="white"/>
      <circle cx="84" cy="56" r="4" fill="#1565C0"/>
      <circle cx="86" cy="54" r="1.5" fill="white"/>
      {/* Goggle straps */}
      <path d="M36,50 Q24,50 24,56 Q24,62 36,62" stroke="#1a1a1a" strokeWidth="3" fill="none"/>
      <path d="M104,50 Q116,50 116,56 Q116,62 104,62" stroke="#1a1a1a" strokeWidth="3" fill="none"/>
      {/* Nose + mouth below goggles */}
      <ellipse cx="70" cy="70" rx="6" ry="4" fill="#FFBB98"/>
      <path d="M62,76 Q70,82 78,76" stroke="#8D4E2A" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* White lab coat — wide */}
      <rect x="30" y="86" width="80" height="68" rx="10" fill="white"/>
      {/* Coat collar */}
      <polygon points="70,86 54,100 62,100" fill="#E0E0E0"/>
      <polygon points="70,86 86,100 78,100" fill="#E0E0E0"/>
      {/* Buttons */}
      <circle cx="70" cy="108" r="3" fill="#BDBDBD"/>
      <circle cx="70" cy="120" r="3" fill="#BDBDBD"/>
      <circle cx="70" cy="132" r="3" fill="#BDBDBD"/>
      {/* Chest pocket with pens */}
      <rect x="80" y="92" width="16" height="14" rx="2" fill="#E0E0E0"/>
      <rect x="82" y="88" width="4" height="12" rx="1" fill="#1565C0"/>
      <rect x="88" y="88" width="4" height="12" rx="1" fill="#E53935"/>
      <rect x="94" y="90" width="3" height="10" rx="1" fill="#2E7D32"/>
      {/* Arms */}
      <rect x="18" y="88" width="16" height="46" rx="7" fill="white"/>
      <rect x="106" y="88" width="16" height="46" rx="7" fill="white"/>
      {/* GLOWING BEAKER with bubbles */}
      <rect x="8" y="116" width="18" height="24" rx="4" fill="#E8F5E9"/>
      <rect x="8" y="116" width="18" height="14" rx="3" fill="#69F0AE" opacity="0.7"/>
      <line x1="4" y1="116" x2="22" y2="116" stroke="#4E342E" strokeWidth="2"/>
      <circle cx="14" cy="112" r="2" fill="#69F0AE"/>
      <circle cx="20" cy="108" r="1.5" fill="#69F0AE"/>
      <circle cx="10" cy="106" r="1" fill="#69F0AE"/>
      {/* Glow rings around beaker */}
      <rect x="6" y="114" width="22" height="28" rx="5" fill="none" stroke="#69F0AE" strokeWidth="1.5" opacity="0.4"/>
      {/* Legs */}
      <ellipse cx="52" cy="152" rx="14" ry="10" fill="white"/>
      <ellipse cx="88" cy="152" rx="14" ry="10" fill="white"/>
    </svg>
  )
}

// ── GAMING ────────────────────────────────────────────────────────────────────
// Distinctive: LARGE game controller in foreground, kid peeking behind it
export function GamingCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="70,4 58,26 82,26" fill="#7C4DFF"/>
      <circle cx="70" cy="4" r="4" fill="#FFD700"/>
      <circle cx="62" cy="17" r="2" fill="#FFD700"/>
      {/* PIXEL-BLOCK hair — blocky squares */}
      <rect x="38" y="32" width="12" height="12" fill="#1565C0"/>
      <rect x="50" y="28" width="12" height="16" fill="#1565C0"/>
      <rect x="62" y="26" width="16" height="14" fill="#1565C0"/>
      <rect x="78" y="28" width="12" height="16" fill="#1565C0"/>
      <rect x="90" y="32" width="12" height="12" fill="#1565C0"/>
      {/* Head */}
      <ellipse cx="70" cy="58" rx="28" ry="26" fill="#FFD5B0"/>
      {/* Concentrated eyes behind glasses */}
      <rect x="42" y="48" width="22" height="16" rx="5" fill="none" stroke="#1a1a1a" strokeWidth="2.5"/>
      <rect x="76" y="48" width="22" height="16" rx="5" fill="none" stroke="#1a1a1a" strokeWidth="2.5"/>
      <line x1="64" y1="56" x2="76" y2="56" stroke="#1a1a1a" strokeWidth="2"/>
      <circle cx="53" cy="56" r="5" fill="white"/>
      <circle cx="53" cy="56" r="3" fill="#1565C0"/>
      <circle cx="54" cy="55" r="1.2" fill="white"/>
      <circle cx="87" cy="56" r="5" fill="white"/>
      <circle cx="87" cy="56" r="3" fill="#1565C0"/>
      <circle cx="88" cy="55" r="1.2" fill="white"/>
      <path d="M60,70 Q70,76 80,70" stroke="#8D4E2A" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* "PLAYER 1" shirt */}
      <ellipse cx="70" cy="102" rx="28" ry="24" fill="#7C4DFF"/>
      <rect x="46" y="96" width="48" height="24" rx="4" fill="#651FFF"/>
      <text x="48" y="108" fontSize="7" fontWeight="bold" fill="white" fontFamily="monospace">PLAYER 1</text>
      {/* Arms reaching forward holding controller */}
      <rect x="24" y="96" width="26" height="12" rx="6" fill="#FFD5B0" transform="rotate(10 24 96)"/>
      <rect x="90" y="96" width="26" height="12" rx="6" fill="#FFD5B0" transform="rotate(-10 116 96)"/>
      {/* LARGE GAME CONTROLLER — main visual element */}
      <rect x="22" y="110" width="96" height="50" rx="18" fill="#212121"/>
      {/* D-pad */}
      <rect x="38" y="122" width="20" height="8" rx="2" fill="#424242"/>
      <rect x="44" y="116" width="8" height="20" rx="2" fill="#424242"/>
      {/* Buttons ABXY */}
      <circle cx="92" cy="126" r="6" fill="#E53935"/>
      <circle cx="104" cy="126" r="6" fill="#2196F3"/>
      <circle cx="92" cy="138" r="6" fill="#FFC107"/>
      <circle cx="104" cy="138" r="6" fill="#4CAF50"/>
      <text x="89" y="129" fontSize="7" fill="white" fontWeight="bold">A</text>
      <text x="101" y="129" fontSize="7" fill="white" fontWeight="bold">B</text>
      <text x="89" y="141" fontSize="7" fill="white" fontWeight="bold">X</text>
      <text x="101" y="141" fontSize="7" fill="white" fontWeight="bold">Y</text>
      {/* Start/select */}
      <rect x="60" y="128" width="10" height="5" rx="2" fill="#424242"/>
      <rect x="70" y="128" width="10" height="5" rx="2" fill="#424242"/>
      {/* Joystick bumps */}
      <circle cx="50" cy="152" r="8" fill="#37474F"/>
      <circle cx="50" cy="152" r="5" fill="#616161"/>
      <circle cx="90" cy="152" r="8" fill="#37474F"/>
      <circle cx="90" cy="152" r="5" fill="#616161"/>
    </svg>
  )
}

// ── SPORTS / SOCCER ──────────────────────────────────────────────────────────
// Distinctive: active KICKING POSE, big soccer ball, arms spread in celebration
export function SportsCharacter() {
  return (
    <svg width="140" height="160" viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Party hat */}
      <polygon points="66,4 52,28 80,28" fill="#E53935"/>
      <circle cx="66" cy="4" r="4" fill="#FFD700"/>
      <circle cx="58" cy="18" r="2" fill="#FFD700"/>
      {/* Head */}
      <ellipse cx="66" cy="46" rx="26" ry="24" fill="#FFD5B0"/>
      {/* Eyes — wide excited expression */}
      <circle cx="56" cy="42" r="8" fill="white"/>
      <circle cx="56" cy="42" r="5" fill="#5D4037"/>
      <circle cx="58" cy="40" r="2" fill="white"/>
      <circle cx="76" cy="42" r="8" fill="white"/>
      <circle cx="76" cy="42" r="5" fill="#5D4037"/>
      <circle cx="78" cy="40" r="2" fill="white"/>
      <ellipse cx="46" cy="48" rx="7" ry="5" fill="#FF8A65" opacity="0.4"/>
      <ellipse cx="86" cy="48" rx="7" ry="5" fill="#FF8A65" opacity="0.4"/>
      {/* Big excited smile */}
      <path d="M54,56 Q66,68 78,56" stroke="#8D4E2A" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M54,56 Q66,68 78,56" fill="#FF8A65" opacity="0.2"/>
      {/* Jersey */}
      <ellipse cx="66" cy="96" rx="28" ry="30" fill="#1565C0"/>
      <ellipse cx="66" cy="88" rx="16" ry="10" fill="#0D47A1"/>
      {/* Jersey number */}
      <text x="59" y="104" fontSize="18" fontWeight="bold" fill="white" fontFamily="sans-serif">1</text>
      {/* RAISED ARM — celebration */}
      <rect x="18" y="70" width="34" height="12" rx="6" fill="#FFD5B0" transform="rotate(-40 18 70)"/>
      {/* Other arm out */}
      <rect x="88" y="72" width="36" height="12" rx="6" fill="#FFD5B0" transform="rotate(20 88 72)"/>
      {/* Body lower */}
      <rect x="44" y="112" width="44" height="28" rx="6" fill="#1565C0"/>
      {/* KICKING LEG — extended forward */}
      <rect x="56" y="138" width="16" height="28" rx="7" fill="#1565C0" transform="rotate(-5 56 138)"/>
      <ellipse cx="60" cy="157" rx="18" ry="8" fill="#1a1a1a"/>
      {/* Other leg — planted */}
      <rect x="68" y="136" width="16" height="30" rx="7" fill="#1565C0" transform="rotate(30 84 136)"/>
      <ellipse cx="90" cy="157" rx="16" ry="7" fill="#1a1a1a"/>
      {/* BIG SOCCER BALL — prominent */}
      <circle cx="108" cy="136" r="26" fill="white" stroke="#1a1a1a" strokeWidth="1.5"/>
      {/* Hexagon patches */}
      <polygon points="108,116 116,121 116,131 108,136 100,131 100,121" fill="#1a1a1a"/>
      <polygon points="108,136 116,141 114,151 106,153 100,147 102,137" fill="#1a1a1a" opacity="0.8"/>
      <polygon points="92,124 100,121 100,131 94,136 86,131 86,121" fill="#1a1a1a" opacity="0.8"/>
      <polygon points="124,124 128,131 124,138 116,138 112,131 116,124" fill="#1a1a1a" opacity="0.8"/>
    </svg>
  )
}
