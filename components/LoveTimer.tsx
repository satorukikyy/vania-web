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
      className="flex flex-col items-center glass-card rounded-2xl p-4 md:p-6 min-w-[70px] md:min-w-[90px]"
      whileHover={{ scale: 1.05, y: -4 }}
    >
      <motion.span
        key={value}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-3xl md:text-5xl font-black"
        style={{ color: '#FF4D8D', fontVariantNumeric: 'tabular-nums' }}
      >
        {String(value).padStart(2, '0')}
      </motion.span>
      <span className="text-xs font-bold mt-1" style={{ color: '#C2185B' }}>{label}</span>
    </motion.div>
  )
}

const funFacts = [
  'Lumayan lama untuk bilang ini serius 😤',
  'Cukup lama buat hafal suara ketawa kamu 🥺',
  'Udah lebih dari cukup buat nyantumin kamu di hati 💕',
  'Terlalu lama buat gak kangen tiap hari 😭',
]

export default function LoveTimer() {
  const [time, setTime] = useState(getTimeDiff())
  const [factIdx, setFactIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setTime(getTimeDiff()), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setFactIdx(i => (i + 1) % funFacts.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="py-20 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #FFE4EC 0%, #FFF5F7 100%)' }}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-5xl mb-4 heartbeat inline-block">⏰</div>
          <h2 className="text-3xl md:text-4xl font-black mb-2" style={{ fontFamily: 'var(--font-pacifico)', color: '#FF4D8D' }}>
            Udah Berapa Lama?
          </h2>
          <p className="text-sm font-semibold mb-8" style={{ color: '#C2185B' }}>
            Sejak 22 April 2025, kita udah jalan...
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8"
        >
          <TimeBox value={time.days} label="hari" />
          <div className="flex items-center text-2xl font-black" style={{ color: '#FF4D8D' }}>:</div>
          <TimeBox value={time.hours} label="jam" />
          <div className="flex items-center text-2xl font-black" style={{ color: '#FF4D8D' }}>:</div>
          <TimeBox value={time.minutes} label="menit" />
          <div className="flex items-center text-2xl font-black" style={{ color: '#FF4D8D' }}>:</div>
          <TimeBox value={time.seconds} label="detik" />
        </motion.div>

        <motion.div
          key={factIdx}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="glass-card rounded-2xl px-6 py-4 inline-block"
        >
          <p className="text-base font-bold" style={{ color: '#E91E8C' }}>
            {funFacts[factIdx]}
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-xs font-semibold text-pink-400"
        >
          * timer ini jalan terus bahkan pas kamu lagi tidur 🤓
        </motion.p>
      </div>
    </section>
  )
}
