'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: 'linear-gradient(160deg, #FFF5F7 0%, #FFE4EC 45%, #FFD6E4 100%)' }}
    >
      {/* Soft blobs */}
      <motion.div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{ width: 500, height: 500, background: 'rgba(255,77,141,0.12)', top: '5%', left: '-5%' }}
        animate={{ x: mousePos.x * -25, y: mousePos.y * -15 }}
        transition={{ type: 'spring', stiffness: 25, damping: 20 }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{ width: 350, height: 350, background: 'rgba(233,30,140,0.08)', bottom: '10%', right: '-5%' }}
        animate={{ x: mousePos.x * 18, y: mousePos.y * 12 }}
        transition={{ type: 'spring', stiffness: 25, damping: 20 }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl w-full">
        {/* Route badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8"
          style={{ background: 'rgba(255,77,141,0.1)', color: '#E91E8C', border: '1px solid rgba(255,77,141,0.2)' }}
        >
          <span>Depok</span>
          <span className="opacity-30 tracking-widest">· · ·</span>
          <span>🩷</span>
          <span className="opacity-30 tracking-widest">· · ·</span>
          <span>Brebes</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, type: 'spring', stiffness: 70 }}
          className="text-5xl md:text-7xl font-semibold mb-5 leading-tight"
          style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}
        >
          Hai, Vanya.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-base md:text-lg font-medium mb-10 max-w-md leading-relaxed"
          style={{ color: '#8B3252', opacity: 0.85 }}
        >
          Rizky bikin ini khusus buat kamu. Karena beberapa hal lebih gampang diungkapin lewat sesuatu yang bisa kamu buka kapan saja.
        </motion.p>

        {/* Map card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 55 }}
          className="glass-card rounded-2xl p-6 md:p-8 w-full max-w-xl"
          style={{ boxShadow: '0 8px 40px rgba(255,77,141,0.15)' }}
        >
          <MapSVG />
          <div className="flex items-center justify-center gap-6 mt-5 pt-4 border-t border-pink-100">
            <div className="text-center">
              <p className="text-xs font-semibold" style={{ color: '#E91E8C' }}>Depok</p>
              <p className="text-xs font-medium mt-0.5" style={{ color: '#C2185B', opacity: 0.6 }}>Rizky</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-xl font-bold" style={{ color: '#E91E8C' }}>314 km</p>
              <p className="text-xs font-medium mt-0.5" style={{ color: '#C2185B', opacity: 0.55 }}>yang terasa dekat</p>
            </div>
            <div className="text-center">
              <p className="text-xs font-semibold" style={{ color: '#E91E8C' }}>Brebes</p>
              <p className="text-xs font-medium mt-0.5" style={{ color: '#C2185B', opacity: 0.6 }}>Vanya</p>
            </div>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="flex flex-col items-center gap-1.5 mt-12"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            style={{ color: '#FFB7C5', fontSize: 18 }}
          >
            ↓
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function MapSVG() {
  return (
    <svg viewBox="0 0 500 180" className="w-full h-auto" style={{ maxHeight: 160 }}>
      {/* Java island simplified */}
      <path
        d="M 25 115 Q 80 85 145 95 Q 205 105 265 90 Q 325 75 385 85 Q 435 92 475 80 Q 482 82 484 88 Q 486 108 470 112 Q 430 118 380 112 Q 320 106 260 120 Q 200 135 140 126 Q 78 118 25 128 Z"
        fill="rgba(255,183,197,0.35)"
        stroke="rgba(255,77,141,0.35)"
        strokeWidth="1"
      />

      {/* Depok pulse */}
      <circle cx="162" cy="104" r="14" fill="rgba(255,77,141,0.12)" />
      <circle cx="162" cy="104" r="7" fill="#FF4D8D" />
      <circle cx="162" cy="104" r="3" fill="white" />

      {/* Brebes pulse */}
      <circle cx="334" cy="92" r="14" fill="rgba(233,30,140,0.12)" />
      <circle cx="334" cy="92" r="7" fill="#E91E8C" />
      <circle cx="334" cy="92" r="3" fill="white" />

      {/* Dotted connector */}
      <path
        d="M 169 104 Q 248 52 327 92"
        fill="none"
        stroke="#FF4D8D"
        strokeWidth="1.5"
        strokeDasharray="5,4"
        opacity="0.6"
      />

      {/* Heart midpoint */}
      <text x="248" y="64" textAnchor="middle" fontSize="13" fill="#FF4D8D" opacity="0.85">🩷</text>

      {/* City labels */}
      <text x="162" y="126" textAnchor="middle" fontSize="9" fill="#C2185B" fontWeight="600" opacity="0.8">Depok</text>
      <text x="334" y="114" textAnchor="middle" fontSize="9" fill="#C2185B" fontWeight="600" opacity="0.8">Brebes</text>
    </svg>
  )
}
