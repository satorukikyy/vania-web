'use client'

import { motion } from 'framer-motion'

const photos = [
  { id: 1, caption: 'momen pertama', bg: 'linear-gradient(135deg, #FFB7C5, #FF4D8D)', emoji: '🩷', rotate: -3 },
  { id: 2, caption: 'selalu bikin senyum', bg: 'linear-gradient(135deg, #FFD6E0, #FFAAC5)', emoji: '🌸', rotate: 2.5 },
  { id: 3, caption: 'kangen banget', bg: 'linear-gradient(135deg, #FF4D8D, #E91E8C)', emoji: '💖', rotate: -1.5 },
  { id: 4, caption: 'foto favorit', bg: 'linear-gradient(135deg, #FFF0F5, #FFB7C5)', emoji: '🩷', rotate: 3.5 },
  { id: 5, caption: 'dari jauh tetap', bg: 'linear-gradient(135deg, #FFB7C5, #FF8DC7)', emoji: '✨', rotate: -2.5 },
  { id: 6, caption: 'vanya terbaik', bg: 'linear-gradient(135deg, #FF69B4, #FF4D8D)', emoji: '💕', rotate: 1.5 },
]

export default function Gallery() {
  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #FFF5F7 0%, #FFE4EC 100%)' }}>
      <div className="max-w-4xl mx-auto text-center overflow-visible">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: '#E91E8C', opacity: 0.6 }}>
            Galeri
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}>
            Foto Kita
          </h2>
          <p className="text-sm font-medium mb-3 max-w-sm mx-auto" style={{ color: '#8B3252', opacity: 0.75 }}>
            Hal-hal yang disimpan, bukan dilupakan.
          </p>
          <p className="text-xs font-medium mb-12" style={{ color: '#C2185B', opacity: 0.45 }}>
            💡 Foto akan ditambahkan oleh Adit
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10" style={{ overflow: 'visible' }}>
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              className="polaroid mx-auto"
              style={{ transform: `rotate(${photo.rotate}deg)`, maxWidth: 190 }}
              initial={{ opacity: 0, y: 36, rotate: photo.rotate }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 80 }}
              whileHover={{ rotate: 0, scale: 1.06, zIndex: 10 }}
            >
              {/* Photo placeholder */}
              <div
                className="w-full rounded-md flex items-center justify-center"
                style={{ height: 150, background: photo.bg }}
              >
                <span className="text-5xl select-none">{photo.emoji}</span>
              </div>
              <p className="text-xs font-semibold text-center mt-2.5 pb-1" style={{ color: '#8B3252' }}>
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
