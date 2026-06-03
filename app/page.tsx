'use client'

import { useState, useCallback } from 'react'
import LoadingScreen from '@/components/LoadingScreen'
import HeroSection from '@/components/HeroSection'
import MapRoute from '@/components/MapRoute'
import LoveTimer from '@/components/LoveTimer'
import DualClock from '@/components/DualClock'
import WhyILikeYou from '@/components/WhyILikeYou'
import MiniGame from '@/components/MiniGame'
import Gallery from '@/components/Gallery'
import LoveLetter from '@/components/LoveLetter'
import FooterCountdown from '@/components/FooterCountdown'
import FloatingPal from '@/components/FloatingPal'
import ScrollProgress from '@/components/ScrollProgress'

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const handleDone = useCallback(() => setLoaded(true), [])

  return (
    <main>
      <LoadingScreen onDone={handleDone} />
      {loaded && (
        <>
          <ScrollProgress />
          <HeroSection />
          <div className="section-divider" />
          <MapRoute />
          <div className="section-divider" />
          <LoveTimer />
          <div className="section-divider" />
          <DualClock />
          <div className="section-divider" />
          <WhyILikeYou />
          <div className="section-divider" />
          <MiniGame />
          <div className="section-divider" />
          <Gallery />
          <div className="section-divider" />
          <LoveLetter />
          <FooterCountdown />
          <FloatingPal />
        </>
      )}
    </main>
  )
}
