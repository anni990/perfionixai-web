'use client'

import { useEffect, useRef, useMemo } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  pulse: number
  pulseSpeed: number
}

interface NeuralBackgroundProps {
  nodeCount?: number
  connectionDistance?: number
  className?: string
}

const NeuralBackground = ({
  nodeCount = 50,
  connectionDistance = 150,
  className = ''
}: NeuralBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const nodesRef = useRef<Node[]>([])

  // Generate initial nodes
  const initNodes = useMemo(() => {
    return Array.from({ length: nodeCount }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.02,
      vy: (Math.random() - 0.5) * 0.02,
      size: Math.random() * 2 + 1,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.01
    }))
  }, [nodeCount])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    nodesRef.current = initNodes

    const resizeCanvas = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      if (rect) {
        canvas.width = rect.width
        canvas.height = rect.height
      }
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const animate = () => {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const nodes = nodesRef.current

      // Update and draw nodes
      nodes.forEach((node, i) => {
        // Update position
        node.x += node.vx
        node.y += node.vy
        node.pulse += node.pulseSpeed

        // Bounce off edges
        if (node.x < 0 || node.x > 100) node.vx *= -1
        if (node.y < 0 || node.y > 100) node.vy *= -1

        // Keep in bounds
        node.x = Math.max(0, Math.min(100, node.x))
        node.y = Math.max(0, Math.min(100, node.y))

        // Convert percentage to pixels
        const x = (node.x / 100) * canvas.width
        const y = (node.y / 100) * canvas.height

        // Draw connections to nearby nodes
        nodes.slice(i + 1).forEach(otherNode => {
          const otherX = (otherNode.x / 100) * canvas.width
          const otherY = (otherNode.y / 100) * canvas.height
          const distance = Math.sqrt((x - otherX) ** 2 + (y - otherY) ** 2)

          if (distance < connectionDistance) {
            const opacity = (1 - distance / connectionDistance) * 0.3
            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.lineTo(otherX, otherY)
            ctx.strokeStyle = `rgba(37, 99, 235, ${opacity})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        })

        // Calculate pulse effect
        const pulseScale = 1 + Math.sin(node.pulse) * 0.3
        const pulseOpacity = 0.4 + Math.sin(node.pulse) * 0.2

        // Draw node glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, node.size * 4 * pulseScale)
        gradient.addColorStop(0, `rgba(37, 99, 235, ${pulseOpacity * 0.5})`)
        gradient.addColorStop(1, 'rgba(37, 99, 235, 0)')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(x, y, node.size * 4 * pulseScale, 0, Math.PI * 2)
        ctx.fill()

        // Draw node core
        ctx.fillStyle = `rgba(96, 165, 250, ${pulseOpacity + 0.3})`
        ctx.beginPath()
        ctx.arc(x, y, node.size * pulseScale, 0, Math.PI * 2)
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [initNodes, connectionDistance])

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ opacity: 0.6 }}
      />
    </div>
  )
}

export default NeuralBackground
