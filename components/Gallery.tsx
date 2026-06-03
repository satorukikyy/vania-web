'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const photos = [
  { id: 1, caption: 'momen pertama 🥹', bg: 'linear-gradient(135deg, #FFB7C5, #FF4D8D)', emoji: '💕', rotate: -4 },
  { id: 2, caption: 'selalu bikin senyum 😊', bg: 'linear-gradient(135deg, #FFD6E0, #FFAAC5)', emoji: '🌸', rotate: 3 },
  { id: 3, caption: 'kangen banget 😭', bg: 'linear-gradient(135deg, #FF4D8D, #E91E8C)', emoji: '💖', rotate: -2 },
  { id: 4, caption: 'foto favorit 🥰', bg: 'linear-gradient(135deg, #FFF0F5, #FFB7C5)', emoji: '💗', rotate: 5 },
  { id: 5, caption: 'dari jauh tetap cakep', bg: 'linear-gradient(135deg, #FFB7C5, #FF8DC7)', emoji: '✨', rotate: -3 },
  { id: 6, caption: 'ini Vanya terbaik 💕', bg: 'linear-gradient(135deg, #FF69B4, #FF4D8D)', emoji: '💝', rotate: 2 },
]

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #FFF5F7 0%, #FFE4EC 100%)' }}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-5xl mb-4">📸</div>
          <h2 className="text-3xl md:text-4xl font-black mb-2" style={{ fontFamily: 'var(--font-pacifico)', color: '#FF4D8D' }}>
            Galeri Kita
          </h2>
          <p className="text-sm font-semibold mb-2" style={{ color: '#C2185B' }}>
            Foto-foto yang bikin Rizky senyum-senyum sendiri. 🥺
          </p>
          <p className="text-xs text-pink-400 font-semibold mb-10">
            💡 Ganti foto placeholder ini dengan foto kalian beneran ya!
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              className="polaroid mx-auto cursor-pointer"
              style={{
                transform: `rotate(${photo.rotate}deg)`,
                maxWidth: 200,
              }}
              initial={{ opacity: 0, y: 40, rotate: photo.rotate }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ rotate: 0, scale: 1.08, zIndex: 10 }}
              onClick={() => setSelected(selected === photo.id ? null : photo.id)}
            >
              {/* Photo placeholder */}
              <div
                className="w-full rounded-lg flex items-center justify-center relative overflow-hidden"
                style={{
                  height: 160,
                  background: photo.bg,
                }}
              >
                <span className="text-6xl select-none">{photo.emoji}</span>

                {/* Overlay hint */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                  style={{ background: 'rgba(255,255,255,0.3)' }}>
                  <span className="text-xs font-bold text-white bg-pink-500/60 px-2 py-1 rounded-full">
                    taruh foto di sini 📷
                  </span>
                </div>
              </div>

              <p className="text-xs font-bold text-center mt-2" style={{ color: '#C2185B' }}>
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 glass-card rounded-2xl p-4 inline-block"
        >
          <p className="text-sm font-bold" style={{ color: '#E91E8C' }}>
            📌 Developer note: taruh foto kalian di folder <code className="bg-pink-100 px-1 rounded">/public/photos/</code> lalu update komponen Gallery.tsx
          </p>
        </motion.div>
      </div>
    </section>
  )
}
