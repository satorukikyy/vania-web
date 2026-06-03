'use client'

import { useEffect } from 'react'

const EMOJIS = ['🩷', '✨', '🌸', '💕']

export default function CursorSparkle() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Disable on touch devices
    const isTouchDevice = () =>
      window.matchMedia('(hover: none) and (pointer: coarse)').matches

    if (isTouchDevice()) return

    let lastTime = 0

    const onMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastTime < 90) return
      lastTime = now

      const el = document.createElement('span')
      const size = Math.random() * 8 + 10
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
      el.style.cssText = `
        position:fixed;
        left:${e.clientX}px;
        top:${e.clientY}px;
        font-size:${size}px;
        pointer-events:none;
        z-index:99999;
        transform:translate(-50%,-50%) scale(0);
        animation:spark-up 0.75s ease-out forwards;
        user-select:none;
      `
      document.body.appendChild(el)
      setTimeout(() => el.remove(), 760)
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <style>{`
      @keyframes spark-up {
        0%   { transform: translate(-50%,-50%) scale(0) rotate(0deg); opacity: 1; }
        40%  { transform: translate(-50%,-70%) scale(1) rotate(15deg); opacity: 1; }
        100% { transform: translate(-50%,-110%) scale(0.5) rotate(30deg); opacity: 0; }
      }
    `}</style>
  )
}
