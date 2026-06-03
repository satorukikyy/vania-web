'use client'

import { motion } from 'framer-motion'

const moments = [
  {
    date: 'April 2025',
    title: 'Mulai kenal',
    desc: 'Nggak tau ini bakal kemana. Tapi terasa ada yang beda dari awal.',
    icon: '🌱',
    color: '#FFB7C5',
  },
  {
    date: 'Masih April',
    title: 'Chat mulai panjang',
    desc: 'Yang tadinya singkat, tiba-tiba bisa sampai dini hari.',
    icon: '💬',
    color: '#FF8DC7',
  },
  {
    date: 'Setelahnya',
    title: 'Sadar ada yang beda',
    desc: 'Bukan hal yang bisa diabaikan. Dan Adit nggak mau mengabaikannya.',
    icon: '✨',
    color: '#FF4D8D',
  },
  {
    date: '22 April 2025',
    title: 'Resmi',
    desc: 'Mulai dari sini. 314 km dan masih stay sampai sekarang.',
    icon: '🩷',
    color: '#E91E8C',
  },
  {
    date: '18 Nov 2026',
    title: 'Next chapter',
    desc: 'Yang satu ini masih ditunggu. Dan Adit lagi hitung mundur.',
    icon: '📅',
    color: '#C2185B',
  },
]

export default function MomenKita() {
  return (
    <section className="py-20 px-6" style={{ background: '#FFF5F7' }}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: '#E91E8C', opacity: 0.6 }}>
            Timeline
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}>
            Momen Kita
          </h2>
          <p className="text-sm font-medium max-w-xs mx-auto leading-relaxed" style={{ color: '#8B3252', opacity: 0.75 }}>
            Dari awal ketemu sampai sekarang. Dan setelahnya.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(180deg, #FFB7C5, #FF4D8D, #C2185B)', opacity: 0.35, transform: 'translateX(-50%)' }}
          />

          <div className="space-y-10">
            {moments.map((m, i) => {
              const isRight = i % 2 === 1
              return (
                <motion.div
                  key={i}
                  className="relative flex items-start gap-6 md:gap-0"
                  initial={{ opacity: 0, x: isRight ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  {/* Mobile: always left-aligned */}
                  {/* Desktop: alternating */}
                  <div className={`md:w-1/2 ${isRight ? 'md:order-2 md:pl-10' : 'md:order-1 md:pr-10 md:text-right'} pl-14 md:pl-0`}>
                    <motion.div
                      className="glass-card rounded-2xl p-5"
                      whileHover={{ scale: 1.02, y: -2 }}
                      style={{ boxShadow: '0 4px 20px rgba(255,77,141,0.1)' }}
                    >
                      <div className={`flex items-center gap-2 mb-2 ${isRight ? '' : 'md:justify-end'}`}>
                        <span className="text-xl">{m.icon}</span>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: `${m.color}22`, color: m.color }}>
                          {m.date}
                        </span>
                      </div>
                      <p className="font-bold text-sm mb-1" style={{ color: '#C2185B' }}>{m.title}</p>
                      <p className="text-xs font-medium leading-relaxed" style={{ color: '#8B3252', opacity: 0.75 }}>
                        {m.desc}
                      </p>
                    </motion.div>
                  </div>

                  {/* Center dot */}
                  <div className={`absolute left-6 md:left-1/2 flex items-center justify-center -translate-x-1/2 ${i === moments.length - 1 ? 'top-5' : 'top-5'}`}>
                    <motion.div
                      className="rounded-full z-10 flex items-center justify-center"
                      style={{
                        width: 22, height: 22,
                        background: `linear-gradient(135deg, ${m.color}, #E91E8C)`,
                        boxShadow: `0 0 0 4px white, 0 0 0 6px ${m.color}44`,
                      }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', delay: i * 0.08 + 0.2 }}
                    />
                  </div>

                  {/* Desktop spacer for alternating side */}
                  <div className={`hidden md:block md:w-1/2 ${isRight ? 'md:order-1' : 'md:order-2'}`} />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
