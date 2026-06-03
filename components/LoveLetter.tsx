'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoveLetter() {
  const [opened, setOpened] = useState(false)
  const [showLetter, setShowLetter] = useState(false)

  const handleOpen = () => {
    if (opened) return
    setOpened(true)
    setTimeout(() => setShowLetter(true), 700)
  }

  return (
    <section className="py-20 px-6" style={{ background: '#FFF5F7' }}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-5xl mb-4">💌</div>
          <h2 className="text-3xl md:text-4xl font-black mb-2" style={{ fontFamily: 'var(--font-pacifico)', color: '#FF4D8D' }}>
            Surat Tersegel
          </h2>
          <p className="text-sm font-semibold mb-10" style={{ color: '#C2185B' }}>
            {opened ? 'Sudah kebuka nih 🥺 baca pelan-pelan ya.' : 'Klik amplop buat buka suratnya 👇'}
          </p>
        </motion.div>

        {/* Envelope */}
        <motion.div
          className="relative mx-auto cursor-pointer"
          style={{ width: 280, height: 200 }}
          onClick={handleOpen}
          whileHover={!opened ? { scale: 1.05 } : {}}
          whileTap={!opened ? { scale: 0.98 } : {}}
        >
          {/* Envelope body */}
          <div
            className="absolute inset-0 rounded-2xl shadow-xl"
            style={{ background: 'linear-gradient(145deg, #FFB7C5, #FF4D8D)', overflow: 'hidden' }}
          >
            {/* Bottom triangle */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              borderLeft: '140px solid transparent',
              borderRight: '140px solid transparent',
              borderBottom: '100px solid #E91E8C',
            }} />
            {/* Left triangle */}
            <div style={{
              position: 'absolute', top: 0, left: 0, bottom: 0,
              borderTop: '100px solid rgba(255,255,255,0.1)',
              borderRight: '140px solid transparent',
              borderBottom: '100px solid rgba(255,255,255,0.1)',
            }} />
            {/* Right triangle */}
            <div style={{
              position: 'absolute', top: 0, right: 0, bottom: 0,
              borderTop: '100px solid rgba(255,255,255,0.1)',
              borderLeft: '140px solid transparent',
              borderBottom: '100px solid rgba(255,255,255,0.1)',
            }} />
          </div>

          {/* Flap */}
          <motion.div
            className="absolute top-0 left-0 right-0"
            style={{
              height: 100,
              transformOrigin: 'top center',
              zIndex: 10,
            }}
            animate={{ rotateX: opened ? -180 : 0 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
          >
            <div style={{
              width: 0, height: 0,
              borderLeft: '140px solid transparent',
              borderRight: '140px solid transparent',
              borderTop: '100px solid #FF4D8D',
            }} />
          </motion.div>

          {/* Wax seal */}
          {!opened && (
            <motion.div
              className="absolute flex items-center justify-center rounded-full z-20 text-white font-black text-sm shadow-lg"
              style={{
                width: 44, height: 44,
                background: 'linear-gradient(135deg, #C2185B, #880E4F)',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -10%)',
              }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💕
            </motion.div>
          )}

          {/* Click hint */}
          {!opened && (
            <motion.p
              className="absolute -bottom-8 left-0 right-0 text-xs font-bold text-pink-400"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              klik untuk buka ✉️
            </motion.p>
          )}
        </motion.div>

        {/* Letter content */}
        <AnimatePresence>
          {showLetter && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 60 }}
              className="mt-14 glass-card rounded-3xl p-8 md:p-10 text-left pink-glow"
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl">📜</span>
                <span className="text-xs font-bold text-pink-400">Surat dari Rizky — untuk Vanya</span>
              </div>

              <div className="space-y-4 text-base leading-relaxed font-semibold" style={{ color: '#4a1530' }}>
                <p>Hai Vanya, 🥺</p>

                <p>
                  Aku tahu ini agak lebay — bikin website segala. Tapi gimana lagi,
                  nulis di notes HP rasanya kurang, chat rasanya kurang,
                  jadi ya... aku bikin ini.
                </p>

                <p>
                  314 km itu jauh. Aku tau. Kamu tau. Tapi entah kenapa
                  setiap kali kita ngobrol, jaraknya tiba-tiba gak ada artinya.
                  Dan itu aneh. Dan itu bikin aku makin suka sama kamu.
                </p>

                <p>
                  Kamu, Faniatun Wahyu Ningsih — atau Vanya buat aku —
                  adalah salah satu hal terbaik yang terjadi sejak April 2025.
                  Dan aku gak mau berhenti bilang itu.
                </p>

                <p>
                  Makasih udah ada. Makasih udah tulus. Makasih udah jadi kamu.
                </p>

                <p className="pt-2">
                  Dengan sangat-sangat bucin,<br />
                  <span className="font-black" style={{ color: '#FF4D8D' }}>Rizky Aditya 💕</span>
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-pink-200 flex items-center gap-2">
                <span className="text-xl">🌸</span>
                <p className="text-xs text-pink-400 font-semibold italic">
                  "Dari Depok ke Brebes — jauh itu relatif, kangen itu nyata."
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
