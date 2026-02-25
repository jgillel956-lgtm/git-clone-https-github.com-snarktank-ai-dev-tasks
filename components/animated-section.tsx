"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface AnimatedSectionProps {
  children: React.ReactNode
  animation: "fade-in" | "slide-up" | "slide-right" | "slide-left" | "scale"
  delay?: number
  className?: string
  threshold?: number
}

export function AnimatedSection({
  children,
  animation,
  delay = 0,
  className = "",
  threshold = 0.1,
}: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Add a small delay before setting visible for debugging
          setTimeout(() => {
            setIsVisible(true)
          }, delay)

          // Once visible, stop observing
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current)
          }
        }
      },
      { threshold },
    )

    const currentRef = sectionRef.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [delay, threshold])

  const animationClass = `animate-${animation}`
  const visibilityClass = isVisible ? "in-view" : ""

  return (
    <div
      ref={sectionRef}
      className={`${animationClass} ${visibilityClass} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
