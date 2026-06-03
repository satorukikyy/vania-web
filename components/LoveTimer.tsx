'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const START_DATE = new Date('2025-04-22T00:00:00')

function getTimeDiff() {
  const now = new Date()
  const diff = now.getTime() - START_DATE.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  return { days, hours, minutes, seconds }
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <motion.div
      className="flex flex-col items-center glass-card rounded-xl sm:rounded-2xl px-3 sm:px-4 py-3 sm:py-5 min-w-[60px] sm:min-w-[72px] md:min-w-[88px]"
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <motion.span
        key={value}
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold tabular-nums"
        style={{ color: '#E91E8C' }}
      >
        {String(value).padStart(2, '0')}
      </motion.span>
      <span className="text-xs font-medium mt-1" style={{ color: '#C2185B', opacity: 0.7 }}>{label}</span>
    </motion.div>
  )
}

export default function LoveTimer() {
  const [time, setTime] = useState(getTimeDiff())

  useEffect(() => {
    const t = setInterval(() => setTime(getTimeDiff()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="py-16 sm:py-20 px-5 sm:px-6" style={{ background: 'linear-gradient(180deg, #FFE4EC 0%, #FFF5F7 100%)' }}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3 sm:mb-4" style={{ color: '#E91E8C', opacity: 0.6 }}>
            Sejak 22 April 2025
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}>
            Sudah Sejauh Ini
          </h2>
          <p className="text-sm font-medium mb-10 sm:mb-12 max-w-xs mx-auto leading-relaxed" style={{ color: '#8B3252', opacity: 0.75 }}>
            Waktu terus jalan. Dan kita masih di sini.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4"
        >
          <TimeBox value={time.days} label="hari" />
          <div className="flex items-center font-bold text-lg sm:text-xl" style={{ color: '#FFB7C5' }}>:</div>
          <TimeBox value={time.hours} label="jam" />
          <div className="flex items-center font-bold text-lg sm:text-xl" style={{ color: '#FFB7C5' }}>:</div>
          <TimeBox value={time.minutes} label="menit" />
          <div className="flex items-center font-bold text-lg sm:text-xl" style={{ color: '#FFB7C5' }}>:</div>
          <TimeBox value={time.seconds} label="detik" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 sm:mt-10 text-sm font-medium"
          style={{ color: '#C2185B', opacity: 0.6 }}
        >
          Dan masih terus nambah. 🩷
        </motion.p>
      </div>
    </section>
  )
}
