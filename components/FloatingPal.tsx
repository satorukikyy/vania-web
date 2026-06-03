'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const messages = [
  'Hai! Semoga harimu menyenangkan 🩷',
  '314 km terasa dekat kalau sama kamu.',
  'Jangan lupa minum air ya.',
  'Vanya, kamu keren banget hari ini.',
  'Sabar, sebentar lagi ketemu.',
  'Adit lagi mikirin kamu nih.',
  'Ini website dibuat penuh sayang.',
  'Udah makan? Jangan skip makan.',
]

function VanyaChar() {
  return (
    <svg width="60" height="80" className="sm:w-[68px] sm:h-[90px]" viewBox="-34 -52 68 90" style={{ overflow: 'visible' }}>
      {/* Shadow */}
      <ellipse cx="0" cy="37" rx="16" ry="4" fill="rgba(0,0,0,0.07)" />

      {/* Hair back */}
      <ellipse cx="0" cy="-26" rx="17" ry="16" fill="#4A3520" />

      {/* Body / dress */}
      <path d="M -11 -2 Q -14 16 -9 28 L 9 28 Q 14 16 11 -2 Q 5 -5 0 -5 Q -5 -5 -11 -2 Z" fill="#FF4D8D" />

      {/* Skirt flare */}
      <path d="M -13 12 Q -18 26 -10 28 Q 0 30 10 28 Q 18 26 13 12 Z" fill="#FFB7C5" />

      {/* Head */}
      <circle cx="0" cy="-22" r="15" fill="#FDBCB4" />

      {/* Hair front bang */}
      <path d="M -17,-26 Q -16,-42 0,-40 Q 16,-42 17,-26 L 14,-22 Q 7,-34 0,-34 Q -7,-34 -14,-22 Z" fill="#4A3520" />

      {/* Side hair strands */}
      <path d="M -16,-28 Q -21,-18 -19,-8" fill="none" stroke="#4A3520" strokeWidth="5" strokeLinecap="round" />
      <path d="M 16,-28 Q 21,-18 19,-8" fill="none" stroke="#4A3520" strokeWidth="5" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="-7" cy="-19" rx="4" ry="2.5" fill="#FFB7C5" opacity="0.7" />
      <ellipse cx="7" cy="-19" rx="4" ry="2.5" fill="#FFB7C5" opacity="0.7" />

      {/* Eyes */}
      <ellipse cx="-5" cy="-23" rx="3" ry="3.5" fill="#2C1A0E" />
      <ellipse cx="5" cy="-23" rx="3" ry="3.5" fill="#2C1A0E" />
      <circle cx="-4" cy="-25" r="1.1" fill="white" />
      <circle cx="6" cy="-25" r="1.1" fill="white" />
      {/* lower eyelash */}
      <path d="M -7,-20 Q -5,-18 -3,-20" fill="none" stroke="#2C1A0E" strokeWidth="0.8" opacity="0.5" />
      <path d="M 3,-20 Q 5,-18 7,-20" fill="none" stroke="#2C1A0E" strokeWidth="0.8" opacity="0.5" />

      {/* Smile */}
      <path d="M -3.5,-16 Q 0,-13 3.5,-16" fill="none" stroke="#C2185B" strokeWidth="1.5" strokeLinecap="round" />

      {/* Left arm — waving */}
      <motion.g
        style={{ transformOrigin: '-11px -2px' }}
        animate={{ rotate: [0, -30, 0, -25, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1, ease: 'easeInOut' }}
      >
        <path d="M -11,-2 Q -20,-8 -24,-14" fill="none" stroke="#FDBCB4" strokeWidth="6" strokeLinecap="round" />
        <circle cx="-24" cy="-14" r="4.5" fill="#FDBCB4" />
      </motion.g>

      {/* Right arm */}
      <path d="M 11,-2 Q 20,-8 24,-14" fill="none" stroke="#FDBCB4" strokeWidth="6" strokeLinecap="round" />
      <circle cx="24" cy="-14" r="4.5" fill="#FDBCB4" />

      {/* Legs */}
      <rect x="-8" y="26" width="6.5" height="11" rx="3" fill="#FDBCB4" />
      <rect x="1.5" y="26" width="6.5" height="11" rx="3" fill="#FDBCB4" />

      {/* Shoes */}
      <ellipse cx="-4.5" cy="37" rx="5.5" ry="2.5" fill="#2C1A0E" />
      <ellipse cx="4.5" cy="37" rx="5.5" ry="2.5" fill="#2C1A0E" />

      {/* Heart accessory in hair */}
      <text x="10" y="-36" fontSize="8" fill="#FF4D8D">🩷</text>
    </svg>
  )
}

export default function FloatingPal() {
  const [open, setOpen] = useState(false)
  const [msgIdx, setMsgIdx] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 4000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return
    const t = setInterval(() => setMsgIdx(i => (i + 1) % messages.length), 4500)
    return () => clearInterval(t)
  }, [open])

  return (
    <div className="fixed bottom-4 right-3 sm:bottom-5 sm:right-4 z-40 flex flex-col items-end gap-2 select-none" style={{ scale: 'var(--pal-scale, 1)' }}>
      {/* Speech bubble */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="glass-card rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 max-w-[155px] sm:max-w-[175px] relative"
            style={{ boxShadow: '0 4px 20px rgba(255,77,141,0.18)' }}
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={msgIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="text-xs font-medium text-right leading-relaxed"
                style={{ color: '#C2185B' }}
              >
                {messages[msgIdx]}
              </motion.p>
            </AnimatePresence>
            {/* Tail */}
            <div style={{
              position: 'absolute', right: 22, bottom: -7,
              width: 0, height: 0,
              borderLeft: '7px solid transparent',
              borderRight: '7px solid transparent',
              borderTop: '7px solid rgba(255,255,255,0.85)',
            }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Character button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="relative cursor-pointer"
        style={{ background: 'none', border: 'none', padding: 0 }}
        aria-label="Toggle messages"
      >
        {/* Base bubble */}
        <div
          className="absolute bottom-0 left-1/2 rounded-full"
          style={{
            width: 56, height: 56,
            transform: 'translateX(-50%)',
            background: 'linear-gradient(135deg, #FFE4EC, #FFB7C5)',
            boxShadow: '0 4px 20px rgba(255,77,141,0.25)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <VanyaChar />
        </div>
      </motion.button>
    </div>
  )
}
