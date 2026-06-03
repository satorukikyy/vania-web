'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const loadingSteps = [
  'Nyalain mode bucin...',
  'Menghitung jarak 314 km...',
  'Menyiapkan rasa kangen...',
  'Mengkalkulasi betapa kangennya...',
  'Siap! Semoga gak nangis ya 🥹',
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
            setTimeout(onDone, 700)
          }, 600)
        }
        return Math.min(next, 100)
      })
    }, 40)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.7 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-pink-100 to-pink-200"
          style={{ background: 'linear-gradient(135deg, #FFF5F7 0%, #FFE4EC 50%, #FFB7C5 100%)' }}
        >
          {/* Floating hearts background */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl select-none"
              style={{
                left: `${10 + i * 12}%`,
                top: `${15 + (i % 3) * 25}%`,
                opacity: 0.12,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [-5, 5, -5],
              }}
              transition={{
                duration: 3 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            >
              💗
            </motion.div>
          ))}

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="text-7xl mb-6 select-none"
            style={{ animation: 'heartbeat 1.5s ease-in-out infinite' }}
          >
            💕
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold mb-2 text-center px-4"
            style={{ fontFamily: 'var(--font-pacifico)', color: '#FF4D8D' }}
          >
            Untuk Vanya
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm mb-8 text-pink-400 font-semibold"
          >
            dari Rizky, dengan sepenuh hati 🥺
          </motion.p>

          {/* Loading bar */}
          <div className="w-72 bg-white/60 rounded-full h-3 overflow-hidden shadow-inner mb-4">
            <motion.div
              className="h-full rounded-full loading-bar"
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'linear', duration: 0.04 }}
            />
          </div>

          <motion.p
            key={stepIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm font-semibold"
            style={{ color: '#E91E8C' }}
          >
            {loadingSteps[stepIndex]}
          </motion.p>

          <p className="text-xs mt-2 text-pink-300 font-medium">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
