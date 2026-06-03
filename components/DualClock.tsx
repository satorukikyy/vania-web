'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function AnalogClock({ label, sublabel }: { label: string; sublabel: string }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const seconds = time.getSeconds()
  const minutes = time.getMinutes()
  const hours = time.getHours() % 12

  const secDeg = seconds * 6
  const minDeg = minutes * 6 + seconds * 0.1
  const hrDeg = hours * 30 + minutes * 0.5

  const size = 120

  return (
    <motion.div
      className="flex flex-col items-center glass-card rounded-2xl p-4 sm:p-6 min-w-[140px] sm:min-w-[160px]"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32">
        <circle cx={size/2} cy={size/2} r={size/2 - 2} fill="white" stroke="#FFB7C5" strokeWidth="2" />
        <circle cx={size/2} cy={size/2} r={size/2 - 6} fill="rgba(255,244,248,0.6)" />

        {[...Array(12)].map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180
          const r1 = size/2 - 16, r2 = size/2 - 10
          const isMain = i % 3 === 0
          return (
            <line
              key={i}
              x1={size/2 + r1 * Math.sin(angle)} y1={size/2 - r1 * Math.cos(angle)}
              x2={size/2 + r2 * Math.sin(angle)} y2={size/2 - r2 * Math.cos(angle)}
              stroke={isMain ? '#FF4D8D' : '#FFB7C5'}
              strokeWidth={isMain ? 2 : 1}
              strokeLinecap="round"
            />
          )
        })}

        <line x1={size/2} y1={size/2}
          x2={size/2 + 28 * Math.sin((hrDeg * Math.PI) / 180)}
          y2={size/2 - 28 * Math.cos((hrDeg * Math.PI) / 180)}
          stroke="#C2185B" strokeWidth="3" strokeLinecap="round" />

        <line x1={size/2} y1={size/2}
          x2={size/2 + 40 * Math.sin((minDeg * Math.PI) / 180)}
          y2={size/2 - 40 * Math.cos((minDeg * Math.PI) / 180)}
          stroke="#FF4D8D" strokeWidth="2.5" strokeLinecap="round" />

        <line x1={size/2} y1={size/2}
          x2={size/2 + 46 * Math.sin((secDeg * Math.PI) / 180)}
          y2={size/2 - 46 * Math.cos((secDeg * Math.PI) / 180)}
          stroke="#FFB7C5" strokeWidth="1.5" strokeLinecap="round" />

        <circle cx={size/2} cy={size/2} r="3.5" fill="#FF4D8D" />
        <circle cx={size/2} cy={size/2} r="1.5" fill="white" />
      </svg>

      <p className="mt-3 sm:mt-4 font-semibold text-xs sm:text-sm" style={{ color: '#E91E8C' }}>{label}</p>
      <p className="text-xs font-medium mt-0.5" style={{ color: '#C2185B', opacity: 0.6 }}>{sublabel}</p>
      <p className="mt-1.5 sm:mt-2 text-sm sm:text-base font-bold tabular-nums" style={{ color: '#C2185B' }}>
        {String(time.getHours()).padStart(2, '0')}:{String(time.getMinutes()).padStart(2, '0')}:{String(time.getSeconds()).padStart(2, '0')}
      </p>
    </motion.div>
  )
}

export default function DualClock() {
  return (
    <section className="py-16 sm:py-20 px-5 sm:px-6" style={{ background: '#FFF5F7' }}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-xs font-semibold tracking-widest uppercase mb-3 sm:mb-4" style={{ color: '#E91E8C', opacity: 0.6 }}>WIB — sama</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}>
            Jam yang Sama
          </h2>
          <p className="text-sm font-medium mb-10 sm:mb-12 max-w-xs mx-auto leading-relaxed" style={{ color: '#8B3252', opacity: 0.75 }}>
            Dua kota, satu timezone. Setidaknya itu.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 md:gap-12"
        >
          <AnalogClock label="Adit — Depok" sublabel="lagi mikirin kamu" />

          <div className="flex flex-col items-center gap-1.5 py-2">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-2xl sm:text-3xl select-none"
            >
              🩷
            </motion.div>
            <p className="text-xs font-medium text-pink-300 text-center max-w-[90px]">sama waktunya</p>
          </div>

          <AnalogClock label="Vanya — Brebes" sublabel="semoga lagi baik-baik" />
        </motion.div>
      </div>
    </section>
  )
}
