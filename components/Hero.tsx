'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { SplineScene } from './ui/splite'
import { ArrowRight, ChevronRight } from 'lucide-react'

const NetworkBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let particles: Particle[] = []

    class Particle {
      x: number
      y: number
      vx: number
      vy: number
      size: number

      constructor(width: number, height: number) {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.vx = (Math.random() - 0.5) * 0.3
        this.vy = (Math.random() - 0.5) * 0.3
        this.size = Math.random() * 1.5 + 0.5
      }

      update(width: number, height: number) {
        this.x += this.vx
        this.y += this.vy

        if (this.x < 0 || this.x > width) this.vx *= -1
        if (this.y < 0 || this.y > height) this.vy *= -1
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(148, 163, 184, 0.2)'
        ctx.fill()
      }
    }

    const init = () => {
      const width = canvas.width = window.innerWidth
      const height = canvas.height = window.innerHeight
      particles = []
      for (let i = 0; i < 60; i++) {
        particles.push(new Particle(width, height))
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      particles.forEach(p => {
        p.update(canvas.width, canvas.height)
        p.draw(ctx)
      })

      // Draw lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)'
      ctx.lineWidth = 0.5
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < 150) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    init()
    animate()

    window.addEventListener('resize', init)
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', init)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
    />
  )
}

const typewriterPhrases = [
  { prefix: 'Transforming ', suffix: 'Enterprise Workflows', color: 'text-[#00bcd4]' },
  { prefix: 'Scaling ', suffix: 'Intelligent Solutions', color: 'text-[#0047ab]' }
]

const TypewriterTagline = () => {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentPhrase = typewriterPhrases[phraseIndex].prefix + typewriterPhrases[phraseIndex].suffix
    let timeout: NodeJS.Timeout

    if (isDeleting) {
      if (charIndex > 0) {
        timeout = setTimeout(() => setCharIndex(prev => prev - 1), 30)
      } else {
        setIsDeleting(false)
        setPhraseIndex((prev) => (prev + 1) % typewriterPhrases.length)
      }
    } else {
      if (charIndex < currentPhrase.length) {
        timeout = setTimeout(() => setCharIndex(prev => prev + 1), 70)
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2500)
      }
    }
    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, phraseIndex])

  const currentObj = typewriterPhrases[phraseIndex]
  const displayedPrefix = currentObj.prefix.substring(0, charIndex)
  const displayedSuffix = charIndex > currentObj.prefix.length 
    ? currentObj.suffix.substring(0, charIndex - currentObj.prefix.length)
    : ''

  return (
    <div className="h-[40px] md:h-[48px] lg:h-[60px] flex items-center mb-8">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-800 leading-tight whitespace-nowrap overflow-visible">
        {displayedPrefix}
        <span className={currentObj.color}>{displayedSuffix}</span>
        <span className={`${currentObj.color} ml-1 opacity-70 animate-pulse`}>|</span>
      </h2>
    </div>
  )
}

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden flex flex-col">
      {/* Background Image with Glass Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* White/Glass overlay to ensure dark text remains perfectly legible */}
        <div className="absolute inset-0 bg-white/90 backdrop-blur-[3px]" />
      </div>

      {/* Network Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <NetworkBackground />
      </div>
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#00bcd4]/20 via-[#0047ab]/10 to-transparent rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#00bcd4]/20 to-transparent rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full flex-1 flex flex-col justify-center">
        
        <div className="grid lg:grid-cols-2 gap-12 items-center pt-32 pb-20">
          
          {/* Left Content */}
          <div className="w-full flex flex-col justify-center">
            {/* Brand Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-6 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00bcd4] to-[#0047ab] flex items-center justify-center shadow-lg shadow-blue-500/20">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                Perfionix AI
              </h1>
            </motion.div>

            {/* Styled Taglines (Aesthetic from photo) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <TypewriterTagline />
            </motion.div>

            {/* Info Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mb-8"
            >
              <p className="text-base md:text-[1.05rem] text-slate-500 leading-relaxed font-medium max-w-lg">
                Perfionix AI builds enterprise-grade AI products and consulting services 
                that transform how modern businesses operate — from automation to 
                intelligent analytics.
              </p>
            </motion.div>

            {/* Sub-tagline & Quote style */}
            <div className="space-y-3 mb-10">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="flex items-center gap-4"
              >
                <div className="w-8 h-[2px] bg-gradient-to-r from-[#00bcd4] to-[#0047ab]" />
                <span className="text-xs md:text-sm font-bold text-slate-600 tracking-[0.2em] uppercase">
                  Advanced Cognitive Systems
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.8 }}
                className="text-base text-slate-400 italic"
              >
                "Empowering Businesses through Intelligence."
              </motion.p>
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/about"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-[#0047ab] to-blue-700 text-white font-semibold text-sm hover:shadow-lg hover:shadow-blue-500/30 transition-all transform hover:-translate-y-0.5"
              >
                ABOUT US
              </Link>
              <Link
                href="/products"
                className="px-6 py-3 rounded-full border border-slate-200 text-slate-700 font-semibold text-sm hover:border-[#00bcd4] hover:text-[#00bcd4] hover:bg-teal-50 transition-all flex items-center gap-2"
              >
                EXPLORE PRODUCTS
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right — Spline 3D Robot */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative h-[450px] lg:h-[600px] flex items-center justify-center"
          >
            {/* Glowing backdrop */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-blue-400/20 via-purple-400/10 to-teal-400/20 blur-[80px] pointer-events-none" />
            
            <div className="w-full h-full relative z-10">
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </div>
            
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-10 left-0 z-30 flex items-center gap-3 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl px-4 py-3 shadow-md"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_2px_rgba(16,185,129,0.4)]" />
              <span className="text-xs font-semibold text-slate-700">AI Systems Online</span>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Full-width bottom shadow for smooth transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-20" />
    </section>
  )
}

export default Hero


