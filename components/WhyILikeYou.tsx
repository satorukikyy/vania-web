'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const reasons = [
  'Nggak tau kenapa, tapi chat dari kamu selalu bikin hari lebih ringan.',
  'Kamu tipe orang yang dengerin, bukan cuma nunggu giliran ngomong.',
  '314 km itu jauh. Tapi entah kenapa kamu selalu kerasa deket.',
  'Kamu jujur. Bahkan waktu jujurnya susah. Dan itu langka.',
  'Ada hal-hal yang cuma bisa aku ceritain ke kamu. Nggak tau mulai kapan.',
  'Kamu nggak pernah minta jadi sempurna. Dan itu yang paling bikin nyaman.',
  'Kamu inget hal-hal kecil yang aku ceritain. Itu nggak pernah aku anggap biasa.',
  'Ada sesuatu di cara kamu ngomong yang bikin aku pengen dengerin terus.',
  'Kamu ngebuat hal-hal kecil jadi punya makna. Seriously.',
  'Gak banyak orang yang bikin aku nyaman kayak kamu. Itu fakta.',
  'Kamu Vanya. Dan somehow itu udah jadi alasan yang cukup.',
  'Simply — kamu orang yang baik. Dan itu hal yang paling susah dicari.',
]

export default function WhyILikeYou() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = (i: number) => {
    setDirection(i > index ? 1 : -1)
    setIndex(i)
  }

  const next = () => goTo((index + 1) % reasons.length)
  const prev = () => goTo((index - 1 + reasons.length) % reasons.length)

  return (
    <section className="py-16 sm:py-20 px-5 sm:px-6" style={{ background: 'linear-gradient(180deg, #FFF5F7 0%, #FFE4EC 100%)' }}>
      <div className="max-w-xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3 sm:mb-4" style={{ color: '#E91E8C', opacity: 0.6 }}>
            {reasons.length} alasan
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}>
            Kenapa Kamu
          </h2>
          <p className="text-sm font-medium mb-10 sm:mb-12 max-w-xs mx-auto leading-relaxed" style={{ color: '#8B3252', opacity: 0.75 }}>
            Yang Adit tulis, pas lagi jujur.
          </p>
        </motion.div>

        <div className="flex items-center gap-2 sm:gap-3 md:gap-5">
          {/* Prev — min 44×44 touch target */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={prev}
            className="flex-shrink-0 flex items-center justify-center rounded-full font-semibold text-sm"
            style={{
              width: 44, height: 44, minWidth: 44,
              background: 'rgba(255,183,197,0.4)', color: '#E91E8C',
              border: '1px solid rgba(255,183,197,0.6)',
            }}
            aria-label="Sebelumnya"
          >
            ←
          </motion.button>

          <div className="flex-1 relative overflow-hidden" style={{ minHeight: 160 }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ x: d * 36, opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  exit: (d: number) => ({ x: d * -36, opacity: 0 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.26, ease: 'easeInOut' }}
                className="glass-card rounded-2xl p-5 sm:p-7 md:p-8 text-left cursor-pointer"
                onClick={next}
              >
                <div className="flex justify-between items-start mb-4 sm:mb-5">
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(255,77,141,0.1)', color: '#E91E8C' }}
                  >
                    {index + 1} / {reasons.length}
                  </span>
                  <span className="text-base sm:text-lg select-none">🩷</span>
                </div>

                <p className="text-sm sm:text-base md:text-lg font-medium leading-relaxed" style={{ color: '#4a1530', lineHeight: 1.65 }}>
                  {reasons[index]}
                </p>

                <p className="mt-4 sm:mt-6 text-xs font-medium" style={{ color: '#C2185B', opacity: 0.4 }}>
                  klik untuk lanjut →
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={next}
            className="flex-shrink-0 flex items-center justify-center rounded-full font-semibold text-sm text-white"
            style={{
              width: 44, height: 44, minWidth: 44,
              background: 'linear-gradient(135deg, #FF4D8D, #E91E8C)',
            }}
            aria-label="Selanjutnya"
          >
            →
          </motion.button>
        </div>

        {/* Dots — larger tap area */}
        <div className="flex justify-center gap-2 mt-5 sm:mt-6">
          {reasons.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === index ? 18 : 6,
                height: 6,
                background: i === index ? '#FF4D8D' : 'rgba(255,183,197,0.6)',
                padding: '4px 0',
              }}
              aria-label={`Alasan ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
