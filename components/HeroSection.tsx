'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FFF5F7 0%, #FFE4EC 40%, #FFB7C5 100%)' }}
    >
      {/* Parallax blobs */}
      <motion.div
        className="absolute rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{
          width: 400, height: 400,
          background: '#FF4D8D',
          top: '10%', left: '5%',
        }}
        animate={{
          x: mousePos.x * -30,
          y: mousePos.y * -20,
        }}
        transition={{ type: 'spring', stiffness: 30, damping: 20 }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{
          width: 300, height: 300,
          background: '#E91E8C',
          bottom: '15%', right: '10%',
        }}
        animate={{
          x: mousePos.x * 20,
          y: mousePos.y * 15,
        }}
        transition={{ type: 'spring', stiffness: 30, damping: 20 }}
      />

      {/* Floating hearts */}
      {[...Array(6)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute select-none pointer-events-none text-2xl"
          style={{
            left: `${8 + i * 16}%`,
            top: `${20 + (i % 2) * 40}%`,
            opacity: 0.2,
          }}
          animate={{ y: [0, -25, 0], rotate: [-8, 8, -8] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.6 }}
        >
          {['💗', '💕', '🌸', '💖', '✨', '💝'][i]}
        </motion.span>
      ))}

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6"
          style={{ background: 'rgba(255,77,141,0.15)', color: '#FF4D8D', border: '1px solid rgba(255,77,141,0.3)' }}
        >
          <span>📍 Depok</span>
          <span className="opacity-40">——</span>
          <span className="text-base">💕</span>
          <span className="opacity-40">——</span>
          <span>📍 Brebes</span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 80 }}
          className="text-5xl md:text-7xl font-bold mb-4 leading-tight"
          style={{ fontFamily: 'var(--font-pacifico)', color: '#FF4D8D' }}
        >
          Hai, Vanya 🥺
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl font-bold mb-2"
          style={{ color: '#C2185B' }}
        >
          Ini website yang dibuat khusus buat kamu.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-base md:text-lg font-semibold mb-10 max-w-xl"
          style={{ color: '#E91E8C', opacity: 0.8 }}
        >
          Bukan karena Rizky gak ada kerjaan — tapi karena kamu layak punya sesuatu yang spesial. 💕
        </motion.p>

        {/* Map SVG */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 60 }}
          className="glass-card rounded-3xl p-6 md:p-8 mb-8 pink-glow w-full max-w-2xl"
        >
          <MapSVG />
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="text-center">
              <div className="text-2xl">📍</div>
              <div className="text-xs font-bold mt-1" style={{ color: '#FF4D8D' }}>Depok</div>
              <div className="text-xs text-pink-400">Rizky di sini</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-black shimmer-text">314 km</div>
              <div className="text-xs font-semibold text-pink-400 mt-1">tapi 0 km di hati</div>
            </div>
            <div className="text-center">
              <div className="text-2xl">📍</div>
              <div className="text-xs font-bold mt-1" style={{ color: '#FF4D8D' }}>Brebes</div>
              <div className="text-xs text-pink-400">Vanya di sana</div>
            </div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col items-center gap-1"
        >
          <p className="text-xs font-semibold text-pink-400">scroll ke bawah ya 👇</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-pink-300 text-lg"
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
    <svg
      viewBox="0 0 500 200"
      className="w-full h-auto"
      style={{ maxHeight: 180 }}
    >
      {/* Simplified Java island shape */}
      <path
        d="M 30 120 Q 80 90 140 100 Q 200 110 260 95 Q 320 80 380 90 Q 430 95 470 85 Q 480 85 485 90 Q 490 110 470 115 Q 430 120 380 115 Q 320 110 260 125 Q 200 140 140 130 Q 80 120 30 130 Z"
        fill="rgba(255,183,197,0.4)"
        stroke="rgba(255,77,141,0.5)"
        strokeWidth="1.5"
      />

      {/* Depok dot */}
      <motion.circle
        cx="160"
        cy="108"
        r="8"
        fill="#FF4D8D"
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <circle cx="160" cy="108" r="14" fill="rgba(255,77,141,0.2)" />

      {/* Brebes dot */}
      <motion.circle
        cx="330"
        cy="96"
        r="8"
        fill="#E91E8C"
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      />
      <circle cx="330" cy="96" r="14" fill="rgba(233,30,140,0.2)" />

      {/* Dotted path between them */}
      <path
        d="M 168 108 Q 245 60 322 96"
        fill="none"
        stroke="#FF4D8D"
        strokeWidth="2"
        strokeDasharray="6,4"
        opacity="0.7"
      />

      {/* Heart in the middle of path */}
      <text x="238" y="72" textAnchor="middle" fontSize="16" fill="#FF4D8D" opacity="0.9">
        💕
      </text>

      {/* Labels */}
      <text x="160" y="130" textAnchor="middle" fontSize="10" fill="#C2185B" fontWeight="bold">
        Depok
      </text>
      <text x="330" y="118" textAnchor="middle" fontSize="10" fill="#C2185B" fontWeight="bold">
        Brebes
      </text>
    </svg>
  )
}
