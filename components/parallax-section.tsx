"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface ParallaxSectionProps {
  children: React.ReactNode
  bgImage?: string
  speed?: number
  className?: string
}

export function ParallaxSection({ children, bgImage, speed = 0.3, className = "" }: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [scrollPosition, setScrollPosition] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        const offsetTop = rect.top + window.scrollY
        const windowScrollTop = window.scrollY

        if (windowScrollTop > offsetTop - window.innerHeight && windowScrollTop < offsetTop + rect.height) {
          const relativeScroll = windowScrollTop - (offsetTop - window.innerHeight)
          setScrollPosition(relativeScroll)
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const parallaxStyle = bgImage
    ? {
        backgroundImage: `url(${bgImage})`,
        transform: `translateY(${scrollPosition * speed}px)`,
      }
    : {
        transform: `translateY(${scrollPosition * speed}px)`,
      }

  return (
    <div ref={sectionRef} className={`parallax-container ${className}`}>
      {bgImage && <div className="parallax-bg" style={parallaxStyle} />}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
