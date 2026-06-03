'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const reasons = [
  'Karena kamu masih bales chat aku jam 2 pagi.',
  'Karena suara kamu bikin aku tenang. Aneh tapi nyata.',
  'Karena kamu jujur, bahkan waktu jujurnya gak enak didengernya.',
  'Karena kamu tulus. Dan itu langka banget.',
  'Karena 314 km itu gak pernah kerasa jauh kalau lagi ngobrol sama kamu.',
  'Karena cara kamu ketawa itu bikin aku mau denger terus.',
  'Karena kamu Vanya. Dan itu udah cukup.',
  'Karena kamu selalu ada, walau cuma lewat layar.',
  'Karena kamu ngebuat hal-hal biasa jadi terasa spesial.',
  'Karena kamu sabar sama semua drama yang aku bawa. 🙏',
  'Karena kamu selalu inget hal-hal kecil yang aku ceritain.',
  'Karena kamu, Faniatun Wahyu Ningsih, itu luar biasa.',
]

export default function WhyILikeYou() {
  const [index, setIndex] = useState(0)
  const [flipping, setFlipping] = useState(false)
  const [direction, setDirection] = useState(1)

  const next = () => {
    if (flipping) return
    setFlipping(true)
    setDirection(1)
    setTimeout(() => {
      setIndex(i => (i + 1) % reasons.length)
      setFlipping(false)
    }, 300)
  }

  const prev = () => {
    if (flipping) return
    setFlipping(true)
    setDirection(-1)
    setTimeout(() => {
      setIndex(i => (i - 1 + reasons.length) % reasons.length)
      setFlipping(false)
    }, 300)
  }

  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #FFF5F7 0%, #FFE4EC 100%)' }}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-5xl mb-4">🎴</div>
          <h2 className="text-3xl md:text-4xl font-black mb-2" style={{ fontFamily: 'var(--font-pacifico)', color: '#FF4D8D' }}>
            Kenapa Aku Suka Kamu
          </h2>
          <p className="text-sm font-semibold mb-10" style={{ color: '#C2185B' }}>
            Klik kartunya — ada {reasons.length} alasan yang Rizky tulis buat kamu. 🥺
          </p>
        </motion.div>

        {/* Card */}
        <div className="relative flex items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prev}
            className="w-10 h-10 rounded-full flex items-center justify-center font-black text-white shadow-lg flex-shrink-0"
            style={{ background: '#FFB7C5' }}
          >
            ←
          </motion.button>

          <div className="relative w-full" style={{ perspective: 800 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ rotateY: direction * 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: direction * -90, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="glass-card rounded-3xl p-8 md:p-10 pink-glow cursor-pointer select-none"
                onClick={next}
                style={{ minHeight: 200 }}
              >
                {/* Card number */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-pink-300">#{index + 1} dari {reasons.length}</span>
                  <motion.span
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-2xl"
                  >
                    💌
                  </motion.span>
                </div>

                <p className="text-lg md:text-xl font-bold leading-relaxed" style={{ color: '#C2185B' }}>
                  {reasons[index]}
                </p>

                <p className="mt-6 text-xs text-pink-300 font-semibold">
                  klik untuk alasan berikutnya →
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={next}
            className="w-10 h-10 rounded-full flex items-center justify-center font-black text-white shadow-lg flex-shrink-0"
            style={{ background: '#FF4D8D' }}
          >
            →
          </motion.button>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-1.5 mt-6">
          {reasons.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i) }}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === index ? 20 : 6,
                height: 6,
                background: i === index ? '#FF4D8D' : '#FFB7C5',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
