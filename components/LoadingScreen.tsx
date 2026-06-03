'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const loadingSteps = [
  'Menyiapkan sesuatu buat kamu...',
  'Menghitung 314 km...',
  'Hampir siap...',
  'Ini buat kamu, Vanya. 🩷',
]

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + 2
        const stepAt = Math.floor((next / 100) * loadingSteps.length)
        setStepIndex(Math.min(stepAt, loadingSteps.length - 1))
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setVisible(false)
            setTimeout(onDone, 600)
          }, 500)
        }
        return Math.min(next, 100)
      })
    }, 38)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6"
          style={{ background: 'linear-gradient(135deg, #FFF5F7 0%, #FFE4EC 60%, #FFB7C5 100%)' }}
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', duration: 0.7 }}
            className="text-5xl sm:text-6xl mb-6 sm:mb-8 select-none"
            style={{ animation: 'heartbeat 1.8s ease-in-out infinite' }}
          >
            🩷
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-xl sm:text-2xl md:text-3xl font-semibold mb-1 text-center"
            style={{ fontFamily: 'var(--font-playfair)', color: '#E91E8C', fontStyle: 'italic' }}
          >
            Untuk Vanya
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xs sm:text-sm mb-8 sm:mb-10 font-medium"
            style={{ color: '#C2185B', opacity: 0.7 }}
          >
            dari Adit
          </motion.p>

          <div className="w-48 sm:w-64 bg-white/50 rounded-full h-1.5 overflow-hidden mb-4">
            <motion.div
              className="h-full rounded-full loading-bar"
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'linear', duration: 0.04 }}
            />
          </div>

          <motion.p
            key={stepIndex}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-medium"
            style={{ color: '#E91E8C', opacity: 0.8 }}
          >
            {loadingSteps[stepIndex]}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
