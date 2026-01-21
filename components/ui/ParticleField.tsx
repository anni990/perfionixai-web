'use client'

import { useEffect, useRef, useCallback } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  life: number
  maxLife: number
}

interface ParticleFieldProps {
  particleCount?: number
  className?: string
  color?: string
  speed?: number
  fadeIn?: boolean
}

const ParticleField = ({
  particleCount = 40,
  className = '',
  color = '37, 99, 235',
  speed = 0.3,
  fadeIn = true
}: ParticleFieldProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: -1000, y: -1000 })

  const createParticle = useCallback((canvas: HTMLCanvasElement, existing?: Partial<Particle>): Particle => {
    return {
      x: existing?.x ?? Math.random() * canvas.width,
      y: existing?.y ?? Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * speed,
      vy: (Math.random() - 0.5) * speed - 0.2,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.2,
      life: existing?.life ?? Math.random() * 200,
      maxLife: 200 + Math.random() * 100
    }
  }, [speed])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      if (rect) {
        canvas.width = rect.width
        canvas.height = rect.height
      }
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Initialize particles
    particlesRef.current = Array.from({ length: particleCount }, () =>
      createParticle(canvas)
    )

    // Mouse tracking for subtle interaction
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      }
    }

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 }
    }

    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseleave', handleMouseLeave)

    const animate = () => {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const particles = particlesRef.current
      const mouse = mouseRef.current

      particles.forEach((particle, index) => {
        // Update life
        particle.life++

        // Calculate life progress for fading
        const lifeProgress = particle.life / particle.maxLife
        let currentOpacity = particle.opacity

        // Fade in at start
        if (fadeIn && particle.life < 30) {
          currentOpacity *= particle.life / 30
        }

        // Fade out at end
        if (lifeProgress > 0.7) {
          currentOpacity *= 1 - (lifeProgress - 0.7) / 0.3
        }

        // Subtle mouse repulsion
        const dx = particle.x - mouse.x
        const dy = particle.y - mouse.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 100 && distance > 0) {
          const force = (100 - distance) / 100 * 0.02
          particle.vx += (dx / distance) * force
          particle.vy += (dy / distance) * force
        }

        // Apply velocity with damping
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vx *= 0.99
        particle.vy *= 0.99

        // Reset particle if out of bounds or life ended
        if (
          particle.life >= particle.maxLife ||
          particle.x < -10 ||
          particle.x > canvas.width + 10 ||
          particle.y < -10 ||
          particle.y > canvas.height + 10
        ) {
          particlesRef.current[index] = createParticle(canvas, {
            y: canvas.height + 10,
            life: 0
          })
          return
        }

        // Draw particle glow
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        )
        gradient.addColorStop(0, `rgba(${color}, ${currentOpacity * 0.8})`)
        gradient.addColorStop(0.5, `rgba(${color}, ${currentOpacity * 0.3})`)
        gradient.addColorStop(1, `rgba(${color}, 0)`)

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2)
        ctx.fill()

        // Draw particle core
        ctx.fillStyle = `rgba(${color}, ${currentOpacity})`
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [particleCount, createParticle, color, fadeIn])

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full pointer-events-auto"
        style={{ opacity: 0.7 }}
      />
    </div>
  )
}

export default ParticleField
