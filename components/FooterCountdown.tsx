'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

// Ganti tanggal ini dengan tanggal ketemu berikutnya!
const NEXT_MEETUP = new Date('2026-07-01T00:00:00')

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
      className="py-16 px-6 text-center relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FF4D8D 0%, #E91E8C 50%, #C2185B 100%)' }}
    >
      {/* Background hearts */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white select-none pointer-events-none"
          style={{
            left: `${i * 10 + 3}%`,
            top: `${20 + (i % 3) * 25}%`,
            opacity: 0.08,
            fontSize: 30 + i * 5,
          }}
          animate={{ y: [0, -20, 0], rotate: [-10, 10, -10] }}
          transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
        >
          💕
        </motion.div>
      ))}

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-5xl mb-4 inline-block"
          >
            💕
          </motion.div>

          <h2 className="text-3xl md:text-4xl font-black mb-2 text-white" style={{ fontFamily: 'var(--font-pacifico)' }}>
            Kapan Ketemu Lagi?
          </h2>
          <p className="text-sm font-semibold mb-8 text-pink-200">
            Countdown ke pertemuan berikutnya — update tanggalnya ya Rizky! 📅
          </p>
        </motion.div>

        {cd.past ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-2xl font-black text-white mb-8"
          >
            🎉 Hari ini kita ketemu! Selamat ya!! 🎉
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8"
          >
            {[
              { value: cd.days, label: 'hari lagi' },
              { value: cd.hours, label: 'jam' },
              { value: cd.minutes, label: 'menit' },
              { value: cd.seconds, label: 'detik' },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center rounded-2xl px-5 py-4"
                style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)' }}
              >
                <motion.span
                  key={value}
                  initial={{ y: -8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-4xl md:text-5xl font-black text-white"
                >
                  {String(value).padStart(2, '0')}
                </motion.span>
                <span className="text-xs font-bold text-pink-200 mt-1">{label}</span>
              </div>
            ))}
          </motion.div>
        )}

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-base font-bold text-pink-100 mb-2"
        >
          ...sampai aku bisa gangguin kamu langsung. 😤
        </motion.p>

        <div className="mt-12 pt-8 border-t border-white/20">
          <p className="text-white/80 text-sm font-semibold">
            Dibuat dengan 💕 oleh Rizky Aditya untuk Vanya
          </p>
          <p className="text-white/50 text-xs mt-2">
            Depok ↔ Brebes · 314 km · Sejak 22 April 2025
          </p>
          <p className="text-white/40 text-xs mt-1">
            website ini sengaja lebay. itu fitur, bukan bug. 🐛
          </p>
        </div>
      </div>
    </footer>
  )
}
