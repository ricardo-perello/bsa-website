"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { StartupType } from "@/types"
import { ExternalLink } from "lucide-react"

export default function ContinuousDriftSlider({ content }: { content: StartupType[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    let scrollPosition = 0
    const scrollSpeed = 0.5 // pixels per frame

    const animate = () => {
      if (!scroller) return

      scrollPosition += scrollSpeed

      // Get the width of one complete set of cards
      const cardWidth = 400 + 32 // card width + gap
      const totalWidth = cardWidth * content.length

      // Reset position seamlessly when we've scrolled one full set
      if (scrollPosition >= totalWidth) {
        scrollPosition = 0
      }

      scroller.style.transform = `translateX(-${scrollPosition}px)`
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [content.length])

  return (
    <div className="relative overflow-hidden">
      <div className="flex">
        <div
          ref={scrollerRef}
          className="flex gap-8 px-6 md:px-14"
          style={{ willChange: 'transform' }}
        >
          {/* Render cards twice for seamless looping */}
          {[...content, ...content].map((startup, index) => (
            <div
              key={`card-${index}`}
              className="hover-lift flex-shrink-0"
            >
              <div className="glass rounded-2xl p-8 border border-[#6366f1]/20 w-[400px] h-[500px] flex flex-col">
                <div className="w-full h-40 flex items-center justify-center mb-6">
                  <Image
                    src={startup.img}
                    alt={startup.title + " logo"}
                    width={200}
                    height={80}
                    className="object-contain"
                  />
                </div>
                <h4 className="w-full font-bold text-xl text-white mb-4">{startup.title}</h4>
                <p className="w-full text-gray-300 mb-6 flex-grow">{startup.description}</p>
                <a
                  href={startup.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit relative rounded-xl bg-gradient-to-r from-[#6366f1] to-[#7c3aed] hover:from-[#7c3aed] hover:to-[#ec4899] text-white font-semibold duration-300 px-6 py-3 flex items-center gap-2 hover-lift"
                >
                  <ExternalLink size={16} />
                  Discover
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute top-0 bottom-0 left-0 w-6 md:w-14 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 bottom-0 right-0 w-6 md:w-14 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none z-10" />
    </div>
  )
}
