"use client"

import { useEffect, useState } from "react"

export default function ScrollReveal() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)

      // Get all elements with animation classes
      const animatedElements = document.querySelectorAll(
        ".animate-fade-in, .animate-slide-up, .animate-slide-right, .animate-slide-left, .animate-scale",
      )

      animatedElements.forEach((element) => {
        // Check if element is in viewport
        const rect = element.getBoundingClientRect()
        const isInViewport =
          rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 && rect.bottom >= 0

        if (isInViewport) {
          element.classList.add("in-view")
        }
      })

      // Handle staggered animations
      const staggerContainers = document.querySelectorAll(".stagger-container")
      staggerContainers.forEach((container) => {
        const rect = container.getBoundingClientRect()
        const isInViewport =
          rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 && rect.bottom >= 0

        if (isInViewport) {
          container.classList.add("in-view")
        }
      })
    }

    // Run once on mount
    handleScroll()

    // Add scroll listener
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return null
}
