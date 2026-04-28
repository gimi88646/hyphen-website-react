import type React from "react"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

interface ParallaxTextProps {
  children: React.ReactNode
  baseVelocity?: number
  direction?: "left" | "right"
}

export function ParallaxText({ children, baseVelocity = 100, direction = "left" }: ParallaxTextProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const directionFactor = direction === "left" ? -1 : 1
  const y = useTransform(scrollYProgress, [0, 1], ["0%", `${baseVelocity * directionFactor}%`])

  return (
    <div ref={containerRef} className="parallax-text-container overflow-hidden whitespace-nowrap">
      <motion.div className="text-content" style={{ y }}>
        {children}
      </motion.div>
    </div>
  )
}
