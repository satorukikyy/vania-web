'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Heart {
  id: number
  x: number
  size: number
  speed: number
  emoji: string
  y: number
}

const EMOJIS = ['🩷', '💕', '💖', '🌸', '💗', '✨']

export default function MiniGame() {
  const [playing, setPlaying] = useState(false)
  const [score, setScore] = useState(0)
  const [missed, setMissed] = useState(0)
  const [hearts, setHearts] = useState<Heart[]>([])
  const [gameOver, setGameOver] = useState(false)
  const [highScore, setHighScore] = useState(0)
  const nextId = useRef(0)
  const heartsRef = useRef<Heart[]>([])
  const playingRef = useRef(false)

  const spawnHeart = useCallback(() => {
    const newHeart: Heart = {
      id: nextId.current++,
      x: Math.random() * 82 + 5,
      size: Math.random() * 14 + 30,
      speed: Math.random() * 1.8 + 2,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      y: 0,
    }
    heartsRef.current = [...heartsRef.current, newHeart]
    setHearts([...heartsRef.current])
  }, [])

  useEffect(() => {
    playingRef.current = playing
  }, [playing])

  useEffect(() => {
    if (!playing || gameOver) return
    const spawnInterval = setInterval(spawnHeart, 900)
    return () => clearInterval(spawnInterval)
  }, [playing, gameOver, spawnHeart])

  useEffect(() => {
    if (!playing || gameOver) return
    const moveInterval = setInterval(() => {
      const updated = heartsRef.current.map(h => ({ ...h, y: h.y + h.speed }))
      const fallen = updated.filter(h => h.y >= 96)
      const alive = updated.filter(h => h.y < 96)

      heartsRef.current = alive
      setHearts([...alive])

      if (fallen.length > 0) {
        setMissed(m => {
          const newMissed = m + fallen.length
          if (newMissed >= 5) {
            setGameOver(true)
            setPlaying(false)
            playingRef.current = false
          }
          return newMissed
        })
      }
    }, 50)
    return () => clearInterval(moveInterval)
  }, [playing, gameOver])

  const catchHeart = useCallback((id: number, e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation()
    e.preventDefault()
    if (!playingRef.current) return
    heartsRef.current = heartsRef.current.filter(h => h.id !== id)
    setHearts([...heartsRef.current])
    setScore(s => {
      const ns = s + 1
      setHighScore(hs => Math.max(hs, ns))
      return ns
    })
  }, [])

  const startGame = () => {
    heartsRef.current = []
    setScore(0)
    setMissed(0)
    setHearts([])
    setGameOver(false)
    setPlaying(true)
  }

  const getMessage = () => {
    if (score >= 30) return 'Oke, kamu serius main ini 😮'
    if (score >= 20) return 'Lumayan jago juga ternyata.'
    if (score >= 10) return 'Cukup. Adit juga nggak nyangka bisa segitu.'
    if (score >= 5) return 'Masih bisa lebih.'
    return 'Santai, itu memang susah.'
  }

  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #FFE4EC 0%, #FFF5F7 100%)' }}>
      <div className="max-w-lg mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: '#E91E8C', opacity: 0.6 }}>
            Mini game
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}>
            Tangkap Hatinya
          </h2>
          <p className="text-sm font-medium mb-8 max-w-xs mx-auto leading-relaxed" style={{ color: '#8B3252', opacity: 0.75 }}>
            Klik atau tap hati yang jatuh. Kelewat 5 kali — selesai.
          </p>
        </motion.div>

        {/* Score */}
        {(playing || gameOver) && (
          <div className="flex justify-center gap-3 mb-4">
            <div className="glass-card rounded-xl px-4 py-2.5 min-w-[70px]">
              <p className="text-xs font-medium text-pink-400 mb-0.5">Score</p>
              <p className="text-2xl font-bold" style={{ color: '#FF4D8D' }}>{score}</p>
            </div>
            <div className="glass-card rounded-xl px-4 py-2.5 min-w-[70px]">
              <p className="text-xs font-medium text-pink-400 mb-0.5">Kelewat</p>
              <p className="text-2xl font-bold text-red-400">{missed}/5</p>
            </div>
            <div className="glass-card rounded-xl px-4 py-2.5 min-w-[70px]">
              <p className="text-xs font-medium text-pink-400 mb-0.5">Best</p>
              <p className="text-2xl font-bold" style={{ color: '#E91E8C' }}>{highScore}</p>
            </div>
          </div>
        )}

        {/* Game area */}
        <div
          className="relative rounded-2xl overflow-hidden glass-card mx-auto"
          style={{
            height: 'min(380px, 60vh)',
            width: '100%',
            cursor: 'default',
            userSelect: 'none',
            touchAction: 'none',
            boxShadow: '0 8px 40px rgba(255,77,141,0.12)',
          }}
        >
          {/* Idle state */}
          {!playing && !gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
              <p className="text-5xl select-none">🎯</p>
              <p className="text-sm font-medium" style={{ color: '#8B3252' }}>
                Klik hati sebelum jatuh ke bawah
              </p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={startGame}
                className="px-7 py-2.5 rounded-full font-semibold text-white text-sm shadow-md"
                style={{ background: 'linear-gradient(135deg, #FF4D8D, #E91E8C)' }}
              >
                Mulai
              </motion.button>
            </div>
          )}

          {/* Game over */}
          {gameOver && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                style={{ background: 'rgba(255,244,248,0.96)', backdropFilter: 'blur(8px)' }}
              >
                <p className="text-4xl">💔</p>
                <p className="text-lg font-semibold" style={{ color: '#C2185B' }}>Selesai</p>
                <p className="text-3xl font-bold" style={{ color: '#E91E8C' }}>{score} hati</p>
                <p className="text-sm font-medium text-pink-400">{getMessage()}</p>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={startGame}
                  className="mt-2 px-7 py-2.5 rounded-full font-semibold text-white text-sm"
                  style={{ background: 'linear-gradient(135deg, #FF4D8D, #E91E8C)' }}
                >
                  Main lagi
                </motion.button>
              </motion.div>
            </AnimatePresence>
          )}

          {/* Falling hearts — each wrapped in a large hit zone */}
          {hearts.map(heart => (
            <div
              key={heart.id}
              style={{
                position: 'absolute',
                left: `${heart.x}%`,
                top: `${heart.y}%`,
                transform: 'translateX(-50%) translateY(-50%)',
                zIndex: 5,
                padding: 16,
                cursor: 'pointer',
                WebkitTapHighlightColor: 'transparent',
              }}
              onPointerDown={(e) => catchHeart(heart.id, e)}
              onTouchStart={(e) => catchHeart(heart.id, e)}
            >
              <span
                style={{
                  fontSize: heart.size,
                  display: 'block',
                  lineHeight: 1,
                  userSelect: 'none',
                  pointerEvents: 'none',
                  filter: 'drop-shadow(0 2px 6px rgba(255,77,141,0.35))',
                }}
              >
                {heart.emoji}
              </span>
            </div>
          ))}

          {/* Life indicators */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-lg select-none">{i < missed ? '🖤' : '🩷'}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
