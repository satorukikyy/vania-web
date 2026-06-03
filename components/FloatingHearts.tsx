'use client'

import { useEffect, useState } from 'react'

interface FloatingHeart {
  id: number
  x: number
  size: number
  duration: number
  delay: number
  emoji: string
}

const EMOJIS = ['💗', '💕', '🌸', '💖', '✨', '💝']

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([])

  useEffect(() => {
    const initial = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 95,
      size: Math.random() * 16 + 16,
      duration: Math.random() * 6 + 8,
      delay: Math.random() * 5,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    }))
    setHearts(initial)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map(h => (
        <div
          key={h.id}
          className="absolute select-none"
          style={{
            left: `${h.x}%`,
            top: '-50px',
            fontSize: h.size,
            opacity: 0.12,
            animation: `float-bg ${h.duration}s ease-in-out ${h.delay}s infinite`,
          }}
        >
          {h.emoji}
        </div>
      ))}
      <style>{`
        @keyframes float-bg {
          0% { transform: translateY(0) rotate(-5deg); opacity: 0.1; }
          50% { transform: translateY(40px) rotate(5deg); opacity: 0.18; }
          100% { transform: translateY(0) rotate(-5deg); opacity: 0.1; }
        }
      `}</style>
    </div>
  )
}
