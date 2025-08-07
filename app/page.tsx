"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export default function YukiLanding() {
  const aboutRef = useRef<HTMLDivElement>(null)
  const [isAboutVisible, setIsAboutVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsAboutVisible(true)
        }
      },
      {
        threshold: 0.3, // About bölümünün %30'u görünür olduğunda tetikle
      },
    )

    if (aboutRef.current) {
      observer.observe(aboutRef.current)
    }

    return () => {
      if (aboutRef.current) {
        observer.unobserve(aboutRef.current)
      }
    }
  }, [])

  return (
    <div className="overflow-x-hidden">
      {/* Main Landing Section */}
      <div className="min-h-screen relative overflow-hidden animate-fade-in">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image src="/background.png" alt="YUKI Background" fill className="object-cover object-center" priority />
        </div>

        {/* Eye glow effects - positioned exactly on the eyes */}
        <div className="absolute inset-0 z-5 pointer-events-none">
          {/* Left eye center glow */}
          <div className="absolute" style={{ top: "49%", left: "43%" }}>
            <div className="w-8 h-8 bg-cyan-400/25 rounded-full blur-md animate-pulse"></div>
          </div>
          {/* Right eye center glow */}
          <div className="absolute" style={{ top: "49%", left: "56%" }}>
            <div className="w-8 h-8 bg-cyan-400/25 rounded-full blur-md animate-pulse"></div>
          </div>
        </div>

        {/* Header - YUKI */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
          <h1 className="text-3xl font-bold text-white tracking-wider" style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: '800' }}>YUKI</h1>
        </div>

        {/* Social links at bottom */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex space-x-8">
            {/* X (Twitter) Icon */}
            <a
              href="https://x.com/yukionifun"
              className="hover:opacity-70 transition-opacity duration-300"
              aria-label="X (Twitter)"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src="/x-new.png" alt="X (Twitter)" width={28} height={28} />
            </a>

            {/* Telegram Icon */}
            <a
              href="https://t.me/yukionifun"
              className="hover:opacity-70 transition-opacity duration-300"
              aria-label="Telegram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src="/telegram-new.png" alt="Telegram" width={28} height={28} />
            </a>

            {/* Bonk Icon - using updated Bonk logo */}
            <a
              href="https://pump.fun"
              className="hover:opacity-70 transition-opacity duration-300"
              aria-label="Pump"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src="/pump-icon.png" alt="Pump" width={28} height={28} />
            </a>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div ref={aboutRef} className="min-h-screen relative">
        {/* About Background - matching main page atmosphere */}
        <div className="absolute inset-0 z-0">
          <Image src="/about-bg-matching.png" alt="About Background" fill className="object-cover object-center" />
        </div>

        {/* About Content - Centered like a book page */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-12 min-h-screen flex items-center justify-center">
          <div
            className={`text-center space-y-8 transition-all duration-1000 ${
              isAboutVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* About Text - Centered */}
            <div className="text-white space-y-6">
              <h2 className="text-4xl font-bold text-cyan-700 mb-8" style={{ fontFamily: 'Satoshi, sans-serif' }}>YUKI THE ONE UNDER THE ICE</h2>

              <div className="space-y-6 text-gray-300 leading-relaxed text-lg max-w-3xl mx-auto">
                <p>
                  YUKI doesn't scream. He doesn't chase. He doesn't need to move fast because the chart already does. He
                  watches the market like it owes him something, and maybe it does. While others draw lines and beg for
                  green candles, YUKI sits still — puffing cold smoke, surrounded by silence and screens. You don't
                  trade him. You submit.
                </p>

                <p>
                  He's made of winter, stitched in stillness, born from the part of the chart nobody looks at — the
                  quiet accumulation, the sideways snow. His eyes don't blink. They burn cold. His smile isn't joy, it's
                  inevitability.
                </p>

                <p>
                  YUKI isn't hype. He's not viral. He doesn't care what you think. But if you're staring, if you're
                  still here, then he's already won. He didn't ask for followers. He just kept showing up on your screen
                  until you stopped scrolling.
                </p>

                <p>
                  He doesn't promise 100x. He doesn't need a roadmap. He is the moment after the candle closes green,
                  when everyone holds their breath. He's not the next thing. He's the only thing left standing when
                  everything else melts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
