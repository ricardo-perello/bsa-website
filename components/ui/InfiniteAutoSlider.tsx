"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { StartupType } from "@/types"

export default function InfiniteAutoSlider({ content }: { content: StartupType[] }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const animate = () => {
      const container = containerRef.current
      if (container) {
        container.scrollLeft += 0.5 // Simple, consistent speed
        
        // Handle infinite scroll
        const maxScroll = container.scrollWidth - container.clientWidth
        if (container.scrollLeft >= maxScroll) {
          container.scrollLeft = 0
        }
      }
      
      requestAnimationFrame(animate)
    }

    const animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className="w-full overflow-hidden relative">
      <div 
        ref={containerRef}
        className="overflow-x-auto overflow-y-hidden hide-scrollbar flex gap-8 py-8"
      >
        {/* First set of logos */}
        {content.map((item, index) => (
          <a
            key={`first-${index}`}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[200px] h-40 bg-[#1f273a] rounded-lg flex items-center justify-center p-6 flex-shrink-0"
          >
            <Image
              src={item.img}
              alt={item.title}
              width={160}
              height={80}
              className="object-contain"
            />
          </a>
        ))}
        {/* Duplicate set for infinite scroll */}
        {content.map((item, index) => (
          <a
            key={`second-${index}`}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[200px] h-40 bg-[#1f273a] rounded-lg flex items-center justify-center p-6 flex-shrink-0"
          >
            <Image
              src={item.img}
              alt={item.title}
              width={160}
              height={80}
              className="object-contain"
            />
          </a>
        ))}
      </div>
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none" />
    </div>
  )
} 