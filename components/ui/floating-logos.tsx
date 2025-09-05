"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface FloatingLogosProps {
  logos: { src: string; alt: string }[]
  interval?: number
  className?: string
}

export function FloatingLogos({
  logos,
  interval = 3000,
  className,
}: FloatingLogosProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (logos.length <= 1) return

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % logos.length)
    }, interval)

    return () => clearInterval(timer)
  }, [logos, interval])

  if (logos.length === 0) return null

  const currentLogo = logos[currentIndex]

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <AnimatePresence mode="wait">
        <motion.img
          key={`logo-${currentIndex}`}
          src={currentLogo.src}
          alt={currentLogo.alt}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.9 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-12 w-auto object-contain max-w-[220px] drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]"
        />
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.div
          key={`caption-${currentIndex}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 0.8, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="michroma-regular mt-2 text-sm text-white/80 tracking-wide"
        >
          {currentLogo.alt}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
