'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const NEXT_MEETUP = new Date('2026-11-18T00:00:00')

function getCountdown() {
  const now = new Date()
  const diff = NEXT_MEETUP.getTime() - now.getTime()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, past: true }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
    past: false,
  }
}

export default function FooterCountdown() {
  const [cd, setCd] = useState(getCountdown())

  useEffect(() => {
    const t = setInterval(() => setCd(getCountdown()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <footer
      className="py-16 sm:py-20 px-5 sm:px-6 text-center relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FF4D8D 0%, #E91E8C 55%, #C2185B 100%)' }}
    >
      {/* Soft texture blobs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 150 + i * 60, height: 150 + i * 60,
            background: 'rgba(255,255,255,0.04)',
            left: `${i * 22 - 10}%`, top: `${-20 + (i % 2) * 40}%`,
          }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, delay: i }}
        />
      ))}

      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-4 sm:mb-5 text-white/50">
            Kapan ketemu
          </p>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3 text-white"
            style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
          >
            18 November 2026
          </h2>
          <p className="text-sm font-medium mb-8 sm:mb-10 text-white/60">
            Lagi nunggu hari itu.
          </p>
        </motion.div>

        {cd.past ? (
          <motion.p initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-lg sm:text-xl font-semibold text-white mb-10">
            Hari ini. Akhirnya. 🩷
          </motion.p>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
          >
            {[
              { value: cd.days, label: 'hari' },
              { value: cd.hours, label: 'jam' },
              { value: cd.minutes, label: 'menit' },
              { value: cd.seconds, label: 'detik' },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center rounded-xl px-4 sm:px-5 py-3 sm:py-4 min-w-[64px] sm:min-w-[72px]"
                style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', minHeight: 72 }}
              >
                <motion.span
                  key={value}
                  initial={{ y: -6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tabular-nums"
                >
                  {String(value).padStart(2, '0')}
                </motion.span>
                <span className="text-xs font-medium text-white/55 mt-1">{label}</span>
              </div>
            ))}
          </motion.div>
        )}

        <div className="w-12 h-px bg-white/20 mx-auto mb-8 sm:mb-10" />

        <div className="space-y-1.5">
          <p className="text-white/70 text-sm font-medium">
            Dibuat oleh Adit dengan penuh rasa cinta.
          </p>
          <p className="text-white/35 text-xs">
            Depok ↔ Brebes · 314 km · Sejak 22 April 2025
          </p>
        </div>
      </div>
    </footer>
  )
}
