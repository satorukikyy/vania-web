'use client'

import { motion } from 'framer-motion'

const moments = [
  { date: 'April 2025', title: 'Mulai kenal', desc: 'Nggak tau ini bakal kemana. Tapi terasa ada yang beda dari awal.', icon: '🌱', color: '#FFB7C5' },
  { date: 'Masih April', title: 'Chat mulai panjang', desc: 'Yang tadinya singkat, tiba-tiba bisa sampai dini hari.', icon: '💬', color: '#FF8DC7' },
  { date: 'Setelahnya', title: 'Sadar ada yang beda', desc: 'Bukan hal yang bisa diabaikan. Dan Adit nggak mau mengabaikannya.', icon: '✨', color: '#FF4D8D' },
  { date: '22 April 2025', title: 'Resmi', desc: 'Mulai dari sini. 314 km dan masih stay sampai sekarang.', icon: '🩷', color: '#E91E8C' },
  { date: '18 Nov 2026', title: 'Next chapter', desc: 'Yang satu ini masih ditunggu. Dan Adit lagi hitung mundur.', icon: '📅', color: '#C2185B' },
]

export default function MomenKita() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6" style={{ background: '#FFF5F7' }}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="text-center mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3 sm:mb-4" style={{ color: '#E91E8C', opacity: 0.6 }}>
            Timeline
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}>
            Momen Kita
          </h2>
          <p className="text-sm font-medium max-w-xs mx-auto leading-relaxed" style={{ color: '#8B3252', opacity: 0.75 }}>
            Dari awal ketemu sampai sekarang. Dan setelahnya.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: '20px',
              background: 'linear-gradient(180deg, #FFB7C5, #FF4D8D, #C2185B)',
              opacity: 0.35,
            }}
          />

          <div className="space-y-6 sm:space-y-8">
            {moments.map((m, i) => (
              <motion.div
                key={i}
                className="relative flex items-start"
                style={{ paddingLeft: '52px' }}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                {/* Timeline dot */}
                <motion.div
                  className="absolute flex items-center justify-center rounded-full"
                  style={{
                    left: '9px', top: '14px',
                    width: 22, height: 22,
                    background: `linear-gradient(135deg, ${m.color}, #E91E8C)`,
                    boxShadow: `0 0 0 4px white, 0 0 0 6px ${m.color}44`,
                    zIndex: 1,
                  }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', delay: i * 0.07 + 0.15 }}
                />

                {/* Card */}
                <motion.div
                  className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 w-full"
                  whileHover={{ scale: 1.01, y: -2 }}
                  style={{ boxShadow: '0 4px 20px rgba(255,77,141,0.08)' }}
                >
                  <div className="flex items-center gap-2 mb-1.5 sm:mb-2 flex-wrap">
                    <span className="text-lg sm:text-xl">{m.icon}</span>
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: `${m.color}22`, color: m.color }}
                    >
                      {m.date}
                    </span>
                  </div>
                  <p className="font-bold text-sm mb-1" style={{ color: '#C2185B' }}>{m.title}</p>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: '#8B3252', opacity: 0.75 }}>
                    {m.desc}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
