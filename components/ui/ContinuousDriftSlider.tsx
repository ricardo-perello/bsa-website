"use client"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import { StartupType } from "@/types"
import { ExternalLink } from "lucide-react"

export default function ContinuousDriftSlider({ content }: { content: StartupType[] }) {
  const [scrollDirection, setScrollDirection] = useState<'right' | 'left'>('right')
  const containerRef = useRef<HTMLDivElement>(null)
  const lastScrollY = useRef(0)
  const scrollTimeout = useRef<NodeJS.Timeout | undefined>(undefined)

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Simple scroll direction detection
      const currentScrollY = window.scrollY
      const scrollDelta = currentScrollY - lastScrollY.current
      
      if (Math.abs(scrollDelta) > 5) { // Threshold to avoid tiny movements
        const newDirection = scrollDelta > 0 ? 'left' : 'right' // Swapped: scroll up = right, scroll down = left
        setScrollDirection(newDirection)
        lastScrollY.current = currentScrollY
      }
      
      // Clear existing timeout
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current)
      }
      
      // Reset to default direction after scrolling stops
      scrollTimeout.current = setTimeout(() => {
        setScrollDirection('right')
      }, 500)
    }

    const animate = () => {
      const container = containerRef.current
      if (container) {
        const direction = scrollDirection === 'right' ? 1 : -1
        const scrollAmount = 0.8 * direction // Fixed, simple speed
        
        container.scrollLeft += scrollAmount
        
        // Handle infinite scroll
        const maxScroll = container.scrollWidth - container.clientWidth
        if (container.scrollLeft >= maxScroll) {
          container.scrollLeft = 0
        } else if (container.scrollLeft <= 0) {
          container.scrollLeft = maxScroll
        }
      }
      
      requestAnimationFrame(animate)
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    const animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('wheel', handleWheel)
      cancelAnimationFrame(animationId)
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current)
      }
    }
  }, [scrollDirection])

  return (
    <div className="relative">
      <div 
        ref={containerRef}
        className="overflow-x-auto overflow-y-hidden hide-scrollbar flex gap-8 px-6 md:px-14 w-full"
      >
        {/* First set of cards */}
        {content.map((startup, index) => (
          <div
            key={`first-${index}`}
            className="hover-lift flex-shrink-0"
            style={{ animationDelay: `${0.2 + index * 0.1}s` }}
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
        {/* Duplicate set for seamless infinite scroll */}
        {content.map((startup, index) => (
          <div
            key={`second-${index}`}
            className="hover-lift flex-shrink-0"
            style={{ animationDelay: `${0.2 + index * 0.1}s` }}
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
      <div className="absolute top-0 bottom-0 left-0 w-6 md:w-14 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-6 md:w-14 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none" />
    </div>
  )
} 