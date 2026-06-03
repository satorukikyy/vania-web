'use client'

import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

interface Photo {
  src: string
  caption: string
  rotate: number
  alt: string
}

const vaniaPhotos: Photo[] = [
  { src: '/photos/vania1.jpeg', caption: 'cantik banget sih', rotate: 1.5, alt: 'Vanya 1' },
  { src: '/photos/vania2.jpeg', caption: 'dua ekspresi, dua-duanya bagus', rotate: -2, alt: 'Vanya 2' },
  { src: '/photos/vania3.jpeg', caption: 'yang ini lucu banget 🐦', rotate: 1, alt: 'Vanya 3' },
]

const aditPhotos: Photo[] = [
  { src: '/photos/adit1.jpeg', caption: 'mirror selfie di rumah', rotate: -2.5, alt: 'Adit 1' },
  { src: '/photos/adit2.jpeg', caption: 'close up wkwk', rotate: 2, alt: 'Adit 2' },
  { src: '/photos/adit3.jpeg', caption: 'di commuterline, lagi kangen', rotate: -1.5, alt: 'Adit 3' },
]

function Polaroid({
  photo,
  className = '',
  imgAspect = 'aspect-[3/4]',
  priority = false,
  onClick,
}: {
  photo: Photo
  className?: string
  imgAspect?: string
  priority?: boolean
  onClick: () => void
}) {
  return (
    <motion.div
      className={`polaroid mx-auto cursor-zoom-in ${className}`}
      style={{ rotate: photo.rotate, transformOrigin: 'center center' }}
      initial={{ opacity: 0, y: 30, rotate: photo.rotate }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ rotate: 0, scale: 1.04, zIndex: 20, transition: { duration: 0.25 } }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 90, damping: 14 }}
      onClick={onClick}
    >
      <div className={`relative w-full overflow-hidden rounded-sm ${imgAspect}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          className="object-cover object-top"
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          priority={priority}
        />
      </div>
      <p
        className="text-center mt-2 text-xs font-medium leading-snug"
        style={{ fontFamily: 'var(--font-playfair)', color: '#8B3252', fontStyle: 'italic' }}
      >
        {photo.caption}
      </p>
    </motion.div>
  )
}

function Lightbox({ photo, onClose }: { photo: Photo; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ background: 'rgba(74, 21, 48, 0.85)', backdropFilter: 'blur(12px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
        className="relative max-w-lg w-full rounded-2xl overflow-hidden polaroid"
        onClick={e => e.stopPropagation()}
        style={{ maxHeight: '85vh', rotate: 0 }}
      >
        <div className="relative w-full" style={{ maxHeight: '72vh' }}>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={800}
            height={800}
            className="w-full h-auto object-contain rounded-sm"
            style={{ maxHeight: '68vh' }}
          />
        </div>
        <p className="text-center mt-3 text-sm font-medium" style={{ fontFamily: 'var(--font-playfair)', color: '#8B3252', fontStyle: 'italic' }}>
          {photo.caption}
        </p>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
          style={{ background: 'rgba(194,24,91,0.8)' }}
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  )
}

function SectionLabel({ name, sub }: { name: string; sub: string }) {
  return (
    <motion.div
      className="mb-8"
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center gap-3">
        <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, #FFB7C5)' }} />
        <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#E91E8C', opacity: 0.65 }}>
          {name}
        </span>
        <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, #FFB7C5, transparent)' }} />
      </div>
      <p className="text-xs font-medium mt-1.5 text-center" style={{ color: '#C2185B', opacity: 0.45 }}>{sub}</p>
    </motion.div>
  )
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState<Photo | null>(null)

  return (
    <section className="py-20 px-4 md:px-6" style={{ background: 'linear-gradient(180deg, #FFF5F7 0%, #FFE4EC 100%)' }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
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
          <p className="text-sm font-medium max-w-xs mx-auto leading-relaxed" style={{ color: '#8B3252', opacity: 0.75 }}>
            Hal-hal yang disimpan, bukan dilupakan.
          </p>
        </motion.div>

        {/* ── VANYA SECTION ── */}
        <div className="mb-16">
          <SectionLabel name="Vanya" sub="Faniatun Wahyu Ningsih — dari Brebes 🩷" />

          {/* Desktop: featured + side stack | Mobile: full + 2-col */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-start" style={{ paddingBlock: '24px', overflow: 'visible' }}>
            {/* Featured large — vania1 */}
            <div className="md:col-span-2" style={{ overflow: 'visible' }}>
              <Polaroid
                photo={vaniaPhotos[0]}
                imgAspect="aspect-[16/10]"
                priority
                onClick={() => setLightbox(vaniaPhotos[0])}
              />
            </div>

            {/* Side stack — vania2 & vania3 */}
            <div className="md:col-span-1 grid grid-cols-2 md:grid-cols-1 gap-6 md:gap-8" style={{ overflow: 'visible' }}>
              {[vaniaPhotos[1], vaniaPhotos[2]].map((photo, i) => (
                <Polaroid
                  key={photo.src}
                  photo={photo}
                  imgAspect="aspect-[4/3]"
                  onClick={() => setLightbox(photo)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── ADIT SECTION ── */}
        <div>
          <SectionLabel name="Adit" sub="Rizky Aditya — dari Depok 📍" />

          {/* 3 portrait cards — all same width */}
          <div className="grid grid-cols-3 gap-5 sm:gap-7 md:gap-8" style={{ paddingBlock: '24px', overflow: 'visible' }}>
            {aditPhotos.map((photo, i) => (
              <Polaroid
                key={photo.src}
                photo={photo}
                imgAspect="aspect-[3/4]"
                onClick={() => setLightbox(photo)}
              />
            ))}
          </div>
        </div>

        {/* Tap hint */}
        <motion.p
          className="text-center text-xs font-medium mt-10"
          style={{ color: '#C2185B', opacity: 0.4 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          viewport={{ once: true }}
        >
          klik foto untuk buka lebih besar 🔍
        </motion.p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && <Lightbox photo={lightbox} onClose={() => setLightbox(null)} />}
      </AnimatePresence>
    </section>
  )
}
