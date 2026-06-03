'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, animate } from 'framer-motion'

const CITIES = [
  { x: 148, y: 162, name: 'Depok', desc: 'Start — Adit di sini', icon: '🏠' },
  { x: 215, y: 150, name: 'Cikampek', desc: 'Tol Jakarta–Cikampek', icon: '🛣️' },
  { x: 318, y: 128, name: 'Cirebon', desc: 'Tol Cipali, separuh jalan', icon: '⛽' },
  { x: 354, y: 118, name: 'Brebes', desc: 'Brebes! Hampir nyampe...', icon: '📍' },
  { x: 369, y: 150, name: 'Bumiayu', desc: 'Nyampe! Hai Vanya 🩷', icon: '🏡' },
]

const DRIVE_DUR = 3

export default function MapRoute() {
  const carX = useMotionValue(CITIES[0].x)
  const carY = useMotionValue(CITIES[0].y)
  const [cityIdx, setCityIdx] = useState(0)
  const [arrived, setArrived] = useState(false)
  const [progress, setProgress] = useState(0)
  const [confetti, setConfetti] = useState(false)
  const cancelled = useRef(false)

  useEffect(() => {
    cancelled.current = false

    const drive = async () => {
      while (!cancelled.current) {
        for (let i = 1; i < CITIES.length; i++) {
          if (cancelled.current) return
          setCityIdx(i)
          setProgress(Math.round((i / (CITIES.length - 1)) * 100))
          const dur = i === CITIES.length - 1 ? 2 : DRIVE_DUR
          await Promise.all([
            animate(carX, CITIES[i].x, { duration: dur, ease: [0.25, 0.1, 0.25, 1] }),
            animate(carY, CITIES[i].y, { duration: dur, ease: [0.25, 0.1, 0.25, 1] }),
          ])
          if (cancelled.current) return
          if (i === CITIES.length - 1) {
            setArrived(true)
            setConfetti(true)
            await new Promise(r => setTimeout(r, 3200))
            setArrived(false)
            setConfetti(false)
          } else {
            await new Promise(r => setTimeout(r, 350))
          }
        }
        if (cancelled.current) return
        carX.set(CITIES[0].x)
        carY.set(CITIES[0].y)
        setCityIdx(0)
        setProgress(0)
        await new Promise(r => setTimeout(r, 1200))
      }
    }

    drive()
    return () => { cancelled.current = true }
  }, [carX, carY])

  const city = CITIES[cityIdx]
  const moving = cityIdx > 0 && !arrived

  const CONFETTI_ITEMS = confetti
    ? Array.from({ length: 18 }, (_, i) => ({
        id: i,
        emoji: ['🩷','✨','🌸','💕','🎉','⭐'][i % 6],
        left: `${Math.random() * 90 + 5}%`,
        delay: `${Math.random() * 0.4}s`,
        dur: `${Math.random() * 0.6 + 0.8}s`,
      }))
    : []

  return (
    <section className="py-20 px-4 md:px-6 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #FFE4EC 0%, #FFF5F7 100%)' }}>
      {/* Confetti burst */}
      {CONFETTI_ITEMS.map(c => (
        <span key={c.id} className="pointer-events-none select-none absolute top-0 text-lg"
          style={{ left: c.left, animationDelay: c.delay, animationDuration: c.dur,
            animation: `confetti-fall ${c.dur} ${c.delay} ease-in forwards`, zIndex: 20 }}>
          {c.emoji}
        </span>
      ))}
      <style>{`
        @keyframes confetti-fall {
          0%   { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(200px) rotate(360deg); opacity: 0; }
        }
      `}</style>
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: '#E91E8C', opacity: 0.6 }}>
            Perjalanan
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#C2185B', fontStyle: 'italic' }}>
            Otw ke Kamu
          </h2>
          <p className="text-sm font-medium" style={{ color: '#8B3252', opacity: 0.75 }}>
            Depok → Bumiayu, 314 km. Kalau bisa setiap hari.
          </p>
        </motion.div>

        <motion.div
          className="glass-card rounded-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          style={{ boxShadow: '0 8px 40px rgba(255,77,141,0.15)' }}
        >
          {/* Map SVG */}
          <div className="w-full overflow-hidden" style={{ background: '#BAE8F8' }}>
            <svg viewBox="0 0 680 268" className="w-full" style={{ display: 'block', maxHeight: 300 }}>
              {/* Sea */}
              <rect width="680" height="268" fill="#BAE8F8" />

              {/* Wave lines */}
              {[50,90,130,170,210,230].map(y => (
                <path key={y} d={`M 0,${y} Q 85,${y-6} 170,${y} Q 255,${y+6} 340,${y} Q 425,${y-6} 510,${y} Q 595,${y+6} 680,${y}`}
                  fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
              ))}

              {/* Java island */}
              <path
                d="M 42,143 C 54,100 82,79 118,75 C 148,72 172,79 200,85 C 232,91 262,77 300,71 C 334,65 368,69 408,64 C 445,59 482,64 520,71 C 555,77 590,89 618,103 C 638,115 650,133 648,151 C 646,175 632,195 608,208 C 578,221 540,219 500,216 C 458,213 418,221 378,227 C 338,233 298,226 258,219 C 218,213 178,221 148,217 C 115,213 84,201 62,184 C 46,169 38,157 42,143 Z"
                fill="#C8DCA5"
                stroke="#A8C480"
                strokeWidth="1.5"
              />

              {/* Interior terrain */}
              <path d="M 80,130 Q 130,120 180,128 Q 230,136 280,125 Q 330,114 380,118 Q 430,122 480,115 Q 530,108 580,120"
                fill="none" stroke="#B5CC90" strokeWidth="8" opacity="0.4" />

              {/* Mountains */}
              <g opacity="0.55">
                <polygon points="168,178 152,198 184,198" fill="#9AB870" />
                <polygon points="185,174 168,198 202,198" fill="#82A858" />
                <polygon points="297,162 282,182 312,182" fill="#9AB870" />
                <polygon points="310,158 295,180 325,180" fill="#82A858" />
                <polygon points="400,158 385,178 415,178" fill="#9AB870" />
                <polygon points="455,155 440,175 470,175" fill="#82A858" />
                <polygon points="495,158 480,178 510,178" fill="#9AB870" />
              </g>

              {/* Sea labels */}
              <text x="340" y="38" textAnchor="middle" fontSize="10" fill="#5BA8CE" fontWeight="700" opacity="0.65" letterSpacing="3">LAUT JAWA</text>
              <text x="340" y="254" textAnchor="middle" fontSize="9" fill="#5BA8CE" fontWeight="600" opacity="0.5" letterSpacing="2">SAMUDERA HINDIA</text>

              {/* Pantura road */}
              <path
                d="M 72,122 C 110,109 148,105 188,105 C 225,105 260,99 298,93 C 332,87 368,89 408,86 C 448,83 488,87 526,93 C 562,99 598,109 628,121"
                fill="none" stroke="#d4d0b8" strokeWidth="2" opacity="0.8"
              />
              <text x="490" y="92" fontSize="7" fill="#a0a080" opacity="0.8" transform="rotate(-4 490 92)">Pantura</text>

              {/* Route glow */}
              <path
                d="M 148,162 C 174,156 197,150 215,150 C 247,149 281,137 318,128 C 336,123 347,118 354,118 C 361,118 366,130 369,150"
                fill="none" stroke="rgba(255,77,141,0.25)" strokeWidth="10" strokeLinecap="round"
              />
              {/* Route dashes */}
              <path
                d="M 148,162 C 174,156 197,150 215,150 C 247,149 281,137 318,128 C 336,123 347,118 354,118 C 361,118 366,130 369,150"
                fill="none" stroke="#FF4D8D" strokeWidth="2.5" strokeDasharray="7,5" strokeLinecap="round" opacity="0.9"
              />
              <text x="262" y="136" fontSize="7" fill="#FF4D8D" opacity="0.85" transform="rotate(-14 262 136)">Tol Cipali</text>

              {/* City rings & dots */}
              {CITIES.map((c, i) => (
                <g key={c.name}>
                  {(i === 0 || i === CITIES.length - 1) && (
                    <motion.circle cx={c.x} cy={c.y} r="14" fill="rgba(255,77,141,0.15)"
                      animate={{ r: [14, 18, 14] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }} />
                  )}
                  <circle cx={c.x} cy={c.y} r={i === 0 || i === CITIES.length - 1 ? 7 : 5}
                    fill={i === cityIdx ? '#FF4D8D' : 'white'} stroke="#FF4D8D" strokeWidth="2" />
                  <text x={c.x} y={i === 0 || i === 2 ? c.y + 17 : c.y - 11}
                    textAnchor="middle" fontSize="8" fontWeight="700" fill="#C2185B">
                    {c.name}
                  </text>
                </g>
              ))}

              {/* Adit tiny figure (at Depok) */}
              <g transform="translate(132, 148)" opacity="0.9">
                <circle cx="0" cy="-8" r="5" fill="#FDBCB4" />
                <rect x="-4" y="-3" width="8" height="9" rx="2" fill="#4D8DFF" />
                {/* wave arm */}
                <motion.line x1="4" y1="-1" x2="10" y2="-6" stroke="#FDBCB4" strokeWidth="2" strokeLinecap="round"
                  animate={{ x2: [10, 12, 10], y2: [-6, -9, -6] }} transition={{ duration: 1.5, repeat: Infinity }} />
              </g>

              {/* Vanya tiny figure (at Bumiayu) */}
              <g transform="translate(385, 138)" opacity="0.9">
                <circle cx="0" cy="-8" r="5" fill="#FDBCB4" />
                <rect x="-4" y="-3" width="8" height="9" rx="2" fill="#FF4D8D" />
                {/* wave arm */}
                <motion.line x1="-4" y1="-1" x2="-10" y2="-6" stroke="#FDBCB4" strokeWidth="2" strokeLinecap="round"
                  animate={{ x2: [-10, -12, -10], y2: [-6, -9, -6] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }} />
              </g>

              {/* Animated car */}
              <motion.g style={{ x: carX, y: carY }}>
                {/* Speed lines */}
                {moving && (
                  <motion.g animate={{ opacity: [0.2, 0.7, 0.2], x: [0, -5, 0] }} transition={{ duration: 0.55, repeat: Infinity }}>
                    <line x1="-15" y1="-3" x2="-26" y2="-3" stroke="#FFB7C5" strokeWidth="2" strokeLinecap="round" />
                    <line x1="-15" y1="0" x2="-28" y2="0" stroke="#FFB7C5" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="-15" y1="3" x2="-26" y2="3" stroke="#FFB7C5" strokeWidth="2" strokeLinecap="round" />
                  </motion.g>
                )}

                {/* Car body */}
                <rect x="-14" y="-8" width="28" height="16" rx="5" fill="#FF4D8D" />
                <path d="M 7,-7 L 14,-4 L 14,4 L 7,7 Z" fill="#E91E8C" />
                <rect x="-14" y="-8" width="9" height="16" rx="4" fill="#D81B60" />
                <rect x="5" y="-6" width="7" height="12" rx="2" fill="rgba(180,230,255,0.8)" />
                <rect x="-11" y="-5" width="5" height="10" rx="1" fill="rgba(180,230,255,0.55)" />
                <ellipse cx="-8" cy="-9.5" rx="3.5" ry="2.5" fill="#1a1a1a" />
                <ellipse cx="7" cy="-9.5" rx="3.5" ry="2.5" fill="#1a1a1a" />
                <ellipse cx="-8" cy="9.5" rx="3.5" ry="2.5" fill="#1a1a1a" />
                <ellipse cx="7" cy="9.5" rx="3.5" ry="2.5" fill="#1a1a1a" />
                <ellipse cx="-8" cy="-9.5" rx="1.5" ry="1" fill="#555" />
                <ellipse cx="7" cy="-9.5" rx="1.5" ry="1" fill="#555" />
                <ellipse cx="-8" cy="9.5" rx="1.5" ry="1" fill="#555" />
                <ellipse cx="7" cy="9.5" rx="1.5" ry="1" fill="#555" />
                <circle cx="13" cy="-4" r="2" fill="#FFF59D" />
                <circle cx="13" cy="4" r="2" fill="#FFF59D" />
                <circle cx="-13" cy="-4" r="2" fill="#FF8A65" opacity="0.9" />
                <circle cx="-13" cy="4" r="2" fill="#FF8A65" opacity="0.9" />

                {/* Speech bubble */}
                <g>
                  <rect x="-26" y="-42" width="55" height="18" rx="7" fill="white" opacity="0.96" filter="url(#shadow)" />
                  <polygon points="-2,-24 4,-24 1,-17" fill="white" />
                  <text x="1" y="-30" textAnchor="middle" fontSize="8" fontWeight="700" fill="#E91E8C">
                    {arrived ? 'Nyampe! 🩷' : cityIdx === 0 ? 'Siap berangkat!' : 'Otw ke kamu...'}
                  </text>
                </g>
              </motion.g>
            </svg>
          </div>

          {/* Status bar */}
          <div className="px-5 py-4" style={{ background: 'white', borderTop: '1px solid rgba(255,183,197,0.25)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold" style={{ color: '#E91E8C' }}>
                {city.icon} {city.name}
              </span>
              <span className="text-xs font-medium tabular-nums" style={{ color: '#C2185B', opacity: 0.55 }}>
                {progress}%
              </span>
            </div>
            <div className="w-full rounded-full h-1.5 overflow-hidden" style={{ background: 'rgba(255,183,197,0.3)' }}>
              <motion.div
                className="h-full rounded-full loading-bar"
                animate={{ width: `${progress}%` }}
                transition={{ duration: DRIVE_DUR, ease: 'easeInOut' }}
              />
            </div>
            <p className="mt-2 text-xs font-medium" style={{ color: '#C2185B', opacity: 0.5 }}>
              {city.desc}
            </p>
          </div>
        </motion.div>

        {/* Info row */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          {[
            { label: 'Jarak', value: '314 km', icon: '📍' },
            { label: 'Est. waktu', value: '~5–6 jam', icon: '🕐' },
            { label: 'Via', value: 'Tol Cipali', icon: '🛣️' },
          ].map(item => (
            <motion.div
              key={item.label}
              className="glass-card rounded-xl p-3 text-center"
              whileHover={{ y: -2 }}
            >
              <p className="text-lg mb-1">{item.icon}</p>
              <p className="text-xs font-bold" style={{ color: '#E91E8C' }}>{item.value}</p>
              <p className="text-xs font-medium mt-0.5" style={{ color: '#C2185B', opacity: 0.5 }}>{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
