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

const EMOJIS = ['💗', '💕', '💖', '🌸', '💝', '✨']

export default function MiniGame() {
  const [playing, setPlaying] = useState(false)
  const [score, setScore] = useState(0)
  const [missed, setMissed] = useState(0)
  const [hearts, setHearts] = useState<Heart[]>([])
  const [gameOver, setGameOver] = useState(false)
  const [highScore, setHighScore] = useState(0)
  const nextId = useRef(0)
  const gameRef = useRef<HTMLDivElement>(null)

  const spawnHeart = useCallback(() => {
    const newHeart: Heart = {
      id: nextId.current++,
      x: Math.random() * 85 + 5,
      size: Math.random() * 20 + 24,
      speed: Math.random() * 2 + 2.5,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      y: -50,
    }
    setHearts(prev => [...prev, newHeart])
  }, [])

  useEffect(() => {
    if (!playing || gameOver) return
    const interval = setInterval(spawnHeart, 800)
    return () => clearInterval(interval)
  }, [playing, gameOver, spawnHeart])

  useEffect(() => {
    if (!playing || gameOver) return
    const interval = setInterval(() => {
      setHearts(prev => {
        const updated = prev.map(h => ({ ...h, y: h.y + h.speed }))
        const fallen = updated.filter(h => h.y > 100)
        if (fallen.length > 0) {
          setMissed(m => {
            const newMissed = m + fallen.length
            if (newMissed >= 5) {
              setGameOver(true)
              setPlaying(false)
            }
            return newMissed
          })
        }
        return updated.filter(h => h.y <= 100)
      })
    }, 50)
    return () => clearInterval(interval)
  }, [playing, gameOver])

  const catchHeart = (id: number) => {
    setHearts(prev => prev.filter(h => h.id !== id))
    setScore(s => {
      const ns = s + 1
      setHighScore(hs => Math.max(hs, ns))
      return ns
    })
  }

  const startGame = () => {
    setScore(0)
    setMissed(0)
    setHearts([])
    setGameOver(false)
    setPlaying(true)
  }

  const getComment = () => {
    if (score >= 30) return 'Astaga, udah pro banget nampung kangen! 🏆'
    if (score >= 20) return 'Wahh jago banget! Sekangen itu ya? 🥺'
    if (score >= 10) return 'Lumayan! Tapi masih kurang dari rasa kangen Rizky 😤'
    if (score >= 5) return 'Sedikit sih... tapi gapapa, yang penting udah usaha! 😅'
    return 'Hmm, kangennya segitu doang? 😂'
  }

  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #FFE4EC 0%, #FFF5F7 100%)' }}>
      <div className="max-w-xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-5xl mb-4">🎮</div>
          <h2 className="text-3xl md:text-4xl font-black mb-2" style={{ fontFamily: 'var(--font-pacifico)', color: '#FF4D8D' }}>
            Tangkap Rasa Kangen
          </h2>
          <p className="text-sm font-semibold mb-8" style={{ color: '#C2185B' }}>
            Klik hati yang jatuh sebelum ilang! Kalau kelewat 5x — game over. 💔
          </p>
        </motion.div>

        {/* Score bar */}
        {(playing || gameOver) && (
          <div className="flex justify-center gap-6 mb-4">
            <div className="glass-card rounded-xl px-4 py-2">
              <span className="text-xs font-bold text-pink-400">Score</span>
              <p className="text-2xl font-black" style={{ color: '#FF4D8D' }}>{score}</p>
            </div>
            <div className="glass-card rounded-xl px-4 py-2">
              <span className="text-xs font-bold text-pink-400">Kelewat</span>
              <p className="text-2xl font-black text-red-400">{missed}/5</p>
            </div>
            <div className="glass-card rounded-xl px-4 py-2">
              <span className="text-xs font-bold text-pink-400">Best</span>
              <p className="text-2xl font-black" style={{ color: '#E91E8C' }}>{highScore}</p>
            </div>
          </div>
        )}

        {/* Game area */}
        <div
          ref={gameRef}
          className="relative rounded-3xl overflow-hidden mx-auto glass-card pink-glow"
          style={{ height: 360, width: '100%', cursor: 'default', userSelect: 'none' }}
        >
          {!playing && !gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <p className="text-6xl">🎯</p>
              <p className="text-base font-bold" style={{ color: '#C2185B' }}>
                Tangkap semua hati yang jatuh!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startGame}
                className="px-8 py-3 rounded-full font-black text-white text-lg shadow-lg"
                style={{ background: 'linear-gradient(135deg, #FF4D8D, #E91E8C)' }}
              >
                Mulai Main! 💕
              </motion.button>
            </div>
          )}

          {gameOver && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                style={{ background: 'rgba(255,228,236,0.95)' }}
              >
                <p className="text-5xl">💔</p>
                <p className="text-xl font-black" style={{ color: '#FF4D8D' }}>Game Over!</p>
                <p className="text-2xl font-black" style={{ color: '#C2185B' }}>
                  Kamu nampung {score} rasa kangen!
                </p>
                <p className="text-sm font-semibold text-pink-500 px-4">{getComment()}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="mt-2 px-6 py-2.5 rounded-full font-black text-white shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #FF4D8D, #E91E8C)' }}
                >
                  Main Lagi! 🔄
                </motion.button>
              </motion.div>
            </AnimatePresence>
          )}

          {/* Falling hearts */}
          {hearts.map(heart => (
            <motion.button
              key={heart.id}
              className="absolute cursor-pointer select-none leading-none border-0 bg-transparent"
              style={{
                left: `${heart.x}%`,
                top: `${heart.y}%`,
                fontSize: heart.size,
                filter: 'drop-shadow(0 2px 4px rgba(255,77,141,0.4))',
                transform: 'translateX(-50%)',
              }}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              onClick={() => catchHeart(heart.id)}
            >
              {heart.emoji}
            </motion.button>
          ))}

          {/* Miss indicators */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-xl">{i < missed ? '💔' : '❤️'}</span>
            ))}
          </div>
        </div>

        <p className="mt-4 text-xs font-semibold text-pink-400">
          * rasa kangen yang kelewat itu aslinya ditanggung oleh Rizky setiap hari 🥲
        </p>
      </div>
    </section>
  )
}
