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
      className="flex flex-col items-center glass-card rounded-3xl p-6 md:p-8"
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <div className="relative" style={{ width: 140, height: 140 }}>
        {/* Clock face */}
        <svg width="140" height="140" viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="68" fill="white" stroke="#FFB7C5" strokeWidth="3" />
          <circle cx="70" cy="70" r="64" fill="rgba(255,228,236,0.5)" />

          {/* Hour markers */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180
            const r1 = 56, r2 = 62
            return (
              <line
                key={i}
                x1={70 + r1 * Math.sin(angle)}
                y1={70 - r1 * Math.cos(angle)}
                x2={70 + r2 * Math.sin(angle)}
                y2={70 - r2 * Math.cos(angle)}
                stroke={i === 0 || i === 3 || i === 6 || i === 9 ? '#FF4D8D' : '#FFB7C5'}
                strokeWidth={i === 0 || i === 3 || i === 6 || i === 9 ? 2.5 : 1.5}
              />
            )
          })}

          {/* Hour hand */}
          <line
            x1="70" y1="70"
            x2={70 + 35 * Math.sin((hrDeg * Math.PI) / 180)}
            y2={70 - 35 * Math.cos((hrDeg * Math.PI) / 180)}
            stroke="#C2185B" strokeWidth="4" strokeLinecap="round"
          />

          {/* Minute hand */}
          <line
            x1="70" y1="70"
            x2={70 + 50 * Math.sin((minDeg * Math.PI) / 180)}
            y2={70 - 50 * Math.cos((minDeg * Math.PI) / 180)}
            stroke="#FF4D8D" strokeWidth="3" strokeLinecap="round"
          />

          {/* Second hand */}
          <line
            x1="70" y1="70"
            x2={70 + 55 * Math.sin((secDeg * Math.PI) / 180)}
            y2={70 - 55 * Math.cos((secDeg * Math.PI) / 180)}
            stroke="#E91E8C" strokeWidth="1.5" strokeLinecap="round"
          />

          {/* Center dot */}
          <circle cx="70" cy="70" r="4" fill="#FF4D8D" />
          <circle cx="70" cy="70" r="2" fill="white" />
        </svg>
      </div>

      <p className="mt-4 font-black text-base" style={{ color: '#FF4D8D' }}>{label}</p>
      <p className="text-xs font-semibold mt-1" style={{ color: '#C2185B' }}>{sublabel}</p>

      {/* Digital time */}
      <p className="mt-2 text-xl font-black" style={{ color: '#E91E8C' }}>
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-5xl mb-4">🕐</div>
          <h2 className="text-3xl md:text-4xl font-black mb-2" style={{ fontFamily: 'var(--font-pacifico)', color: '#FF4D8D' }}>
            Jam Bucin
          </h2>
          <p className="text-sm font-semibold mb-10" style={{ color: '#C2185B' }}>
            Beda kota, sama-sama WIB — sama-sama kangen.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10"
        >
          <AnalogClock label="Rizky di Depok" sublabel="lagi mikirin kamu" />

          <div className="flex flex-col items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-4xl"
            >
              💕
            </motion.div>
            <p className="text-xs font-bold text-pink-400 max-w-[120px] text-center">
              sama waktunya, beda kotanya
            </p>
          </div>

          <AnalogClock label="Vanya di Brebes" sublabel="semoga lagi sehat 🥺" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 glass-card rounded-2xl p-4 inline-block"
        >
          <p className="text-sm font-bold" style={{ color: '#E91E8C' }}>
            ⚠️ Disclaimer: jam ini sama karena kita sama-sama WIB, bukan karena dia dekat. Dia masih 314 km dari sini. 😔
          </p>
        </motion.div>
      </div>
    </section>
  )
}
