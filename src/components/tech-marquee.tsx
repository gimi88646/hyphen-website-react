import { useRef, useEffect } from "react"
import { motion, useScroll, useMotionValue, useSpring, useTransform } from "framer-motion"

interface TechMarqueeProps {
  direction?: "left" | "right"
  baseVelocity?: number
}

const technologies = [
  { name: "Express", logo: "/placeholder.svg?height=60&width=150&text=Express" },
  { name: "Node.js", logo: "/placeholder.svg?height=60&width=150&text=Node.js" },
  { name: "MySQL", logo: "/placeholder.svg?height=60&width=150&text=MySQL" },
  { name: "AWS", logo: "/placeholder.svg?height=60&width=150&text=AWS" },
  { name: "Docker", logo: "/placeholder.svg?height=60&width=150&text=Docker" },
  { name: "React", logo: "/placeholder.svg?height=60&width=150&text=React" },
  { name: "Git", logo: "/placeholder.svg?height=60&width=150&text=Git" },
  { name: "TypeScript", logo: "/placeholder.svg?height=60&width=150&text=TypeScript" },
  { name: "HTML/CSS", logo: "/placeholder.svg?height=60&width=150&text=HTML/CSS" },
  { name: "Kubernetes", logo: "/placeholder.svg?height=60&width=150&text=Kubernetes" },
  { name: "Jenkins", logo: "/placeholder.svg?height=60&width=150&text=Jenkins" },
  { name: "Ansible", logo: "/placeholder.svg?height=60&width=150&text=Ansible" },
  { name: "Terraform", logo: "/placeholder.svg?height=60&width=150&text=Terraform" },
]

export function TechMarquee({ direction = "left", baseVelocity = 2 }: TechMarqueeProps) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useMotionValue(0)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  })

  const directionFactor = direction === "right" ? -1 : 1
  const x = useTransform(baseX, (v) => `${wrap(v, -100, 0)}%`)

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let prevScrollY = scrollY.get()
    const updateScrollVelocity = () => {
      const currentScrollY = scrollY.get()
      const scrollDifference = currentScrollY - prevScrollY
      prevScrollY = currentScrollY
      scrollVelocity.set(scrollDifference)
    }

    const unsubscribeY = scrollY.on("change", updateScrollVelocity)

    return () => {
      unsubscribeY()
    }
  }, [scrollY, scrollVelocity])

  useEffect(() => {
    let animationId: number
    let lastTimestamp: number

    const animate = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp
      const deltaTime = timestamp - lastTimestamp
      lastTimestamp = timestamp

      const additionalScroll = velocityFactor.get() * directionFactor
      const currentBaseX = baseX.get()
      const newBaseX = currentBaseX + (baseVelocity * directionFactor + additionalScroll) * (deltaTime / 1000)

      baseX.set(newBaseX)
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [baseVelocity, baseX, directionFactor, velocityFactor])

  const duplicatedTechnologies = [...technologies, ...technologies]

  return (
    <div className="overflow-hidden whitespace-nowrap flex items-center" ref={containerRef}>
      <motion.div className="flex gap-8 items-center" style={{ x }}>
        {duplicatedTechnologies.map((tech, i) => (
          <div key={`${tech.name}-${i}`} className="flex-shrink-0 h-16 flex items-center justify-center">
            <img
              src={tech.logo || "/placeholder.svg"}
              alt={tech.name}
              width={150}
              height={60}
              className="h-10 w-auto object-contain filter invert"
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

// Helper function to wrap a number between min and max
function wrap(value: number, min: number, max: number): number {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}
