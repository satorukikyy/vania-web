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

  return (
    <motion.div
      className="flex flex-col items-center glass-card rounded-2xl p-6"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <svg width="130" height="130" viewBox="0 0 130 130">
        <circle cx="65" cy="65" r="62" fill="white" stroke="#FFB7C5" strokeWidth="2" />
        <circle cx="65" cy="65" r="57" fill="rgba(255,244,248,0.6)" />

        {[...Array(12)].map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180
          const r1 = 48, r2 = 55
          const isMain = i % 3 === 0
          return (
            <line
              key={i}
              x1={65 + r1 * Math.sin(angle)} y1={65 - r1 * Math.cos(angle)}
              x2={65 + r2 * Math.sin(angle)} y2={65 - r2 * Math.cos(angle)}
              stroke={isMain ? '#FF4D8D' : '#FFB7C5'}
              strokeWidth={isMain ? 2 : 1}
              strokeLinecap="round"
            />
          )
        })}

        {/* Hour */}
        <line
          x1="65" y1="65"
          x2={65 + 30 * Math.sin((hrDeg * Math.PI) / 180)}
          y2={65 - 30 * Math.cos((hrDeg * Math.PI) / 180)}
          stroke="#C2185B" strokeWidth="3" strokeLinecap="round"
        />
        {/* Minute */}
        <line
          x1="65" y1="65"
          x2={65 + 44 * Math.sin((minDeg * Math.PI) / 180)}
          y2={65 - 44 * Math.cos((minDeg * Math.PI) / 180)}
          stroke="#FF4D8D" strokeWidth="2.5" strokeLinecap="round"
        />
        {/* Second */}
        <line
          x1="65" y1="65"
          x2={65 + 50 * Math.sin((secDeg * Math.PI) / 180)}
          y2={65 - 50 * Math.cos((secDeg * Math.PI) / 180)}
          stroke="#FFB7C5" strokeWidth="1.5" strokeLinecap="round"
        />
        <circle cx="65" cy="65" r="3.5" fill="#FF4D8D" />
        <circle cx="65" cy="65" r="1.5" fill="white" />
      </svg>

      <p className="mt-4 font-semibold text-sm" style={{ color: '#E91E8C' }}>{label}</p>
      <p className="text-xs font-medium mt-0.5" style={{ color: '#C2185B', opacity: 0.6 }}>{sublabel}</p>
      <p className="mt-2 text-base font-bold tabular-nums" style={{ color: '#C2185B' }}>
        {String(time.getHours()).padStart(2, '0')}:{String(time.getMinutes()).padStart(2, '0')}:{String(time.getSeconds()).padStart(2, '0')}
      </p>
    </motion.div>
  )
}

export default function DualClock() {
  return (
    <section className="py-20 px-6" style={{ background: '#FFF5F7' }}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: '#E91E8C', opacity: 0.6 }}>
            WIB — sama
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}>
            Jam yang Sama
          </h2>
          <p className="text-sm font-medium mb-12 max-w-sm mx-auto leading-relaxed" style={{ color: '#8B3252', opacity: 0.75 }}>
            Dua kota, satu timezone. Setidaknya itu.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12"
        >
          <AnalogClock label="Rizky — Depok" sublabel="lagi mikirin kamu" />

          <div className="flex flex-col items-center gap-2 py-4">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-3xl select-none"
            >
              🩷
            </motion.div>
            <p className="text-xs font-medium text-pink-300 text-center max-w-[100px]">
              sama waktunya
            </p>
          </div>

          <AnalogClock label="Vanya — Brebes" sublabel="semoga lagi baik-baik" />
        </motion.div>
      </div>
    </section>
  )
}
