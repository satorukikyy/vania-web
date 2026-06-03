'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches
    if (isTouch) return
    const handler = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: 'linear-gradient(160deg, #FFF5F7 0%, #FFE4EC 45%, #FFD6E4 100%)' }}
    >
      {/* Parallax blobs */}
      <motion.div className="absolute rounded-full blur-3xl pointer-events-none"
        style={{ width: 500, height: 500, background: 'rgba(255,77,141,0.10)', top: '0%', left: '-8%' }}
        animate={{ x: mousePos.x * -28, y: mousePos.y * -18 }}
        transition={{ type: 'spring', stiffness: 25, damping: 20 }}
      />
      <motion.div className="absolute rounded-full blur-3xl pointer-events-none"
        style={{ width: 380, height: 380, background: 'rgba(233,30,140,0.07)', bottom: '5%', right: '-5%' }}
        animate={{ x: mousePos.x * 20, y: mousePos.y * 14 }}
        transition={{ type: 'spring', stiffness: 25, damping: 20 }}
      />

      {/* Floating decorative hearts */}
      {[
        { emoji: '🩷', left: '8%', top: '18%', delay: 0 },
        { emoji: '✨', left: '88%', top: '22%', delay: 0.8 },
        { emoji: '🌸', left: '5%', top: '65%', delay: 1.4 },
        { emoji: '💕', left: '90%', top: '60%', delay: 0.4 },
        { emoji: '🩷', left: '50%', top: '8%', delay: 1.1 },
      ].map((h, i) => (
        <motion.span
          key={i}
          className="absolute text-xl select-none pointer-events-none"
          style={{ left: h.left, top: h.top, opacity: 0.18 }}
          animate={{ y: [0, -22, 0], rotate: [-8, 8, -8] }}
          transition={{ duration: 4 + i * 0.4, repeat: Infinity, delay: h.delay }}
        >
          {h.emoji}
        </motion.span>
      ))}

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8"
          style={{ background: 'rgba(255,77,141,0.08)', color: '#E91E8C', border: '1px solid rgba(255,77,141,0.18)' }}
        >
          <span>Depok</span>
          <span className="opacity-30 tracking-widest">· · ·</span>
          <span>🩷</span>
          <span className="opacity-30 tracking-widest">· · ·</span>
          <span>Brebes</span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 65 }}
          className="text-5xl sm:text-6xl md:text-7xl font-semibold leading-tight mb-5"
          style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}
        >
          Hai, Vanya.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38 }}
          className="text-base md:text-lg font-medium mb-6 max-w-md leading-relaxed"
          style={{ color: '#8B3252', opacity: 0.82 }}
        >
          Adit bikin ini khusus buat kamu. Karena beberapa hal lebih gampang diungkapin lewat sesuatu yang bisa kamu buka kapan saja.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52 }}
          className="flex items-center gap-5 mb-14"
        >
          {[
            { value: '314 km', label: 'jarak kita' },
            { value: '🩷', label: '' },
            { value: 'Apr 2025', label: 'awal cerita' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-bold text-base md:text-lg" style={{ color: s.label ? '#E91E8C' : undefined, fontSize: s.label === '' ? 22 : undefined }}>
                {s.value}
              </p>
              {s.label && <p className="text-xs font-medium mt-0.5" style={{ color: '#C2185B', opacity: 0.55 }}>{s.label}</p>}
            </div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-col items-center gap-1.5"
        >
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            style={{ color: '#FFB7C5', fontSize: 20 }}
          >
            ↓
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
