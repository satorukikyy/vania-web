'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoveLetter() {
  const [opened, setOpened] = useState(false)
  const [showLetter, setShowLetter] = useState(false)

  const handleOpen = () => {
    if (opened) return
    setOpened(true)
    setTimeout(() => setShowLetter(true), 650)
  }

  return (
    <section className="py-16 sm:py-20 px-5 sm:px-6" style={{ background: '#FFF5F7' }}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-3 sm:mb-4" style={{ color: '#E91E8C', opacity: 0.6 }}>
            Satu surat
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}>
            Buat Kamu Baca
          </h2>
          <p className="text-sm font-medium mb-10 sm:mb-12" style={{ color: '#8B3252', opacity: 0.75 }}>
            {opened ? 'Baca pelan-pelan.' : 'Klik amplop untuk buka. 👇'}
          </p>
        </motion.div>

        {/* Envelope — responsive width */}
        <motion.div
          className="relative mx-auto cursor-pointer"
          style={{ width: 'min(260px, 72vw)', aspectRatio: '260/185' }}
          onClick={handleOpen}
          whileHover={!opened ? { scale: 1.03 } : {}}
          whileTap={!opened ? { scale: 0.97 } : {}}
        >
          {/* Body */}
          <div
            className="absolute inset-0 rounded-xl overflow-hidden"
            style={{ background: 'linear-gradient(145deg, #FFD6E4, #FFB7C5)', boxShadow: '0 8px 30px rgba(255,77,141,0.2)' }}
          >
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, borderLeft: '130px solid transparent', borderRight: '130px solid transparent', borderBottom: '92px solid #FCA5C0' }} />
            <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, borderTop: '92px solid rgba(255,255,255,0.12)', borderRight: '130px solid transparent', borderBottom: '92px solid rgba(255,255,255,0.12)' }} />
            <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, borderTop: '92px solid rgba(255,255,255,0.12)', borderLeft: '130px solid transparent', borderBottom: '92px solid rgba(255,255,255,0.12)' }} />
          </div>

          {/* Flap */}
          <motion.div
            style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', transformOrigin: 'top center', zIndex: 10 }}
            animate={{ rotateX: opened ? -180 : 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
          >
            <div style={{ width: 0, height: 0, borderLeft: '130px solid transparent', borderRight: '130px solid transparent', borderTop: '92px solid #FF4D8D' }} />
          </motion.div>

          {/* Seal */}
          {!opened && (
            <motion.div
              className="absolute flex items-center justify-center rounded-full z-20 text-white"
              style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #C2185B, #880E4F)', top: '50%', left: '50%', transform: 'translate(-50%, -5%)' }}
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              🩷
            </motion.div>
          )}
        </motion.div>

        {/* Letter */}
        <AnimatePresence>
          {showLetter && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 55 }}
              className="mt-10 sm:mt-12 rounded-2xl p-5 sm:p-8 md:p-10 text-left"
              style={{
                background: 'white',
                boxShadow: '0 4px 30px rgba(255,77,141,0.1)',
                border: '1px solid rgba(255,183,197,0.3)',
              }}
            >
              <p className="text-xs font-semibold tracking-widest uppercase mb-6 sm:mb-8" style={{ color: '#E91E8C', opacity: 0.5 }}>
                Untuk Vanya · dari Adit
              </p>

              <div className="space-y-3 sm:space-y-5 text-sm sm:text-[15px] leading-relaxed font-medium" style={{ color: '#4a1530' }}>
                <p>Vanya,</p>
                <p>
                  Aku tahu ini cara yang sedikit aneh buat ngomong sesuatu. Tapi beberapa hal lebih gampang kalau ditulis.
                </p>
                <p>
                  Sejak April 2025, banyak hal yang tanpa sadar berubah — cara aku ngelewatin hari biasa, cara aku dengerin lagu, cara aku mikirin orang lain. Dan kamu ada di tengah-tengah semua itu.
                </p>
                <p>
                  314 km itu bukan jarak yang kecil. Tapi tiap kali kita ngobrol, aku lupa itu. Dan aku rasa itu sesuatu.
                </p>
                <p>
                  Makasih udah jujur. Makasih udah sabar. Makasih udah jadi kamu.
                </p>
                <p className="pt-2">— Adit</p>
              </div>

              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t" style={{ borderColor: 'rgba(255,183,197,0.3)' }}>
                <p className="text-xs font-medium italic" style={{ color: '#C2185B', opacity: 0.5 }}>
                  Depok ke Brebes, 314 km. Sejak 22 April 2025.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
