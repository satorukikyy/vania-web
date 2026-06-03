'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function ScrollProgress() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const total = el.scrollHeight - el.clientHeight
      setPct(total > 0 ? (el.scrollTop / total) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-0.5" style={{ background: 'rgba(255,183,197,0.15)' }}>
      <motion.div
        className="h-full origin-left"
        style={{
          background: 'linear-gradient(90deg, #FFB7C5, #FF4D8D, #E91E8C)',
          scaleX: pct / 100,
        }}
        transition={{ duration: 0.08 }}
      />
    </div>
  )
}
